//! Config library, backups and share codes, under %APPDATA%\ValorantCM.

use crate::{blob, msg};
use crate::model::{new_id, Category, Config, FORMAT, FORMAT_VERSION};
use std::collections::BTreeMap;
use anyhow::{anyhow, bail, Context, Result};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

const CODE_PREFIX: &str = "VCM1-";
const BACKUPS_KEPT_PER_ACCOUNT: usize = 50;

pub fn app_dir() -> Result<PathBuf> {
    let d = dirs::config_dir().ok_or_else(|| anyhow!("no %APPDATA%"))?.join("ValorantCM");
    std::fs::create_dir_all(&d)?;
    Ok(d)
}

fn sub(name: &str) -> Result<PathBuf> {
    let d = app_dir()?.join(name);
    std::fs::create_dir_all(&d)?;
    Ok(d)
}

fn check_id(id: &str) -> Result<&str> {
    if id.is_empty() || !id.chars().all(|c| c.is_ascii_alphanumeric() || c == '-') {
        bail!("bad id");
    }
    Ok(id)
}

// ---------- configs ----------

pub fn validate(cfg: &Config) -> Result<()> {
    if cfg.format != FORMAT {
        bail!(msg::code("notVcm"));
    }
    if cfg.version > FORMAT_VERSION {
        bail!(msg::code("newerVersion"));
    }
    Ok(())
}

pub fn list_configs() -> Result<Vec<Config>> {
    let mut out: Vec<Config> = std::fs::read_dir(sub("configs")?)?
        .filter_map(|e| e.ok())
        .filter(|e| e.path().extension().is_some_and(|x| x == "json"))
        .filter_map(|e| serde_json::from_slice::<Config>(&std::fs::read(e.path()).ok()?).ok())
        .collect();
    out.sort_by(|a, b| b.created_at.cmp(&a.created_at));
    Ok(out)
}

pub fn load_config(id: &str) -> Result<Config> {
    let p = sub("configs")?.join(format!("{}.json", check_id(id)?));
    let bytes = std::fs::read(&p).map_err(|_| anyhow!(msg::code("configNotFound")))?;
    Ok(serde_json::from_slice(&bytes)?)
}

pub fn save_config(cfg: &Config) -> Result<()> {
    let p = sub("configs")?.join(format!("{}.json", check_id(&cfg.id)?));
    std::fs::write(p, serde_json::to_vec_pretty(cfg)?)?;
    Ok(())
}

pub fn delete_config(id: &str) -> Result<()> {
    let p = sub("configs")?.join(format!("{}.json", check_id(id)?));
    std::fs::remove_file(p).ok();
    Ok(())
}

/// Takes a config that came from outside and stores it as a new library entry.
pub fn adopt(mut cfg: Config) -> Result<Config> {
    validate(&cfg)?;
    crate::settings::sanitize(&mut cfg);
    cfg.id = new_id();
    cfg.source = None;
    save_config(&cfg)?;
    Ok(cfg)
}

pub fn to_code(cfg: &Config) -> Result<String> {
    Ok(format!("{CODE_PREFIX}{}", blob::encode_code(&serde_json::to_vec(cfg)?)?))
}

pub fn from_code(code: &str) -> Result<Config> {
    let clean: String = code.chars().filter(|c| !c.is_whitespace()).collect();
    let body = clean.strip_prefix(CODE_PREFIX).ok_or_else(|| anyhow!(msg::code("notCode")))?;
    let json = blob::decode_code(body).map_err(|_| anyhow!(msg::code("codeDamaged")))?;
    let cfg: Config = serde_json::from_slice(&json).context(msg::code("codeDamaged"))?;
    validate(&cfg)?;
    Ok(cfg)
}

pub fn from_file(path: &str) -> Result<Config> {
    let text = std::fs::read_to_string(path).context(msg::code("fileRead"))?;
    let trimmed = text.trim();
    if trimmed.starts_with(CODE_PREFIX) {
        return from_code(trimmed);
    }
    let cfg: Config = serde_json::from_str(trimmed).map_err(|_| anyhow!(msg::code("notConfigFile")))?;
    validate(&cfg)?;
    Ok(cfg)
}

// ---------- backups ----------

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct BackupMeta {
    pub id: String,
    pub created_at: i64,
    pub puuid: String,
    pub account: String,
    /// Legacy free-text reason (older backups).
    #[serde(default)]
    pub reason: String,
    /// What the backup was taken before: beforeApply | beforeSync | beforeRestore.
    #[serde(default)]
    pub kind: String,
    /// Config name, or the restored backup's timestamp for beforeRestore.
    #[serde(default)]
    pub subject: String,
    pub has_cloud: bool,
    pub has_riot_ini: bool,
    pub has_game_ini: bool,
}

pub struct BackupData {
    pub meta: BackupMeta,
    pub cloud: Option<String>,
    pub riot_ini: Option<String>,
    pub game_ini: Option<String>,
}

const F_META: &str = "meta.json";
const F_CLOUD: &str = "cloud.txt";
const F_CLOUD_JSON: &str = "cloud.json";
const F_RIOT: &str = "RiotUserSettings.ini";
const F_GAME: &str = "GameUserSettings.ini";

pub fn create_backup(
    puuid: &str,
    account: &str,
    (kind, subject): (&str, &str),
    cloud: Option<&str>,
    riot_ini: Option<&str>,
    game_ini: Option<&str>,
) -> Result<BackupMeta> {
    let now = chrono::Local::now();
    let id = format!("{}-{}", now.format("%Y%m%d-%H%M%S"), &new_id()[..6]);
    let dir = sub("backups")?.join(&id);
    std::fs::create_dir_all(&dir)?;
    let meta = BackupMeta {
        id: id.clone(),
        created_at: now.timestamp_millis(),
        puuid: puuid.to_owned(),
        account: account.to_owned(),
        reason: String::new(),
        kind: kind.to_owned(),
        subject: subject.to_owned(),
        has_cloud: cloud.is_some_and(|c| !c.is_empty()),
        has_riot_ini: riot_ini.is_some(),
        has_game_ini: game_ini.is_some(),
    };
    if let Some(c) = cloud.filter(|c| !c.is_empty()) {
        std::fs::write(dir.join(F_CLOUD), c)?;
        if let Ok(v) = blob::decode_prefs(c) {
            std::fs::write(dir.join(F_CLOUD_JSON), serde_json::to_vec_pretty(&v)?)?;
        }
    }
    if let Some(t) = riot_ini {
        std::fs::write(dir.join(F_RIOT), t)?;
    }
    if let Some(t) = game_ini {
        std::fs::write(dir.join(F_GAME), t)?;
    }
    std::fs::write(dir.join(F_META), serde_json::to_vec_pretty(&meta)?)?;
    prune(puuid)?;
    Ok(meta)
}

/// Backups from before `kind` existed stored a Russian sentence in `reason`; turn the ones that
/// name a config into kind + subject so they show in the current language.
fn upgrade_legacy(mut m: BackupMeta) -> BackupMeta {
    if m.kind.is_empty() {
        for (prefix, kind) in [("Перед применением «", "beforeApply"), ("Перед синхронизацией «", "beforeSync")] {
            if let Some(name) = m.reason.strip_prefix(prefix).and_then(|r| r.strip_suffix('»')) {
                m.kind = kind.to_owned();
                m.subject = name.to_owned();
                m.reason.clear();
                break;
            }
        }
    }
    m
}

pub fn list_backups() -> Result<Vec<BackupMeta>> {
    let mut out: Vec<BackupMeta> = std::fs::read_dir(sub("backups")?)?
        .filter_map(|e| e.ok())
        .filter_map(|e| serde_json::from_slice(&std::fs::read(e.path().join(F_META)).ok()?).ok())
        .map(upgrade_legacy)
        .collect();
    out.sort_by(|a, b| b.created_at.cmp(&a.created_at));
    Ok(out)
}

pub fn load_backup(id: &str) -> Result<BackupData> {
    let dir = sub("backups")?.join(check_id(id)?);
    let meta: BackupMeta = upgrade_legacy(serde_json::from_slice(
        &std::fs::read(dir.join(F_META)).map_err(|_| anyhow!(msg::code("backupNotFound")))?,
    )?);
    let read = |f: &str| std::fs::read_to_string(dir.join(f)).ok();
    Ok(BackupData { cloud: read(F_CLOUD), riot_ini: read(F_RIOT), game_ini: read(F_GAME), meta })
}

pub fn delete_backup(id: &str) -> Result<()> {
    let dir = sub("backups")?.join(check_id(id)?);
    if dir.is_dir() {
        std::fs::remove_dir_all(dir)?;
    }
    Ok(())
}

fn prune(puuid: &str) -> Result<()> {
    let mine: Vec<BackupMeta> = list_backups()?.into_iter().filter(|b| b.puuid == puuid).collect();
    for b in mine.iter().skip(BACKUPS_KEPT_PER_ACCOUNT) {
        delete_backup(&b.id)?;
    }
    Ok(())
}

// ---------- known accounts (puuid -> Riot ID cache) ----------

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct KnownAccount {
    pub game_name: String,
    pub tag_line: String,
}

impl KnownAccount {
    pub fn riot_id(&self) -> String {
        format!("{}#{}", self.game_name, self.tag_line)
    }
}

pub fn known_accounts() -> BTreeMap<String, KnownAccount> {
    app_dir()
        .ok()
        .and_then(|d| std::fs::read(d.join("accounts.json")).ok())
        .and_then(|b| serde_json::from_slice(&b).ok())
        .unwrap_or_default()
}

pub fn save_known_accounts(map: &BTreeMap<String, KnownAccount>) -> Result<()> {
    std::fs::write(app_dir()?.join("accounts.json"), serde_json::to_vec_pretty(map)?)?;
    Ok(())
}

// ---------- sync queue: cloud changes waiting for an account to sign in ----------

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct SyncTask {
    pub id: String,
    pub config_id: String,
    pub config_name: String,
    pub puuid: String,
    pub account: String,
    pub categories: Vec<Category>,
    pub crosshair_append: bool,
    /// With `crosshair_append`: only these profiles of the config.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub crosshair_profiles: Option<Vec<usize>>,
    /// Write the config's muted words too (see `ApplyOptions::muted_words`).
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub muted_words: bool,
    /// Categories to apply only in part: the chosen change keys (see `settings::changes`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub only: Option<std::collections::BTreeMap<Category, Vec<String>>>,
    pub created_at: i64,
}

pub fn sync_tasks() -> Vec<SyncTask> {
    app_dir()
        .ok()
        .and_then(|d| std::fs::read(d.join("sync.json")).ok())
        .and_then(|b| serde_json::from_slice(&b).ok())
        .unwrap_or_default()
}

fn save_sync_tasks(list: &[SyncTask]) -> Result<()> {
    std::fs::write(app_dir()?.join("sync.json"), serde_json::to_vec_pretty(list)?)?;
    Ok(())
}

/// Queues a task; an account keeps only its latest pending sync.
pub fn queue_sync(task: SyncTask) -> Result<()> {
    let mut list = sync_tasks();
    list.retain(|t| t.puuid != task.puuid);
    list.push(task);
    save_sync_tasks(&list)
}

pub fn remove_sync(id: &str) -> Result<()> {
    let mut list = sync_tasks();
    list.retain(|t| t.id != id);
    save_sync_tasks(&list)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn code_roundtrip_and_rejects_garbage() {
        let cfg = Config::new("Test".into());
        let code = to_code(&cfg).unwrap();
        assert!(code.starts_with(CODE_PREFIX));
        let with_spaces = format!("  {}\n{} ", &code[..10], &code[10..]);
        assert_eq!(from_code(&with_spaces).unwrap().name, "Test");
        assert!(from_code("hello").is_err());
        assert!(from_code("VCM1-AAAA").is_err());
    }

    #[test]
    fn ids_cannot_escape() {
        assert!(check_id("../x").is_err());
        assert!(check_id("abc-123").is_ok());
    }
}

#[cfg(test)]
mod legacy_tests {
    use super::*;

    fn meta(reason: &str, kind: &str) -> BackupMeta {
        BackupMeta {
            id: "x".into(),
            created_at: 0,
            puuid: "p".into(),
            account: "a".into(),
            reason: reason.into(),
            kind: kind.into(),
            subject: String::new(),
            has_cloud: false,
            has_riot_ini: false,
            has_game_ini: false,
        }
    }

    #[test]
    fn legacy_reasons_become_kinds() {
        let m = upgrade_legacy(meta("Перед применением «my config 04.12 02:32»", ""));
        assert_eq!((m.kind.as_str(), m.subject.as_str(), m.reason.as_str()), ("beforeApply", "my config 04.12 02:32", ""));
        let m = upgrade_legacy(meta("Перед синхронизацией «main»", ""));
        assert_eq!((m.kind.as_str(), m.subject.as_str()), ("beforeSync", "main"));
        let m = upgrade_legacy(meta("Перед восстановлением бэкапа от 04.12", ""));
        assert_eq!((m.kind.as_str(), m.reason.as_str()), ("", "Перед восстановлением бэкапа от 04.12"));
        let m = upgrade_legacy(meta("", "beforeApply"));
        assert_eq!(m.kind, "beforeApply");
    }
}
