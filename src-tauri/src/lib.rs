mod blob;
mod ini;
mod local;
mod model;
mod msg;
mod riot;
mod settings;
mod store;

use ini::Ini;
use model::{Category, CategoryData, Config};
use riot::{Account, RiotApi, Session};
use serde::Serialize;
use serde_json::Value;
use settings::{ApplyOptions, LocalFiles};
use std::collections::{BTreeMap, HashSet};
use tauri::State;

struct AppState {
    api: RiotApi,
    busy: tokio::sync::Mutex<()>,
}

type CmdResult<T> = Result<T, String>;

fn err(e: anyhow::Error) -> String {
    msg::from_anyhow(&e)
}

fn game_running() -> String {
    msg::code("gameRunning")
}

fn busy() -> String {
    msg::code("busy")
}

fn now_label() -> String {
    chrono::Local::now().format("%d.%m %H:%M").to_string()
}

// ---------- status ----------

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Status {
    riot_client: bool,
    account: Option<Account>,
    valorant_running: bool,
    has_local_files: bool,
    /// Sync tasks waiting for the signed-in account.
    pending: usize,
    message: Option<String>,
}

#[tauri::command]
async fn status(state: State<'_, AppState>) -> CmdResult<Status> {
    let valorant_running = local::valorant_running();
    Ok(match state.api.session().await {
        Ok(s) => {
            let acc = state.api.account(&s).await;
            remember(&acc);
            Status {
                riot_client: true,
                has_local_files: local::account_dir(&s.puuid).is_some(),
                pending: store::sync_tasks().iter().filter(|t| t.puuid == s.puuid).count(),
                account: Some(acc),
                valorant_running,
                message: None,
            }
        }
        Err(e) => Status {
            riot_client: false,
            account: None,
            valorant_running,
            has_local_files: false,
            pending: 0,
            message: Some(err(e)),
        },
    })
}

fn remember(acc: &Account) {
    if acc.game_name.is_empty() {
        return;
    }
    let mut known = store::known_accounts();
    let entry = store::KnownAccount { game_name: acc.game_name.clone(), tag_line: acc.tag_line.clone() };
    if known.get(&acc.puuid).map(|k| k.riot_id()) != Some(entry.riot_id()) {
        known.insert(acc.puuid.clone(), entry);
        store::save_known_accounts(&known).ok();
    }
}

fn label_of(puuid: &str, known: &BTreeMap<String, store::KnownAccount>) -> String {
    known.get(puuid).map(|k| k.riot_id()).unwrap_or_else(|| puuid[..8.min(puuid.len())].to_owned())
}

// ---------- configs ----------

#[tauri::command]
fn list_configs() -> CmdResult<Vec<Config>> {
    store::list_configs().map_err(err)
}

fn default_name(game_name: &str) -> String {
    format!("{} {}", if game_name.is_empty() { "Config" } else { game_name }, now_label())
}

#[tauri::command]
async fn snapshot(state: State<'_, AppState>, name: String, categories: Option<Vec<Category>>) -> CmdResult<Config> {
    let api = &state.api;
    let s = api.session().await.map_err(err)?;
    let acc = api.account(&s).await;
    let prefs = api.get_prefs(&s).await.map_err(err)?;
    let files = local::read_files(local::paths(&s.puuid).as_ref());
    let name = match name.trim() {
        "" => default_name(&acc.game_name),
        n => n.to_owned(),
    };
    let mut cfg = settings::build_config(name, &prefs.value, &files, Some(acc.riot_id()));
    keep_categories(&mut cfg, categories.as_deref());
    store::save_config(&cfg).map_err(err)?;
    Ok(cfg)
}

/// Keeps only the chosen categories (all when `None`).
fn keep_categories(cfg: &mut Config, categories: Option<&[Category]>) {
    if let Some(list) = categories {
        cfg.categories.retain(|c, _| list.contains(c));
    }
}

/// Snapshot of an account that isn't signed in, from its copy on this PC.
fn mirror_prefs(paths: &local::LocalPaths) -> Option<Value> {
    let riot = Ini::parse(&local::read_text(&paths.riot_ini)?);
    let keybinds: Option<Value> =
        local::read_text(&local::keybinds_path(paths)).and_then(|t| serde_json::from_str(&t).ok());
    Some(settings::prefs_from_mirror(&riot, keybinds.as_ref()))
}

#[tauri::command]
async fn snapshot_account(
    state: State<'_, AppState>,
    puuid: String,
    name: String,
    categories: Option<Vec<Category>>,
) -> CmdResult<Config> {
    let puuid = puuid.to_ascii_lowercase();
    if let Ok(s) = state.api.session().await {
        if s.puuid == puuid {
            return snapshot(state, name, categories).await;
        }
    }
    let paths = local::paths(&puuid).ok_or_else(|| msg::code("noLocalFiles"))?;
    let prefs = mirror_prefs(&paths).ok_or_else(|| msg::code("noLocalCopy"))?;
    let known = store::known_accounts();
    let label = label_of(&puuid, &known);
    let game_name = known.get(&puuid).map(|k| k.game_name.clone()).unwrap_or_default();
    let name = match name.trim() {
        "" => default_name(&game_name),
        n => n.to_owned(),
    };
    let mut cfg = settings::build_config(name, &prefs, &local::read_files(Some(&paths)), Some(label));
    keep_categories(&mut cfg, categories.as_deref());
    cfg.origin = Some("local".into());
    store::save_config(&cfg).map_err(err)?;
    Ok(cfg)
}

#[tauri::command]
fn update_config(id: String, name: String, note: String) -> CmdResult<Config> {
    let mut cfg = store::load_config(&id).map_err(err)?;
    let name = name.trim();
    if !name.is_empty() {
        cfg.name = name.to_owned();
    }
    cfg.note = note.trim().to_owned();
    store::save_config(&cfg).map_err(err)?;
    Ok(cfg)
}

/// Saves a config edited in the app: its content is sanitized, its provenance comes from the
/// stored original. `as_copy` stores it as a new library entry instead.
#[tauri::command]
fn save_config_edit(config: Config, as_copy: bool) -> CmdResult<Config> {
    let original = store::load_config(&config.id).map_err(err)?;
    let mut cfg = config;
    store::validate(&cfg).map_err(err)?;
    settings::sanitize(&mut cfg);
    cfg.format = original.format.clone();
    cfg.version = original.version;
    cfg.source = original.source.clone();
    cfg.origin = original.origin.clone();
    cfg.settings_version = original.settings_version;
    let name = cfg.name.trim().to_owned();
    cfg.name = if name.is_empty() { original.name.clone() } else { name };
    cfg.note = cfg.note.trim().to_owned();
    if as_copy {
        cfg.id = model::new_id();
        cfg.created_at = chrono::Utc::now().timestamp_millis();
    } else {
        cfg.created_at = original.created_at;
    }
    store::save_config(&cfg).map_err(err)?;
    Ok(cfg)
}

#[tauri::command]
fn delete_config(id: String) -> CmdResult<()> {
    store::delete_config(&id).map_err(err)
}

// ---------- apply ----------

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct DiffItem {
    category: Category,
    /// `None`: can't be applied on this PC (no local files for the account).
    changes: Option<usize>,
    /// Each value that would change, for choosing some of them. Empty for crosshairs: the
    /// profile list and the shown crosshair go together.
    items: Vec<settings::Change>,
}

fn diff_items(current: &BTreeMap<Category, CategoryData>, cfg: &Config) -> Vec<DiffItem> {
    settings::diff(current, cfg)
        .into_iter()
        .map(|(category, changes)| {
            let items = match (category, current.get(&category)) {
                (Category::Crosshair, _) | (_, None) => vec![],
                (_, Some(cur)) => settings::changes(cur, &cfg.categories[&category]),
            };
            DiffItem { category, changes, items }
        })
        .collect()
}

#[tauri::command]
async fn preview_apply(state: State<'_, AppState>, id: String) -> CmdResult<Vec<DiffItem>> {
    let cfg = store::load_config(&id).map_err(err)?;
    let s = state.api.session().await.map_err(err)?;
    let prefs = state.api.get_prefs(&s).await.map_err(err)?;
    let files = local::read_files(local::paths(&s.puuid).as_ref());
    Ok(diff_items(&settings::extract(&prefs.value, &files), &cfg))
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AccountDiff {
    puuid: String,
    items: Vec<DiffItem>,
}

/// What a sync would change on each account: the signed-in one from the cloud, the others from
/// their copy on this PC (the cloud may differ a little when they sign in).
#[tauri::command]
async fn preview_sync(state: State<'_, AppState>, id: String, puuids: Vec<String>) -> CmdResult<Vec<AccountDiff>> {
    let cfg = store::load_config(&id).map_err(err)?;
    let session = state.api.session().await.ok();
    let mut out = vec![];
    for puuid in puuids.iter().map(|p| p.to_ascii_lowercase()) {
        let paths = local::paths(&puuid);
        let files = local::read_files(paths.as_ref());
        let prefs = match session.as_ref().filter(|s| s.puuid == puuid) {
            Some(s) => state.api.get_prefs(s).await.ok().map(|p| p.value),
            None => paths.as_ref().and_then(mirror_prefs),
        };
        let items = match prefs {
            Some(prefs) => diff_items(&settings::extract(&prefs, &files), &cfg),
            None => vec![],
        };
        out.push(AccountDiff { puuid, items });
    }
    Ok(out)
}

/// `cfg` with each category listed in `only` cut down to the chosen changes against `current`
/// (keys from `settings::changes`). Crosshairs always go whole.
fn picked_config(
    cfg: &Config,
    current: &BTreeMap<Category, CategoryData>,
    only: &BTreeMap<Category, Vec<String>>,
) -> Config {
    let mut c = cfg.clone();
    for (cat, keys) in only {
        if *cat == Category::Crosshair {
            continue;
        }
        if let (Some(cur), Some(want)) = (current.get(cat), cfg.categories.get(cat)) {
            let keys: HashSet<String> = keys.iter().cloned().collect();
            c.categories.insert(*cat, settings::pick(cur, want, &keys));
        }
    }
    c
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ApplyResult {
    backup_id: String,
    cloud_changed: bool,
    local_changed: bool,
    skipped: Vec<Category>,
}

/// Applies to the signed-in account: backup, cloud write + verify, local ini files.
/// Caller holds the busy lock and has checked that the game is closed.
async fn apply_now(
    api: &RiotApi,
    s: &Session,
    cfg: &Config,
    cats: &[Category],
    opts: &ApplyOptions,
    reason: (&str, &str),
    only: Option<&BTreeMap<Category, Vec<String>>>,
) -> CmdResult<ApplyResult> {
    let acc = api.account(s).await;
    let prefs = api.get_prefs(s).await.map_err(err)?;
    let paths = local::paths(&s.puuid);
    let riot_text = paths.as_ref().and_then(|p| local::read_text(&p.riot_ini));
    let game_text = paths.as_ref().and_then(|p| local::read_text(&p.game_ini));

    let backup = store::create_backup(
        &s.puuid,
        &acc.riot_id(),
        reason,
        Some(&prefs.data),
        riot_text.as_deref(),
        game_text.as_deref(),
    )
    .map_err(err)?;

    let cats: Vec<Category> = cats.iter().copied().filter(|c| cfg.categories.contains_key(c)).collect();
    // Only some values of a category: apply the account's own category with just those changed.
    let picked;
    let cfg = match only {
        Some(only) if !only.is_empty() => {
            let files = LocalFiles {
                riot_ini: riot_text.as_deref().map(Ini::parse),
                game_ini: game_text.as_deref().map(Ini::parse),
            };
            picked = picked_config(cfg, &settings::extract(&prefs.value, &files), only);
            &picked
        }
        _ => cfg,
    };
    let new_cloud = settings::apply_cloud(&prefs.value, cfg, &cats, opts).map_err(err)?;
    let cloud_changed = new_cloud != prefs.value;
    if cloud_changed {
        api.save_prefs(s, &new_cloud).await.map_err(err)?;
        let check = api.get_prefs(s).await.map_err(err)?;
        if check.value != new_cloud {
            return Err(msg::code("partialSave"));
        }
    }

    let mut skipped = vec![];
    let mut local_changed = false;
    let local_cats: Vec<Category> = cats.iter().copied().filter(|c| !c.is_cloud()).collect();
    if !local_cats.is_empty() {
        match &paths {
            Some(p) if riot_text.is_some() || game_text.is_some() => {
                if local::valorant_running() {
                    return Err(game_running());
                }
                let mut files = LocalFiles {
                    riot_ini: riot_text.as_deref().map(Ini::parse),
                    game_ini: game_text.as_deref().map(Ini::parse),
                };
                let cloud_keys: HashSet<String> = settings::cloud_short_names(&prefs.value)
                    .union(&settings::cloud_short_names(&new_cloud))
                    .cloned()
                    .collect();
                local_changed = write_local(p, &mut files, cfg, &cats, &cloud_keys)?;
            }
            _ => skipped = local_cats,
        }
    }
    Ok(ApplyResult { backup_id: backup.id, cloud_changed, local_changed, skipped })
}

fn write_local(
    p: &local::LocalPaths,
    files: &mut LocalFiles,
    cfg: &Config,
    cats: &[Category],
    cloud_keys: &HashSet<String>,
) -> CmdResult<bool> {
    let (riot_changed, game_changed) = settings::apply_local(files, cfg, cats, cloud_keys);
    if riot_changed {
        local::write_text(&p.riot_ini, &files.riot_ini.as_ref().unwrap().render()).map_err(err)?;
    }
    if game_changed {
        local::write_text(&p.game_ini, &files.game_ini.as_ref().unwrap().render()).map_err(err)?;
    }
    Ok(riot_changed || game_changed)
}

#[tauri::command]
async fn apply_config(
    state: State<'_, AppState>,
    id: String,
    categories: Vec<Category>,
    crosshair_append: bool,
    only: Option<BTreeMap<Category, Vec<String>>>,
    crosshair_profiles: Option<Vec<usize>>,
    muted_words: Option<bool>,
) -> CmdResult<ApplyResult> {
    let _busy = state.busy.try_lock().map_err(|_| busy())?;
    if local::valorant_running() {
        return Err(game_running());
    }
    let cfg = store::load_config(&id).map_err(err)?;
    let s = state.api.session().await.map_err(err)?;
    apply_now(
        &state.api,
        &s,
        &cfg,
        &categories,
        &ApplyOptions { crosshair_append, crosshair_profiles, muted_words: muted_words.unwrap_or(false) },
        ("beforeApply", &cfg.name),
        only.as_ref(),
    )
    .await
}

// ---------- accounts & sync ----------

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AccountInfo {
    puuid: String,
    game_name: String,
    tag_line: String,
    region: String,
    /// Last time the game wrote this account's settings on this PC.
    last_played: Option<i64>,
    is_current: bool,
    has_local: bool,
    /// Current crosshair profile (`primary` set), for the card preview.
    crosshair: Option<Value>,
    sensitivity: Option<f64>,
    pending: Vec<store::SyncTask>,
}

fn preview_of(prefs: &Value) -> (Option<Value>, Option<f64>) {
    let find = |arr: &str, name: &str| -> Option<Value> {
        prefs.get(arr)?.as_array()?.iter().find_map(|e| {
            (settings::short_name(e.get("settingEnum")?.as_str()?) == name).then(|| e.get("value").cloned()).flatten()
        })
    };
    let crosshair = find("stringSettings", settings::CROSSHAIR_DATA)
        .and_then(|v| serde_json::from_str::<Value>(v.as_str()?).ok())
        .and_then(|d| {
            let profiles = d.get("profiles")?.as_array()?;
            let i = d.get("currentProfile").and_then(Value::as_u64).unwrap_or(0) as usize;
            profiles.get(i).or(profiles.first())?.get("primary").cloned()
        });
    let sens = find("floatSettings", "MouseSensitivity").and_then(|v| v.as_f64());
    (crosshair, sens)
}

#[tauri::command]
async fn list_accounts(state: State<'_, AppState>) -> CmdResult<Vec<AccountInfo>> {
    let api = &state.api;
    let dirs = local::account_dirs();
    let session = api.session().await.ok();
    let mut known = store::known_accounts();

    if let Some(s) = &session {
        let acc = api.account(s).await;
        if !acc.game_name.is_empty() {
            known.insert(s.puuid.clone(), store::KnownAccount { game_name: acc.game_name, tag_line: acc.tag_line });
        }
        let unknown: Vec<&local::AccountDir> = dirs.iter().filter(|d| !known.contains_key(&d.puuid)).collect();
        if let (false, Some(version)) = (unknown.is_empty(), local::client_version()) {
            let mut by_shard: BTreeMap<&str, Vec<String>> = BTreeMap::new();
            for d in &unknown {
                by_shard.entry(riot::shard_of(&d.region)).or_default().push(d.puuid.clone());
            }
            for (shard, puuids) in by_shard {
                if let Ok(list) = api.resolve_names(s, shard, &version, &puuids).await {
                    for a in list {
                        known.insert(a.puuid, store::KnownAccount { game_name: a.game_name, tag_line: a.tag_line });
                    }
                }
            }
        }
        store::save_known_accounts(&known).ok();
    }

    let tasks = store::sync_tasks();
    let current = session.as_ref().map(|s| s.puuid.clone());
    let mut out: Vec<AccountInfo> = vec![];
    let mut seen_current = false;
    for d in &dirs {
        let is_current = current.as_deref() == Some(d.puuid.as_str());
        seen_current |= is_current;
        let paths = local::paths(&d.puuid);
        let (crosshair, sensitivity) = paths.as_ref().and_then(mirror_prefs).map(|p| preview_of(&p)).unwrap_or_default();
        let k = known.get(&d.puuid);
        out.push(AccountInfo {
            puuid: d.puuid.clone(),
            game_name: k.map(|k| k.game_name.clone()).unwrap_or_default(),
            tag_line: k.map(|k| k.tag_line.clone()).unwrap_or_default(),
            region: d.region.clone(),
            last_played: local::modified_ms(&d.path.join("Windows").join("RiotUserSettings.ini")),
            is_current,
            has_local: true,
            crosshair,
            sensitivity,
            pending: tasks.iter().filter(|t| t.puuid == d.puuid).cloned().collect(),
        });
    }
    if let (Some(s), false) = (&session, seen_current) {
        let k = known.get(&s.puuid);
        out.push(AccountInfo {
            puuid: s.puuid.clone(),
            game_name: k.map(|k| k.game_name.clone()).unwrap_or_default(),
            tag_line: k.map(|k| k.tag_line.clone()).unwrap_or_default(),
            region: String::new(),
            last_played: None,
            is_current: true,
            has_local: false,
            crosshair: None,
            sensitivity: None,
            pending: tasks.iter().filter(|t| t.puuid == s.puuid).cloned().collect(),
        });
    }
    // The signed-in account's copy on disk can lag behind the cloud: show the cloud.
    if let Some(s) = &session {
        if let (Some(a), Ok(prefs)) = (out.iter_mut().find(|a| a.is_current), api.get_prefs(s).await) {
            (a.crosshair, a.sensitivity) = preview_of(&prefs.value);
        }
    }
    out.sort_by_key(|a| (!a.is_current, std::cmp::Reverse(a.last_played)));
    Ok(out)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct SyncOutcome {
    puuid: String,
    account: String,
    /// Applied right away (signed-in account: everything; others: graphics/display).
    applied: Vec<Category>,
    /// Waiting until the account signs in to Riot Client.
    pending: Vec<Category>,
    skipped: Vec<Category>,
    backup_id: Option<String>,
    error: Option<String>,
}

#[tauri::command]
async fn sync_config(
    state: State<'_, AppState>,
    id: String,
    puuids: Vec<String>,
    categories: Vec<Category>,
    crosshair_append: bool,
    only: Option<BTreeMap<Category, Vec<String>>>,
    crosshair_profiles: Option<Vec<usize>>,
    muted_words: Option<bool>,
) -> CmdResult<Vec<SyncOutcome>> {
    let _busy = state.busy.try_lock().map_err(|_| busy())?;
    if local::valorant_running() {
        return Err(game_running());
    }
    let cfg = store::load_config(&id).map_err(err)?;
    let cats: Vec<Category> = categories.into_iter().filter(|c| cfg.categories.contains_key(c)).collect();
    let only = only.filter(|o| !o.is_empty());
    let muted_words = muted_words.unwrap_or(false);
    let opts = ApplyOptions { crosshair_append, crosshair_profiles: crosshair_profiles.clone(), muted_words };
    let session = state.api.session().await.ok();
    let known = store::known_accounts();
    let reason = ("beforeSync", cfg.name.as_str());
    let mut out = vec![];

    for puuid in puuids.iter().map(|p| p.to_ascii_lowercase()) {
        let account = label_of(&puuid, &known);
        let mut o = SyncOutcome {
            puuid: puuid.clone(),
            account: account.clone(),
            applied: vec![],
            pending: vec![],
            skipped: vec![],
            backup_id: None,
            error: None,
        };
        if let Some(s) = session.as_ref().filter(|s| s.puuid == puuid) {
            match apply_now(&state.api, s, &cfg, &cats, &opts, reason, only.as_ref()).await {
                Ok(r) => {
                    o.applied = cats.iter().copied().filter(|c| !r.skipped.contains(c)).collect();
                    o.skipped = r.skipped;
                    o.backup_id = Some(r.backup_id);
                }
                Err(e) => o.error = Some(e),
            }
            out.push(o);
            continue;
        }

        let local_cats: Vec<Category> = cats.iter().copied().filter(|c| !c.is_cloud()).collect();
        let cloud_cats: Vec<Category> = cats.iter().copied().filter(|c| c.is_cloud()).collect();
        if !local_cats.is_empty() {
            let paths = local::paths(&puuid);
            let riot_text = paths.as_ref().and_then(|p| local::read_text(&p.riot_ini));
            let game_text = paths.as_ref().and_then(|p| local::read_text(&p.game_ini));
            match &paths {
                Some(p) if riot_text.is_some() || game_text.is_some() => {
                    let res = store::create_backup(&puuid, &account, reason, None, riot_text.as_deref(), game_text.as_deref())
                        .map_err(err)
                        .and_then(|b| {
                            let mut files = LocalFiles {
                                riot_ini: riot_text.as_deref().map(Ini::parse),
                                game_ini: game_text.as_deref().map(Ini::parse),
                            };
                            let picked = only.as_ref().map(|only| {
                                let prefs = mirror_prefs(p).unwrap_or_else(|| Value::Object(Default::default()));
                                picked_config(&cfg, &settings::extract(&prefs, &files), only)
                            });
                            let cfg = picked.as_ref().unwrap_or(&cfg);
                            write_local(p, &mut files, cfg, &local_cats, &HashSet::new()).map(|_| b.id)
                        });
                    match res {
                        Ok(b) => {
                            o.applied = local_cats;
                            o.backup_id = Some(b);
                        }
                        Err(e) => o.error = Some(e),
                    }
                }
                _ => o.skipped = local_cats,
            }
        }
        if !cloud_cats.is_empty() {
            let task = store::SyncTask {
                id: model::new_id(),
                config_id: cfg.id.clone(),
                config_name: cfg.name.clone(),
                puuid: puuid.clone(),
                account: account.clone(),
                categories: cloud_cats.clone(),
                crosshair_append,
                crosshair_profiles: crosshair_profiles.clone(),
                muted_words,
                only: only.as_ref().map(|o| o.iter().filter(|(c, _)| c.is_cloud()).map(|(c, k)| (*c, k.clone())).collect()),
                created_at: chrono::Utc::now().timestamp_millis(),
            };
            match store::queue_sync(task) {
                Ok(()) => o.pending = cloud_cats,
                Err(e) => o.error = Some(err(e)),
            }
        }
        out.push(o);
    }
    Ok(out)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PendingRun {
    config_name: String,
    account: String,
    backup_id: Option<String>,
    changed: bool,
    error: Option<String>,
}

/// Runs the sync tasks queued for the signed-in account. Does nothing while the game runs.
#[tauri::command]
async fn run_pending(state: State<'_, AppState>) -> CmdResult<Vec<PendingRun>> {
    let Ok(_busy) = state.busy.try_lock() else { return Ok(vec![]) };
    if local::valorant_running() {
        return Ok(vec![]);
    }
    let s = state.api.session().await.map_err(err)?;
    let mut tasks: Vec<store::SyncTask> = store::sync_tasks().into_iter().filter(|t| t.puuid == s.puuid).collect();
    tasks.sort_by_key(|t| t.created_at);
    let mut out = vec![];
    for t in tasks {
        let Ok(cfg) = store::load_config(&t.config_id) else {
            store::remove_sync(&t.id).ok();
            out.push(PendingRun {
                config_name: t.config_name,
                account: t.account,
                backup_id: None,
                changed: false,
                error: Some(msg::code("configDeleted")),
            });
            continue;
        };
        let opts = ApplyOptions {
            crosshair_append: t.crosshair_append,
            crosshair_profiles: t.crosshair_profiles.clone(),
            muted_words: t.muted_words,
        };
        match apply_now(&state.api, &s, &cfg, &t.categories, &opts, ("beforeSync", &cfg.name), t.only.as_ref()).await {
            Ok(r) => {
                store::remove_sync(&t.id).ok();
                out.push(PendingRun {
                    config_name: cfg.name,
                    account: t.account,
                    backup_id: Some(r.backup_id),
                    changed: r.cloud_changed || r.local_changed,
                    error: None,
                });
            }
            Err(e) => {
                out.push(PendingRun { config_name: cfg.name, account: t.account, backup_id: None, changed: false, error: Some(e) });
                break;
            }
        }
    }
    Ok(out)
}

/// Removes an account from this PC: backs up its two settings files, deletes its VALORANT config
/// folder, forgets its name and drops its queued syncs. Cloud settings stay with Riot; the game makes
/// the folder again the next time the account plays here, with graphics and display at defaults.
#[tauri::command]
async fn remove_account(state: State<'_, AppState>, puuid: String) -> CmdResult<String> {
    let _busy = state.busy.try_lock().map_err(|_| busy())?;
    if local::valorant_running() {
        return Err(game_running());
    }
    let puuid = puuid.to_ascii_lowercase();
    if state.api.session().await.is_ok_and(|s| s.puuid == puuid) {
        return Err(msg::code("removeSignedIn"));
    }
    let mut known = store::known_accounts();
    let account = label_of(&puuid, &known);
    let paths = local::paths(&puuid);
    let riot = paths.as_ref().and_then(|p| local::read_text(&p.riot_ini));
    let game = paths.as_ref().and_then(|p| local::read_text(&p.game_ini));
    let backup = store::create_backup(&puuid, &account, ("beforeRemove", ""), None, riot.as_deref(), game.as_deref())
        .map_err(err)?;
    local::remove_account_dirs(&puuid).map_err(err)?;
    if known.remove(&puuid).is_some() {
        store::save_known_accounts(&known).map_err(err)?;
    }
    for t in store::sync_tasks().into_iter().filter(|t| t.puuid == puuid) {
        store::remove_sync(&t.id).map_err(err)?;
    }
    Ok(backup.id)
}

#[tauri::command]
fn cancel_sync(id: String) -> CmdResult<()> {
    store::remove_sync(&id).map_err(err)
}

// ---------- backups ----------

#[tauri::command]
fn list_backups() -> CmdResult<Vec<store::BackupMeta>> {
    store::list_backups().map_err(err)
}

#[tauri::command]
fn delete_backup(id: String) -> CmdResult<()> {
    store::delete_backup(&id).map_err(err)
}

#[tauri::command]
async fn restore_backup(state: State<'_, AppState>, id: String) -> CmdResult<String> {
    let _busy = state.busy.try_lock().map_err(|_| busy())?;
    if local::valorant_running() {
        return Err(game_running());
    }
    let api = &state.api;
    let b = store::load_backup(&id).map_err(err)?;
    let paths = local::paths(&b.meta.puuid);
    let when = b.meta.created_at.to_string();
    let reason = ("beforeRestore", when.as_str());
    let riot_now = paths.as_ref().and_then(|p| local::read_text(&p.riot_ini));
    let game_now = paths.as_ref().and_then(|p| local::read_text(&p.game_ini));

    if paths.is_none() && (b.riot_ini.is_some() || b.game_ini.is_some()) {
        // The account's folder is gone (removed from this PC): it comes back when the account plays here.
        return Err(msg::code("noLocalFiles"));
    }
    let safety = if b.meta.has_cloud {
        let s = api.session().await.map_err(err)?;
        if s.puuid != b.meta.puuid {
            return Err(msg::with("wrongAccount", serde_json::json!({ "account": b.meta.account })));
        }
        let acc = api.account(&s).await;
        let prefs = api.get_prefs(&s).await.map_err(err)?;
        let safety =
            store::create_backup(&s.puuid, &acc.riot_id(), reason, Some(&prefs.data), riot_now.as_deref(), game_now.as_deref())
                .map_err(err)?;
        if let Some(c) = b.cloud.as_deref().map(str::trim).filter(|c| !c.is_empty()) {
            api.save_raw(&s, c).await.map_err(err)?;
        }
        safety
    } else {
        // Local-only backup (sync to an account that wasn't signed in): no Riot Client needed.
        store::create_backup(&b.meta.puuid, &b.meta.account, reason, None, riot_now.as_deref(), game_now.as_deref())
            .map_err(err)?
    };
    if let Some(p) = &paths {
        if let Some(t) = &b.riot_ini {
            local::write_text(&p.riot_ini, t).map_err(err)?;
        }
        if let Some(t) = &b.game_ini {
            local::write_text(&p.game_ini, t).map_err(err)?;
        }
    }
    Ok(safety.id)
}

#[tauri::command]
fn open_backups_folder() -> CmdResult<()> {
    let dir = store::app_dir().map_err(err)?.join("backups");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    std::process::Command::new("explorer").arg(dir).spawn().map_err(|e| e.to_string())?;
    Ok(())
}

/// The project's Discord invite. Fixed here: the app never opens an address it was handed.
const DISCORD_INVITE: &str = "https://discord.gg/vh7TpFgvgS";

#[tauri::command]
fn open_discord() -> CmdResult<()> {
    std::process::Command::new("explorer").arg(DISCORD_INVITE).spawn().map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn open_data_folder() -> CmdResult<()> {
    let dir = store::app_dir().map_err(err)?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    std::process::Command::new("explorer").arg(dir).spawn().map_err(|e| e.to_string())?;
    Ok(())
}

// ---------- integrity ----------

/// GitHub repository whose releases carry SHA256SUMS.txt for the portable exe.
const REPO: &str = "ItzRxg3/ValorantCM";
const RELEASE_ASSET: &str = "ValorantCM.exe";

fn sha256_file(path: &std::path::Path) -> anyhow::Result<String> {
    use sha2::{Digest, Sha256};
    use std::io::Read;
    let mut f = std::fs::File::open(path)?;
    let mut h = Sha256::new();
    let mut buf = vec![0u8; 1 << 16];
    loop {
        let n = f.read(&mut buf)?;
        if n == 0 {
            break;
        }
        h.update(&buf[..n]);
    }
    Ok(h.finalize().iter().map(|b| format!("{b:02x}")).collect())
}

#[tauri::command]
async fn exe_hash() -> CmdResult<String> {
    tauri::async_runtime::spawn_blocking(|| {
        let exe = std::env::current_exe()?;
        sha256_file(&exe)
    })
    .await
    .map_err(|e| e.to_string())?
    .map_err(err)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct ReleaseCheck {
    version: String,
    hash: String,
    expected: Option<String>,
    /// match | mismatch | missing
    status: &'static str,
}

/// The version as people see it: "1.0.0-a" (semver, used for tags) reads as "1.0.0a".
fn shown_version(v: &impl std::fmt::Display) -> String {
    let v = v.to_string();
    match v.split_once('-') {
        Some((base, pre)) if pre.starts_with(|c: char| c.is_ascii_alphabetic()) => format!("{base}{pre}"),
        _ => v,
    }
}

/// Compares this exe with SHA256SUMS.txt of the GitHub release for the same version.
#[tauri::command]
async fn verify_release(app: tauri::AppHandle, state: State<'_, AppState>) -> CmdResult<ReleaseCheck> {
    let tag = app.package_info().version.to_string();
    let version = shown_version(&app.package_info().version);
    let hash = exe_hash().await?;
    let url = format!("https://github.com/{REPO}/releases/download/v{tag}/SHA256SUMS.txt");
    let sums = state
        .api
        .fetch_text(&url)
        .await
        .map_err(|e| msg::with("verifyError", serde_json::json!({ "reason": format!("{e:#}") })))?;
    let expected = sums.as_deref().and_then(|text| {
        text.lines().find_map(|line| {
            let (h, file) = line.trim().split_once(char::is_whitespace)?;
            let file = file.trim().trim_start_matches('*');
            file.eq_ignore_ascii_case(RELEASE_ASSET).then(|| h.to_ascii_lowercase())
        })
    });
    let status = match &expected {
        None => "missing",
        Some(e) if *e == hash => "match",
        Some(_) => "mismatch",
    };
    Ok(ReleaseCheck { version, hash, expected, status })
}

// ---------- sharing ----------

#[tauri::command]
fn share_code(id: String, categories: Vec<Category>, muted_words: Option<bool>) -> CmdResult<String> {
    let cfg = store::load_config(&id).map_err(err)?;
    store::to_code(&settings::for_share(&cfg, &categories, muted_words.unwrap_or(false))).map_err(err)
}

#[tauri::command]
fn export_file(id: String, categories: Vec<Category>, path: String, muted_words: Option<bool>) -> CmdResult<()> {
    let cfg = store::load_config(&id).map_err(err)?;
    let shared = settings::for_share(&cfg, &categories, muted_words.unwrap_or(false));
    let json = serde_json::to_vec_pretty(&shared).map_err(|e| e.to_string())?;
    std::fs::write(&path, json).map_err(|e| msg::with("saveFile", serde_json::json!({ "reason": e.to_string() })))
}

#[tauri::command]
fn import_code(code: String) -> CmdResult<Config> {
    store::from_code(&code).and_then(store::adopt).map_err(err)
}

#[tauri::command]
fn import_file(path: String) -> CmdResult<Config> {
    store::from_file(&path).and_then(store::adopt).map_err(err)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .manage(AppState { api: RiotApi::new().expect("http client"), busy: Default::default() })
        .setup(|app| {
            use tauri::Manager;
            if let Some(w) = app.get_webview_window("main") {
                w.set_title(&format!("ValorantCM {} | by github.com/@ItzRxg3", shown_version(&app.package_info().version))).ok();
                // The page shows the window once its first data is on screen; this is the fallback
                // if the page never gets there.
                std::thread::spawn(move || {
                    std::thread::sleep(std::time::Duration::from_secs(4));
                    if !w.is_visible().unwrap_or(true) {
                        w.show().ok();
                    }
                });
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            status,
            list_configs,
            snapshot,
            snapshot_account,
            update_config,
            delete_config,
            preview_apply,
            apply_config,
            list_accounts,
            sync_config,
            run_pending,
            cancel_sync,
            list_backups,
            delete_backup,
            restore_backup,
            open_backups_folder,
            open_data_folder,
            open_discord,
            remove_account,
            preview_sync,
            save_config_edit,
            exe_hash,
            verify_release,
            share_code,
            export_file,
            import_code,
            import_file,
        ])
        .run(tauri::generate_context!())
        .expect("error while running ValorantCM");
}
