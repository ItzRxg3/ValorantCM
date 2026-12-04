//! Riot Client local API (auth) and the remote player-preferences service.
//! Read/write of settings goes through the same endpoints the game uses; nothing touches
//! the game process.

use crate::{blob, msg};
use anyhow::{anyhow, bail, Context, Result};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::path::PathBuf;
use std::time::Duration;

const PREFS_HOST: &str = "https://player-preferences-usw2.pp.sgp.pvp.net";
const PREFS_TYPE: &str = "Ares.PlayerSettings";

fn not_running() -> anyhow::Error {
    anyhow!(msg::code("clientNotRunning"))
}

#[derive(Clone, Debug)]
struct Lockfile {
    port: u16,
    password: String,
}

fn lockfile_path() -> Option<PathBuf> {
    Some(dirs::data_local_dir()?.join("Riot Games").join("Riot Client").join("Config").join("lockfile"))
}

fn read_lockfile() -> Result<Lockfile> {
    let path = lockfile_path().ok_or_else(not_running)?;
    let text = std::fs::read_to_string(path).map_err(|_| not_running())?;
    let parts: Vec<&str> = text.trim().split(':').collect();
    if parts.len() < 5 {
        bail!(msg::code("lockfile"));
    }
    Ok(Lockfile { port: parts[2].parse().context("lockfile port")?, password: parts[3].to_owned() })
}

#[derive(Clone)]
pub struct Session {
    pub puuid: String,
    access_token: String,
    entitlements: String,
    lock: Lockfile,
}

#[derive(Serialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct Account {
    pub puuid: String,
    pub game_name: String,
    pub tag_line: String,
}

impl Account {
    pub fn riot_id(&self) -> String {
        if self.game_name.is_empty() {
            self.puuid.chars().take(8).collect()
        } else {
            format!("{}#{}", self.game_name, self.tag_line)
        }
    }
}

pub struct Prefs {
    /// Raw `data` string exactly as stored by Riot (empty when the account has none yet).
    pub data: String,
    pub value: Value,
}

/// Riot's PD shard for a region folder suffix.
pub fn shard_of(region: &str) -> &'static str {
    match region {
        "na" | "latam" | "br" => "na",
        "ap" => "ap",
        "kr" => "kr",
        "pbe" => "pbe",
        _ => "eu",
    }
}

fn client_platform() -> String {
    use base64::Engine as _;
    base64::engine::general_purpose::STANDARD.encode(
        r#"{"platformType":"PC","platformOS":"Windows","platformOSVersion":"10.0.19042.1.256.64bit","platformChipset":"Unknown"}"#,
    )
}

pub struct RiotApi {
    local: reqwest::Client,
    remote: reqwest::Client,
}

impl RiotApi {
    pub fn new() -> Result<Self> {
        Ok(RiotApi {
            // The Riot Client serves a self-signed certificate on 127.0.0.1 only.
            local: reqwest::Client::builder()
                .danger_accept_invalid_certs(true)
                .no_proxy()
                // The client drops idle keep-alive connections; reusing one fails the next poll.
                .pool_max_idle_per_host(0)
                .connect_timeout(Duration::from_secs(3))
                .timeout(Duration::from_secs(6))
                .build()?,
            remote: reqwest::Client::builder().timeout(Duration::from_secs(20)).build()?,
        })
    }

    async fn local_get(&self, lock: &Lockfile, path: &str) -> Result<reqwest::Response> {
        let url = format!("https://127.0.0.1:{}{}", lock.port, path);
        let send = || self.local.get(&url).basic_auth("riot", Some(&lock.password)).send();
        match send().await {
            Ok(r) => Ok(r),
            Err(_) => {
                tokio::time::sleep(Duration::from_millis(250)).await;
                send().await.map_err(|_| not_running())
            }
        }
    }

    /// GET a public text file (not Riot): `None` on 404.
    pub async fn fetch_text(&self, url: &str) -> Result<Option<String>> {
        let resp = self
            .remote
            .get(url)
            .header("User-Agent", concat!("ValorantCM/", env!("CARGO_PKG_VERSION")))
            .send()
            .await?;
        if resp.status() == reqwest::StatusCode::NOT_FOUND {
            return Ok(None);
        }
        Ok(Some(resp.error_for_status()?.text().await?))
    }

    pub async fn session(&self) -> Result<Session> {
        #[derive(Deserialize)]
        #[serde(rename_all = "camelCase")]
        struct Ent {
            access_token: String,
            token: String,
            subject: String,
        }
        let lock = read_lockfile()?;
        let resp = self.local_get(&lock, "/entitlements/v1/token").await?;
        if !resp.status().is_success() {
            bail!(msg::code("notSignedIn"));
        }
        let e: Ent = resp.json().await.context("entitlements")?;
        Ok(Session { puuid: e.subject.to_ascii_lowercase(), access_token: e.access_token, entitlements: e.token, lock })
    }

    pub async fn account(&self, s: &Session) -> Account {
        #[derive(Deserialize)]
        struct Alias {
            game_name: String,
            tag_line: String,
        }
        #[derive(Deserialize)]
        struct Chat {
            game_name: String,
            game_tag: String,
        }
        let mut acc = Account { puuid: s.puuid.clone(), game_name: String::new(), tag_line: String::new() };
        if let Ok(r) = self.local_get(&s.lock, "/player-account/aliases/v1/active").await {
            if let Ok(a) = r.json::<Alias>().await {
                (acc.game_name, acc.tag_line) = (a.game_name, a.tag_line);
                return acc;
            }
        }
        if let Ok(r) = self.local_get(&s.lock, "/chat/v1/session").await {
            if let Ok(c) = r.json::<Chat>().await {
                (acc.game_name, acc.tag_line) = (c.game_name, c.game_tag);
            }
        }
        acc
    }

    fn remote_req(&self, s: &Session, builder: reqwest::RequestBuilder) -> reqwest::RequestBuilder {
        builder.bearer_auth(&s.access_token).header("X-Riot-Entitlements-JWT", &s.entitlements)
    }

    pub async fn get_prefs(&self, s: &Session) -> Result<Prefs> {
        let url = format!("{PREFS_HOST}/playerPref/v3/getPreference/{PREFS_TYPE}");
        let resp = self
            .remote_req(s, self.remote.get(url))
            .send()
            .await
            .context(msg::code("riotUnavailable"))?;
        let status = resp.status();
        if status == reqwest::StatusCode::NOT_FOUND {
            return Ok(Prefs { data: String::new(), value: json!({}) });
        }
        let text = resp.text().await?;
        if !status.is_success() {
            bail!(msg::with("riotStatus", json!({ "status": status.as_u16(), "body": text.chars().take(200).collect::<String>() })));
        }
        let env: Value = serde_json::from_str(&text).context(msg::code("riotBadResponse"))?;
        let data = env.get("data").and_then(Value::as_str).unwrap_or_default().to_owned();
        let value = if data.is_empty() { json!({}) } else { blob::decode_prefs(&data)? };
        Ok(Prefs { data, value })
    }

    /// Stores an already-encoded blob (used for exact backup restore too).
    pub async fn save_raw(&self, s: &Session, data: &str) -> Result<()> {
        let url = format!("{PREFS_HOST}/playerPref/v3/savePreference");
        let resp = self
            .remote_req(s, self.remote.put(url))
            .json(&json!({ "type": PREFS_TYPE, "data": data }))
            .send()
            .await
            .context(msg::code("riotUnavailable"))?;
        let status = resp.status();
        if !status.is_success() {
            let text = resp.text().await.unwrap_or_default();
            bail!(msg::with("riotRejected", json!({ "status": status.as_u16(), "body": text.chars().take(200).collect::<String>() })));
        }
        Ok(())
    }

    /// Riot IDs for any PUUIDs (needs the game build string from the local log).
    pub async fn resolve_names(&self, s: &Session, shard: &str, version: &str, puuids: &[String]) -> Result<Vec<Account>> {
        #[derive(Deserialize)]
        #[serde(rename_all = "PascalCase")]
        struct P {
            subject: String,
            game_name: String,
            tag_line: String,
        }
        let resp = self
            .remote_req(s, self.remote.put(format!("https://pd.{shard}.a.pvp.net/name-service/v2/players")))
            .header("X-Riot-ClientVersion", version)
            .header("X-Riot-ClientPlatform", client_platform())
            .json(&puuids)
            .send()
            .await?
            .error_for_status()?;
        let list: Vec<P> = resp.json().await?;
        Ok(list
            .into_iter()
            .map(|p| Account { puuid: p.subject.to_ascii_lowercase(), game_name: p.game_name, tag_line: p.tag_line })
            .collect())
    }

    pub async fn save_prefs(&self, s: &Session, value: &Value) -> Result<()> {
        self.save_raw(s, &blob::encode_prefs(value)?).await
    }
}
