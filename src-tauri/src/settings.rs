//! Splitting Riot's settings into categories, and merging a config back into an account.
//!
//! Riot's cloud blob stores only values that differ from defaults, so applying a category
//! *replaces* it: every target entry of that category is dropped, then the config's entries
//! are added. Personal/system keys (accepted terms, muted words, devices, …) are never touched.

use crate::ini::Ini;
use crate::model::{Category, CategoryData, Config};
use anyhow::{anyhow, Result};
use serde::Serialize;
use serde_json::{json, Map, Value};
use std::collections::{BTreeMap, BTreeSet, HashSet};
use std::sync::OnceLock;

pub const RIOT_SECTION: &str = "Settings";
pub const GUS_MAIN: &str = "/Script/ShooterGame.ShooterGameUserSettings";
pub const GUS_SCALABILITY: &str = "ScalabilityGroups";
pub const CROSSHAIR_DATA: &str = "SavedCrosshairProfileData";

const SETTING_ARRAYS: [(&str, &str); 4] = [
    ("floatSettings", "EAresFloatSettingName"),
    ("boolSettings", "EAresBoolSettingName"),
    ("intSettings", "EAresIntSettingName"),
    ("stringSettings", "EAresStringSettingName"),
];
const BIND_KEYS: [&str; 4] = ["actionMappings", "axisMappings", "settingsProfiles", "settingsProfileData"];
const EMPTY_WHEN_MISSING: [&str; 2] = ["actionMappings", "axisMappings"];

const PRIVATE: &[&str] = &[
    "DeletedInboxEntries",
    "PreferredGamePods",
    "VoiceDeviceRenderHandle",
    "VoiceDeviceCaptureHandle",
    "ContextAwareModuleComplete",
    "CollectionShowOwnedOnly",
    "ShootingRangeSkillTestSetting",
    "ShootingRangeBotArmorEnabled",
    "LocalSettingsVersion",
];
/// Muted words: kept in a config with Interface, but written to an account only when the apply asks for
/// it ([`ApplyOptions::muted_words`]). They are personal, so a plain apply leaves the account's own list.
pub const MUTED_WORDS: &str = "MutedWords";
const PRIVATE_PREFIXES: &[&str] = &["Has", "LastSeen", "LastAccepted", "LastKnown"];
const AUDIO_MARKERS: &[&str] = &["Volume", "Music", "Voice", "Voip", "PushToTalk", "HRTF", "Audio", "Sound"];
/// Keys of the Graphics category, the settings stored on this PC only. Network Buffering
/// (`NetworkSmoothing`) is no video setting, but the game keeps it in RiotUserSettings.ini only too.
const GRAPHICS_MARKERS: &[&str] = &[
    "Quality", "Framerate", "Reflex", "Clarity", "Vignette", "Distortion", "Sharpen", "Bloom", "Shadow",
    "Anisotrop", "AntiAlias", "VSync", "Fidelity", "Upscal", "Multithread", "NetworkSmoothing",
];
const DISPLAY_KEYS: &[&str] = &[
    "ResolutionSizeX",
    "ResolutionSizeY",
    "LastUserConfirmedResolutionSizeX",
    "LastUserConfirmedResolutionSizeY",
    "FullscreenMode",
    "LastConfirmedFullscreenMode",
    "PreferredFullscreenMode",
    "bShouldLetterbox",
    "bLastConfirmedShouldLetterbox",
    "bUseHDRDisplayOutput",
    "HDRDisplayOutputNits",
];
const GRAPHICS_GUS_KEYS: &[&str] = &["bUseVSync", "FrameRateLimit"];

pub fn short_name(setting_enum: &str) -> &str {
    setting_enum.rsplit("::").next().unwrap_or(setting_enum)
}

fn enum_of(entry: &Value) -> Option<&str> {
    entry.get("settingEnum")?.as_str()
}

pub fn is_private(name: &str) -> bool {
    PRIVATE.contains(&name) || PRIVATE_PREFIXES.iter().any(|p| name.starts_with(p))
}

/// Category of a cloud setting by its short name; `None` = personal/system, never transferred.
pub fn classify_cloud(name: &str) -> Option<Category> {
    if is_private(name) {
        None
    } else if name.contains("Crosshair") {
        Some(Category::Crosshair)
    } else if name.starts_with("Mic") || AUDIO_MARKERS.iter().any(|m| name.contains(m)) {
        Some(Category::Audio)
    } else if name.contains("Sensitivity") || name.contains("Mouse") || name.contains("RawInput") {
        Some(Category::Mouse)
    } else {
        Some(Category::Interface)
    }
}

pub fn is_local_graphics(name: &str) -> bool {
    !is_private(name) && GRAPHICS_MARKERS.iter().any(|m| name.contains(m))
}

pub fn gkey(section: &str, key: &str) -> String {
    format!("[{section}]{key}")
}

pub fn split_gkey(k: &str) -> Option<(&str, &str)> {
    let rest = k.strip_prefix('[')?;
    let i = rest.find(']')?;
    Some((&rest[..i], &rest[i + 1..]))
}

#[derive(Default, Clone)]
pub struct LocalFiles {
    pub riot_ini: Option<Ini>,
    pub game_ini: Option<Ini>,
}

pub fn cloud_short_names(prefs: &Value) -> HashSet<String> {
    SETTING_ARRAYS
        .iter()
        .filter_map(|(arr, _)| prefs.get(*arr)?.as_array())
        .flatten()
        .filter_map(enum_of)
        .map(|e| short_name(e).to_owned())
        .collect()
}

/// Splits an account's current state into categories.
pub fn extract(prefs: &Value, local: &LocalFiles) -> BTreeMap<Category, CategoryData> {
    let mut out: BTreeMap<Category, CategoryData> =
        Category::CLOUD.iter().map(|c| (*c, CategoryData::default())).collect();

    for (arr, _) in SETTING_ARRAYS {
        for e in prefs.get(arr).and_then(Value::as_array).into_iter().flatten() {
            if let Some(cat) = enum_of(e).map(short_name).and_then(classify_cloud) {
                out.entry(cat).or_default().settings.push(e.clone());
            }
        }
    }
    let binds = out.entry(Category::Binds).or_default();
    for key in BIND_KEYS {
        if let Some(v) = prefs.get(key) {
            binds.extra.insert(key.to_owned(), v.clone());
        }
    }

    let cloud_keys = cloud_short_names(prefs);
    if let (Some(riot), Some(game)) = (&local.riot_ini, &local.game_ini) {
        let mut g = CategoryData::default();
        for (k, v) in riot.entries(RIOT_SECTION) {
            let s = short_name(&k);
            if is_local_graphics(s) && !cloud_keys.contains(s) {
                g.riot_ini.insert(k, v);
            }
        }
        for k in GRAPHICS_GUS_KEYS {
            if let Some(v) = game.get(GUS_MAIN, k) {
                g.game_ini.insert(gkey(GUS_MAIN, k), v);
            }
        }
        for (k, v) in game.entries(GUS_SCALABILITY) {
            g.game_ini.insert(gkey(GUS_SCALABILITY, &k), v);
        }
        out.insert(Category::Graphics, g);
    }
    if let Some(game) = &local.game_ini {
        let mut d = CategoryData::default();
        for k in DISPLAY_KEYS {
            if let Some(v) = game.get(GUS_MAIN, k) {
                d.game_ini.insert(gkey(GUS_MAIN, k), v);
            }
        }
        out.insert(Category::Display, d);
    }
    out
}

/// Which GameUserSettings.ini keys a category may carry.
fn game_key_allowed(cat: Category, section: &str, key: &str) -> bool {
    match cat {
        Category::Graphics => {
            (section == GUS_MAIN && GRAPHICS_GUS_KEYS.contains(&key)) || (section == GUS_SCALABILITY && key.starts_with("sg."))
        }
        Category::Display => section == GUS_MAIN && DISPLAY_KEYS.contains(&key),
        _ => false,
    }
}

/// An ini key or value that can't break out of its line.
fn ini_safe(s: &str) -> bool {
    !s.contains(['\r', '\n', '\0'])
}

fn value_fits(prefix: &str, name: &str, v: &Value) -> bool {
    match prefix {
        "EAresFloatSettingName" => v.is_number(),
        "EAresIntSettingName" => v.is_i64() || v.is_u64(),
        "EAresBoolSettingName" => v.is_boolean(),
        "EAresStringSettingName" => match v.as_str() {
            Some(text) if name == CROSSHAIR_DATA => serde_json::from_str::<Value>(text).is_ok_and(|j| j.is_object()),
            Some(_) => true,
            None => false,
        },
        _ => false,
    }
}

/// Drops everything a config must not carry: entries in the wrong category, personal keys,
/// values of the wrong type, unknown ini keys, multi-line ini values. Used for imported and
/// edited configs; a config taken from an account passes through unchanged.
pub fn sanitize(cfg: &mut Config) {
    for (cat, data) in cfg.categories.iter_mut() {
        let cat = *cat;
        data.settings.retain(|e| {
            let Some(name) = enum_of(e) else { return false };
            let Some((prefix, short)) = name.split_once("::") else { return false };
            let known = SETTING_ARRAYS.iter().any(|(_, p)| *p == prefix);
            known && classify_cloud(short) == Some(cat) && e.get("value").is_some_and(|v| value_fits(prefix, short, v))
        });
        if cat == Category::Binds {
            data.extra.retain(|k, v| BIND_KEYS.contains(&k.as_str()) && (v.is_array() || v.is_object()));
        } else {
            data.extra.clear();
        }
        if cat == Category::Graphics {
            data.riot_ini.retain(|k, v| is_local_graphics(short_name(k)) && ini_safe(k) && !k.contains('=') && ini_safe(v));
        } else {
            data.riot_ini.clear();
        }
        data.game_ini.retain(|k, v| {
            split_gkey(k).is_some_and(|(section, key)| game_key_allowed(cat, section, key)) && ini_safe(v)
        });
    }
}

pub fn build_config(name: String, prefs: &Value, local: &LocalFiles, source: Option<String>) -> Config {
    let mut cfg = Config::new(name);
    cfg.source = source;
    cfg.settings_version = prefs.get("roamingSetttingsVersion").and_then(Value::as_u64);
    cfg.categories = extract(prefs, local);
    cfg
}

fn unquote(v: &str) -> String {
    let Some(inner) = v.strip_prefix('"').and_then(|x| x.strip_suffix('"')) else { return v.to_owned() };
    let mut out = String::with_capacity(inner.len());
    let mut chars = inner.chars();
    while let Some(c) = chars.next() {
        if c == '\\' {
            if let Some(n) = chars.next() {
                out.push(n);
            }
        } else {
            out.push(c);
        }
    }
    out
}

/// Rebuilds an account's cloud blob from its copy on this PC: the roaming part of
/// RiotUserSettings.ini (the game mirrors the cloud there) plus BackupKeybinds.json.
/// Lets us read accounts that aren't signed in right now, as of their last session here.
pub fn prefs_from_mirror(riot: &Ini, keybinds: Option<&Value>) -> Value {
    let mut out = Map::new();
    for (arr, _) in SETTING_ARRAYS {
        out.insert(arr.to_owned(), json!([]));
    }
    for (k, v) in riot.entries(RIOT_SECTION) {
        let Some((kind, name)) = k.split_once("::") else { continue };
        if is_local_graphics(name) {
            continue;
        }
        let parsed = match kind {
            "EAresFloatSettingName" => v.trim().parse::<f32>().ok().map(|f| ("floatSettings", json!(f as f64))),
            "EAresBoolSettingName" => match v.trim() {
                "True" | "true" => Some(("boolSettings", json!(true))),
                "False" | "false" => Some(("boolSettings", json!(false))),
                _ => None,
            },
            "EAresIntSettingName" => v.trim().parse::<i64>().ok().map(|i| ("intSettings", json!(i))),
            "EAresStringSettingName" => Some(("stringSettings", json!(unquote(&v)))),
            _ => None,
        };
        if let Some((arr, value)) = parsed {
            out[arr].as_array_mut().unwrap().push(json!({ "settingEnum": k, "value": value }));
        }
    }
    if let Some(kb) = keybinds {
        for key in BIND_KEYS {
            // The local file names the cloud's `settingsProfileData` "characterProfileData".
            let local_key = if key == "settingsProfileData" { "characterProfileData" } else { key };
            if let Some(v) = kb.get(key).or_else(|| kb.get(local_key)) {
                out.insert(key.to_owned(), v.clone());
            }
        }
    }
    Value::Object(out)
}

#[derive(Default, Clone, Debug)]
pub struct ApplyOptions {
    /// Add the config's crosshair profiles to the account's list instead of replacing it.
    pub crosshair_append: bool,
    /// With `crosshair_append`: add only these profiles (indexes in the config's list).
    pub crosshair_profiles: Option<Vec<usize>>,
    /// Write the config's muted words too (Interface). Otherwise the account keeps its own.
    pub muted_words: bool,
}

fn crosshair_data(strings: &[Value]) -> Option<(usize, Value)> {
    strings.iter().enumerate().find_map(|(i, e)| {
        (enum_of(e).map(short_name) == Some(CROSSHAIR_DATA))
            .then(|| e.get("value")?.as_str().and_then(|s| serde_json::from_str(s).ok()))
            .flatten()
            .map(|v| (i, v))
    })
}

/// Legacy flat crosshair keys as (flat key, stored type, path in a profile); shared with the
/// editor (src/lib/crosshairFlat.ts).
fn flat_keys() -> &'static [(String, String, String)] {
    static KEYS: OnceLock<Vec<(String, String, String)>> = OnceLock::new();
    KEYS.get_or_init(|| {
        let v: Value = serde_json::from_str(include_str!("../../src/lib/crosshairFlat.json")).expect("crosshairFlat.json");
        v["keys"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(|r| {
                let r = r.as_array()?;
                Some((r.first()?.as_str()?.to_owned(), r.get(1)?.as_str()?.to_owned(), r.get(2)?.as_str()?.to_owned()))
            })
            .collect()
    })
}

/// "(R=255,G=0,B=0,A=255)" -> {"b","g","r","a"} in the profile's own key order.
fn parse_flat_color(s: &str) -> Option<Value> {
    let mut c = [None; 4];
    for part in s.trim_matches(|ch| ch == '"' || ch == '(' || ch == ')').split(',') {
        let (k, v) = part.split_once('=')?;
        let k = k.trim();
        if k.len() != 1 {
            return None;
        }
        c["RGBA".find(k)?] = Some(v.trim().parse::<u32>().ok()?);
    }
    Some(json!({"b": c[2]?, "g": c[1]?, "r": c[0]?, "a": c[3].unwrap_or(255)}))
}

fn put_path(v: &mut Value, path: &str, x: Value) {
    let parts: Vec<&str> = path.split('.').collect();
    let mut cur = v;
    for k in &parts[..parts.len() - 1] {
        let Some(o) = cur.as_object_mut() else { return };
        cur = o.entry(k.to_string()).or_insert_with(|| json!({}));
    }
    if let Some(o) = cur.as_object_mut() {
        o.insert(parts[parts.len() - 1].to_owned(), x);
    }
}

/// The game draws the selected crosshair from the flat keys, not from its entry in the profile
/// list (checked in game 2026-12-04). Puts the stored flat values into that entry, as the game
/// itself does when it next saves the list.
fn overlay_flat(data: &mut Value, settings: &[Value]) {
    let cur = data.get("currentProfile").and_then(Value::as_u64).unwrap_or(0) as usize;
    let Some(p) = data.get_mut("profiles").and_then(Value::as_array_mut).and_then(|l| l.get_mut(cur)) else { return };
    if !p.is_object() {
        return;
    }
    let stored = |name: &str| settings.iter().find(|e| enum_of(e).map(short_name) == Some(name)).and_then(|e| e.get("value"));
    for (name, kind, path) in flat_keys() {
        let Some(v) = stored(name) else { continue };
        let v = match (kind.as_str(), v) {
            ("String", Value::String(s)) => parse_flat_color(s),
            ("Bool", Value::Bool(b)) => Some(json!(b)),
            ("Bool", Value::String(s)) => Some(json!(s.eq_ignore_ascii_case("true"))),
            ("Float", Value::Number(_)) => Some(v.clone()),
            ("Float", Value::String(s)) => s.trim().parse::<f64>().ok().map(|f| json!(f)),
            _ => None,
        };
        if let Some(v) = v {
            put_path(p, path, v);
        }
    }
    if let Some(n) = stored("CrosshairProfileName").and_then(Value::as_str).filter(|n| !n.is_empty()) {
        p["profileName"] = json!(n);
    }
}

fn has_crosshair_profiles(prefs: &Value) -> bool {
    prefs
        .get("stringSettings")
        .and_then(Value::as_array)
        .and_then(|s| crosshair_data(s))
        .and_then(|(_, d)| d.get("profiles")?.as_array().map(|p| !p.is_empty()))
        .unwrap_or(false)
}

fn append_crosshairs(obj: &mut Map<String, Value>, src: &CategoryData, only: Option<&[usize]>) -> Result<()> {
    let Some((_, mut src_data)) = crosshair_data(&src.settings) else { return Ok(()) };
    // Append what the source account showed, not a possibly older list entry.
    overlay_flat(&mut src_data, &src.settings);
    let Some(src_profiles) = src_data.get("profiles").and_then(Value::as_array) else { return Ok(()) };
    let strings = obj
        .get_mut("stringSettings")
        .and_then(Value::as_array_mut)
        .ok_or_else(|| anyhow!("no stringSettings"))?;
    let (idx, mut data) = crosshair_data(strings).ok_or_else(|| anyhow!("no crosshair data"))?;
    let profiles = data
        .get_mut("profiles")
        .and_then(Value::as_array_mut)
        .ok_or_else(|| anyhow!("crosshair data without profiles"))?;
    let mut names: HashSet<String> =
        profiles.iter().filter_map(|p| p.get("profileName")?.as_str().map(str::to_owned)).collect();
    let chosen = src_profiles.iter().enumerate().filter(|(i, _)| only.is_none_or(|l| l.contains(i)));
    for (_, p) in chosen {
        let mut p = p.clone();
        let base = p.get("profileName").and_then(Value::as_str).unwrap_or("Crosshair").to_owned();
        let mut name = base.clone();
        let mut n = 2;
        while names.contains(&name) {
            name = format!("{base} ({n})");
            n += 1;
        }
        p["profileName"] = Value::String(name.clone());
        names.insert(name);
        profiles.push(p);
    }
    strings[idx]["value"] = Value::String(serde_json::to_string(&data)?);
    Ok(())
}

/// Same entries regardless of order (keeps Riot's ordering when nothing really changed).
fn same_entries(a: &[Value], b: &[Value]) -> bool {
    let key = |l: &[Value]| {
        let mut v: Vec<String> = l.iter().map(Value::to_string).collect();
        v.sort();
        v
    };
    a.len() == b.len() && key(a) == key(b)
}

/// Returns the target cloud blob with the chosen categories of `cfg` applied.
pub fn apply_cloud(target: &Value, cfg: &Config, cats: &[Category], opts: &ApplyOptions) -> Result<Value> {
    let mut out = target.clone();
    let obj = out.as_object_mut().ok_or_else(|| anyhow!("unexpected settings format"))?;
    let mut replace: Vec<Category> =
        cats.iter().copied().filter(|c| c.is_cloud() && cfg.categories.contains_key(c)).collect();
    let append_xh = opts.crosshair_append && replace.contains(&Category::Crosshair) && has_crosshair_profiles(target);
    if append_xh {
        replace.retain(|c| *c != Category::Crosshair);
    }
    // the category a value moves with; muted words only when asked for
    let moves = |name: &str| classify_cloud(name).filter(|_| opts.muted_words || name != MUTED_WORDS);

    for (arr, prefix) in SETTING_ARRAYS {
        let mut list: Vec<Value> = obj.get(arr).and_then(Value::as_array).cloned().unwrap_or_default();
        let before = list.clone();
        list.retain(|e| match enum_of(e).map(short_name).and_then(moves) {
            Some(c) => !replace.contains(&c),
            None => true,
        });
        for c in &replace {
            for e in &cfg.categories[c].settings {
                let Some(name) = enum_of(e) else { continue };
                let in_array = name.strip_prefix(prefix).is_some_and(|r| r.starts_with("::"));
                if in_array && moves(short_name(name)).is_some() {
                    list.retain(|x| enum_of(x) != Some(name));
                    list.push(e.clone());
                }
            }
        }
        if !same_entries(&list, &before) {
            obj.insert(arr.to_owned(), Value::Array(list));
        }
    }

    if replace.contains(&Category::Binds) {
        let src = &cfg.categories[&Category::Binds].extra;
        for key in BIND_KEYS {
            match src.get(key) {
                Some(v) => {
                    obj.insert(key.to_owned(), v.clone());
                }
                None if EMPTY_WHEN_MISSING.contains(&key) => {
                    obj.insert(key.to_owned(), json!([]));
                }
                None => {}
            }
        }
    }

    if append_xh {
        append_crosshairs(obj, &cfg.categories[&Category::Crosshair], opts.crosshair_profiles.as_deref())?;
    }
    Ok(out)
}

/// Applies Graphics/Display to the local ini files. Returns (riot ini changed, game ini changed).
pub fn apply_local(
    local: &mut LocalFiles,
    cfg: &Config,
    cats: &[Category],
    cloud_keys: &HashSet<String>,
) -> (bool, bool) {
    let before = (
        local.riot_ini.as_ref().map(Ini::render),
        local.game_ini.as_ref().map(Ini::render),
    );
    for cat in [Category::Graphics, Category::Display] {
        let Some(data) = cats.contains(&cat).then(|| cfg.categories.get(&cat)).flatten() else { continue };
        if cat == Category::Graphics {
            if let Some(ini) = local.riot_ini.as_mut() {
                ini.remove_where(RIOT_SECTION, |k| {
                    let s = short_name(k);
                    is_local_graphics(s) && !cloud_keys.contains(s)
                });
                for (k, v) in &data.riot_ini {
                    if is_local_graphics(short_name(k)) && ini_safe(k) && !k.contains('=') && ini_safe(v) {
                        ini.set(RIOT_SECTION, k, v);
                    }
                }
            }
        }
        if let Some(ini) = local.game_ini.as_mut() {
            for (k, v) in &data.game_ini {
                if let Some((section, key)) = split_gkey(k) {
                    if game_key_allowed(cat, section, key) && ini_safe(v) {
                        ini.set(section, key, v);
                    }
                }
            }
        }
    }
    (
        local.riot_ini.as_ref().map(Ini::render) != before.0,
        local.game_ini.as_ref().map(Ini::render) != before.1,
    )
}

fn values_differ(a: Option<&Value>, b: Option<&Value>) -> bool {
    match (a, b) {
        (Some(Value::Number(x)), Some(Value::Number(y))) => {
            (x.as_f64().unwrap_or(0.0) - y.as_f64().unwrap_or(0.0)).abs() > 1e-6
        }
        _ => a != b,
    }
}

fn mapping_key(e: &Value) -> String {
    let s = |k: &str| e.get(k).map(Value::to_string).unwrap_or_default();
    let key = format!("{}|{}|{}", s("name"), s("characterName"), s("bindIndex"));
    // the two directions of an axis (MoveUp +1 fly up, -1 fly down) share name and slot
    match e.get("scale").and_then(Value::as_f64) {
        Some(x) if x < 0.0 => key + "|-",
        Some(_) => key + "|+",
        None => key,
    }
}

/// Entries of a keybind array by mapping key (action, agent, slot).
fn mapping_index(m: &Map<String, Value>, arr: &str) -> BTreeMap<String, Value> {
    m.get(arr)
        .and_then(Value::as_array)
        .into_iter()
        .flatten()
        .map(|e| (mapping_key(e), e.clone()))
        .collect()
}

/// One value a config would change on an account. `key` names it for [`pick`]:
/// `s:<settingEnum>`, `m:<array>|<mapping key>`, `x:<extra key>`, `r:<RiotUserSettings key>`,
/// `g:<[Section]Key>`. `from`/`to` absent: the key is not stored (the game's default).
#[derive(Serialize, Clone, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Change {
    pub key: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub from: Option<Value>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub to: Option<Value>,
}

/// Every value `want` would change in `cur` when its category is applied.
/// An empty muted words list (`"[]"`, what the game keeps after the last word is removed) is the same as none.
fn no_muted_words(e: &Value) -> bool {
    enum_of(e).map(short_name) == Some(MUTED_WORDS)
        && e.get("value")
            .and_then(Value::as_str)
            .is_some_and(|s| serde_json::from_str::<Vec<Value>>(s).is_ok_and(|l| l.is_empty()))
}

pub fn changes(cur: &CategoryData, want: &CategoryData) -> Vec<Change> {
    let mut out = vec![];
    let map = |l: &[Value]| -> BTreeMap<String, Value> {
        l.iter()
            .filter(|e| !no_muted_words(e))
            .filter_map(|e| Some((enum_of(e)?.to_owned(), e.get("value")?.clone())))
            .collect()
    };
    let (ma, mb) = (map(&cur.settings), map(&want.settings));
    for k in ma.keys().chain(mb.keys()).collect::<BTreeSet<_>>() {
        if values_differ(ma.get(k), mb.get(k)) {
            out.push(Change { key: format!("s:{k}"), from: ma.get(k).cloned(), to: mb.get(k).cloned() });
        }
    }
    for k in cur.extra.keys().chain(want.extra.keys()).collect::<BTreeSet<_>>() {
        if EMPTY_WHEN_MISSING.contains(&k.as_str()) {
            let (ia, ib) = (mapping_index(&cur.extra, k), mapping_index(&want.extra, k));
            for mk in ia.keys().chain(ib.keys()).collect::<BTreeSet<_>>() {
                if ia.get(mk) != ib.get(mk) {
                    out.push(Change { key: format!("m:{k}|{mk}"), from: ia.get(mk).cloned(), to: ib.get(mk).cloned() });
                }
            }
        } else if want.extra.contains_key(k.as_str()) && cur.extra.get(k.as_str()) != want.extra.get(k.as_str()) {
            out.push(Change { key: format!("x:{k}"), from: None, to: None });
        }
    }
    let text = |v: Option<&String>| v.map(|s| Value::String(s.clone()));
    for k in cur.riot_ini.keys().chain(want.riot_ini.keys()).collect::<BTreeSet<_>>() {
        if cur.riot_ini.get(k) != want.riot_ini.get(k) {
            out.push(Change { key: format!("r:{k}"), from: text(cur.riot_ini.get(k)), to: text(want.riot_ini.get(k)) });
        }
    }
    for (k, v) in &want.game_ini {
        if cur.game_ini.get(k) != Some(v) {
            out.push(Change { key: format!("g:{k}"), from: text(cur.game_ini.get(k)), to: Some(Value::String(v.clone())) });
        }
    }
    out
}

/// `cur` with only the chosen changes of `want` made: applying the result changes just those
/// values. Keys are the ones [`changes`] gives; unknown keys are ignored.
pub fn pick(cur: &CategoryData, want: &CategoryData, keys: &HashSet<String>) -> CategoryData {
    let mut out = cur.clone();
    for key in keys {
        if let Some(name) = key.strip_prefix("s:") {
            out.settings.retain(|e| enum_of(e) != Some(name));
            out.settings.extend(want.settings.iter().filter(|e| enum_of(e) == Some(name)).cloned());
        } else if let Some((arr, mk)) = key.strip_prefix("m:").and_then(|r| r.split_once('|')) {
            if !EMPTY_WHEN_MISSING.contains(&arr) {
                continue;
            }
            let mut list: Vec<Value> = out.extra.get(arr).and_then(Value::as_array).cloned().unwrap_or_default();
            list.retain(|e| mapping_key(e) != mk);
            let from_want = want.extra.get(arr).and_then(Value::as_array).into_iter().flatten();
            list.extend(from_want.filter(|e| mapping_key(e) == mk).cloned());
            out.extra.insert(arr.to_owned(), Value::Array(list));
        } else if let Some(k) = key.strip_prefix("x:") {
            if let Some(v) = want.extra.get(k) {
                out.extra.insert(k.to_owned(), v.clone());
            }
        } else if let Some(k) = key.strip_prefix("r:") {
            match want.riot_ini.get(k) {
                Some(v) => out.riot_ini.insert(k.to_owned(), v.clone()),
                None => out.riot_ini.remove(k),
            };
        } else if let Some(k) = key.strip_prefix("g:") {
            if let Some(v) = want.game_ini.get(k) {
                out.game_ini.insert(k.to_owned(), v.clone());
            }
        }
    }
    out
}

/// How many values each category of `cfg` would change on the current account.
/// `None` = the category can't be applied here (no local files for this account).
pub fn diff(current: &BTreeMap<Category, CategoryData>, cfg: &Config) -> BTreeMap<Category, Option<usize>> {
    cfg.categories
        .iter()
        .map(|(cat, want)| (*cat, current.get(cat).map(|cur| changes(cur, want).len())))
        .collect()
}

/// Copy of `cfg` with only the chosen categories, without personal metadata. Used for export/share.
/// Muted words stay in only when asked for.
pub fn for_share(cfg: &Config, cats: &[Category], muted_words: bool) -> Config {
    let mut c = cfg.clone();
    c.source = None;
    c.origin = None;
    c.categories.retain(|k, _| cats.contains(k));
    if !muted_words {
        if let Some(i) = c.categories.get_mut(&Category::Interface) {
            i.settings.retain(|e| enum_of(e).map(short_name) != Some(MUTED_WORDS));
        }
    }
    c
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Every setting the editor tabs show (src/lib/catalog.data.ts) must be one this module
    /// keeps: a cloud key in some category, a graphics key in RiotUserSettings.ini, or an allowed
    /// GameUserSettings.ini key. Otherwise an edit would be dropped on save.
    #[test]
    fn editor_catalog_keys_survive_sanitize() {
        let src = include_str!("../../src/lib/catalog.data.ts");
        let start = src.find("SECTIONS_BY_TAB").unwrap();
        let open = start + src[start..].find("= {").unwrap() + 2;
        let end = open + src[open..].find("};").unwrap() + 1;
        let tabs: Value = serde_json::from_str(&src[open..end]).unwrap();
        let mut n = 0;
        for sections in tabs.as_object().unwrap().values() {
            for sec in sections.as_array().unwrap() {
                for st in sec["settings"].as_array().unwrap() {
                    let key = st["key"].as_str().unwrap();
                    let ok = match st["store"].as_str().unwrap() {
                        "cloud" => classify_cloud(short_name(key)).is_some(),
                        "riotIni" => is_local_graphics(key),
                        "gameIni" => {
                            let section = st["section"].as_str().unwrap();
                            let followers_ok = st.get("followers").and_then(Value::as_array).is_none_or(|f| {
                                f.iter().all(|k| game_key_allowed(Category::Display, section, k.as_str().unwrap()))
                            });
                            followers_ok
                                && (game_key_allowed(Category::Display, section, key)
                                    || game_key_allowed(Category::Graphics, section, key))
                        }
                        other => panic!("unknown store {other}"),
                    };
                    assert!(ok, "catalog key {key} would be dropped");
                    n += 1;
                }
            }
        }
        assert!(n > 100, "catalog parsed only {n} settings");
    }

    fn s(kind: &str, name: &str, value: Value) -> Value {
        json!({"settingEnum": format!("EAres{kind}SettingName::{name}"), "value": value})
    }

    fn account_a() -> Value {
        let xh = json!({"currentProfile":0,"profiles":[{"profileName":"dot","primary":{}}]}).to_string();
        json!({
            "floatSettings": [s("Float","MouseSensitivity",json!(0.43)), s("Float","OverallVolume",json!(0.5)), s("Float","CrosshairOutlineOpacity",json!(0.3))],
            "boolSettings": [s("Bool","HasAcceptedCodeOfConduct",json!(true)), s("Bool","ShowBlood",json!(false))],
            "intSettings": [],
            "stringSettings": [s("String","SavedCrosshairProfileData",json!(xh)), s("String","MutedWords",json!("a,b"))],
            "actionMappings": [{"name":"Jump","characterName":"None","bindIndex":0,"key":"MouseScrollDown"}],
            "axisMappings": [],
            "roamingSetttingsVersion": 15
        })
    }

    fn account_b() -> Value {
        let xh = json!({"currentProfile":0,"profiles":[{"profileName":"dot","primary":{"x":1}},{"profileName":"line","primary":{}}]}).to_string();
        json!({
            "floatSettings": [s("Float","MouseSensitivity",json!(0.8)), s("Float","MinimapZoom",json!(0.9))],
            "boolSettings": [s("Bool","HasAcceptedCodeOfConduct",json!(true)), s("Bool","CrosshairHasOutline",json!(true))],
            "stringSettings": [s("String","SavedCrosshairProfileData",json!(xh)), s("String","MutedWords",json!("zzz"))],
            "actionMappings": [{"name":"Reload","characterName":"None","bindIndex":0,"key":"T"}],
            "roamingSetttingsVersion": 15
        })
    }

    fn names(v: &Value, arr: &str) -> Vec<String> {
        v[arr].as_array().unwrap().iter().map(|e| short_name(enum_of(e).unwrap()).to_owned()).collect()
    }

    #[test]
    fn sanitize_keeps_extracted_and_drops_foreign() {
        let local = LocalFiles {
            riot_ini: Some(Ini::parse("[Settings]\r\nEAresIntSettingName::MaterialQuality=2\r\n")),
            game_ini: Some(Ini::parse(&format!(
                "[{GUS_MAIN}]\r\nResolutionSizeX=1920\r\nbUseVSync=False\r\n[{GUS_SCALABILITY}]\r\nsg.ShadowQuality=1\r\n"
            ))),
        };
        let clean = build_config("t".into(), &account_a(), &local, None);
        let mut cfg = clean.clone();
        sanitize(&mut cfg);
        assert_eq!(serde_json::to_value(&cfg).unwrap(), serde_json::to_value(&clean).unwrap());

        let mouse = cfg.categories.get_mut(&Category::Mouse).unwrap();
        mouse.settings.push(s("String", "MutedWords", json!("x")));
        mouse.settings.push(s("Float", "OverallVolume", json!(0.5)));
        mouse.settings.push(s("Float", "MouseSensitivityADS", json!("fast")));
        let g = cfg.categories.get_mut(&Category::Graphics).unwrap();
        g.game_ini.insert(gkey(GUS_MAIN, "LastUserConfirmedResolutionSizeX"), "1".into());
        g.game_ini.insert(gkey(GUS_SCALABILITY, "sg.ShadowQuality"), "1\r\n[Evil]".into());
        g.riot_ini.insert("EAresIntSettingName::MutedWords".into(), "1".into());
        sanitize(&mut cfg);
        let mouse = &cfg.categories[&Category::Mouse];
        assert_eq!(mouse.settings.len(), clean.categories[&Category::Mouse].settings.len());
        let g = &cfg.categories[&Category::Graphics];
        assert!(!g.game_ini.contains_key(&gkey(GUS_MAIN, "LastUserConfirmedResolutionSizeX")));
        assert!(!g.game_ini.contains_key(&gkey(GUS_SCALABILITY, "sg.ShadowQuality")));
        assert!(!g.riot_ini.contains_key("EAresIntSettingName::MutedWords"));
    }

    /// VCM_REAL_CONFIGS=<%APPDATA%/ValorantCM/configs>: saved configs survive sanitize unchanged.
    #[test]
    fn real_configs_pass_sanitize() {
        let Ok(dir) = std::env::var("VCM_REAL_CONFIGS") else { return };
        for e in std::fs::read_dir(dir).unwrap().flatten() {
            let cfg: Config = serde_json::from_slice(&std::fs::read(e.path()).unwrap()).unwrap();
            let mut clean = cfg.clone();
            sanitize(&mut clean);
            assert_eq!(serde_json::to_value(&clean).unwrap(), serde_json::to_value(&cfg).unwrap(), "{:?}", e.path());
        }
    }

    /// VCM_REAL_ACCOUNT=<folder with cloud.json ({"data": the cloud blob}), RiotUserSettings.ini and
    /// GameUserSettings.ini of one account>: a config made from that account, applied with every category
    /// to an empty account, carries every value except the listed ones (personal, per-PC or engine-only).
    #[test]
    fn real_account_round_trip() {
        let Ok(dir) = std::env::var("VCM_REAL_ACCOUNT") else { return };
        let dir = std::path::Path::new(&dir);
        let read = |f: &str| std::fs::read_to_string(dir.join(f)).unwrap();
        let envelope: Value = serde_json::from_str(&read("cloud.json")).unwrap();
        let prefs = crate::blob::decode_prefs(envelope["data"].as_str().unwrap()).unwrap();
        let (riot_text, game_text) = (read("RiotUserSettings.ini"), read("GameUserSettings.ini"));
        let local = LocalFiles { riot_ini: Some(Ini::parse(&riot_text)), game_ini: Some(Ini::parse(&game_text)) };
        let cfg = build_config("real".into(), &prefs, &local, None);
        let mut left: Vec<String> = vec![];
        let mut total = 0;

        let opts = ApplyOptions { muted_words: true, ..Default::default() };
        let out = apply_cloud(&json!({}), &cfg, &Category::ALL, &opts).unwrap();
        for (arr, _) in SETTING_ARRAYS {
            for e in prefs.get(arr).and_then(Value::as_array).into_iter().flatten() {
                total += 1;
                if !out.get(arr).and_then(Value::as_array).is_some_and(|l| l.contains(e)) {
                    left.push(format!("cloud {}", short_name(enum_of(e).unwrap_or("?"))));
                }
            }
        }
        for key in BIND_KEYS {
            if prefs.get(key).is_some() && prefs.get(key) != out.get(key) {
                left.push(format!("cloud {key}"));
            }
        }

        let raw = |text: &str| -> Vec<(String, String, String)> {
            let mut section = String::new();
            let mut v = vec![];
            for l in text.lines() {
                let l = l.trim_start_matches('\u{feff}').trim();
                if l.starts_with('[') && l.ends_with(']') {
                    section = l[1..l.len() - 1].to_owned();
                } else if let Some((k, val)) = l.split_once('=') {
                    v.push((section.clone(), k.to_owned(), val.to_owned()));
                }
            }
            v
        };
        let mut files = LocalFiles { riot_ini: Some(Ini::parse("")), game_ini: Some(Ini::parse("")) };
        apply_local(&mut files, &cfg, &Category::ALL, &cloud_short_names(&out));
        let cloud_names = cloud_short_names(&prefs);
        for (section, k, v) in raw(&riot_text) {
            if section == RIOT_SECTION && cloud_names.contains(short_name(&k)) {
                continue; // a copy of a cloud value, checked above
            }
            total += 1;
            if files.riot_ini.as_ref().unwrap().get(&section, &k).as_deref() != Some(v.as_str()) {
                left.push(format!("RiotUserSettings.ini {}", short_name(&k)));
            }
        }
        for (section, k, v) in raw(&game_text) {
            total += 1;
            if files.game_ini.as_ref().unwrap().get(&section, &k).as_deref() != Some(v.as_str()) {
                left.push(format!("GameUserSettings.ini {k}"));
            }
        }
        eprintln!("{total} values, not carried {}:\n  {}", left.len(), left.join("\n  "));

        // GameUserSettings.ini keys that are no menu settings: this PC's monitor and window, engine
        // values without a row, benchmark results, and the Mature line the game writes on its own
        // from Show Mature Content (a cloud setting).
        const NOT_SETTINGS: &[&str] = &[
            "DefaultMonitorDeviceID", "DefaultMonitorIndex", "LastConfirmedDefaultMonitorDeviceID",
            "LastConfirmedDefaultMonitorIndex", "WindowPosX", "WindowPosY", "bUseDynamicResolution",
            "AudioQualityLevel", "LastConfirmedAudioQualityLevel", "DesiredScreenWidth", "DesiredScreenHeight",
            "LastUserConfirmedDesiredScreenWidth", "LastUserConfirmedDesiredScreenHeight",
            "LastRecommendedScreenWidth", "LastRecommendedScreenHeight", "LastCPUBenchmarkResult",
            "LastGPUBenchmarkResult", "LastGPUBenchmarkMultiplier", "bUseDesiredScreenHeight", "Mature",
        ];
        let unexpected: Vec<&String> = left
            .iter()
            .filter(|l| match l.split_once(' ') {
                Some(("GameUserSettings.ini", k)) => !NOT_SETTINGS.contains(&k),
                Some((_, k)) => !is_private(k),
                None => true,
            })
            .collect();
        assert!(unexpected.is_empty(), "values a config would lose: {unexpected:?}");
    }

    #[test]
    fn share_leaves_muted_words_out_unless_asked() {
        let cfg = build_config("a".into(), &account_a(), &LocalFiles::default(), Some("me#1".into()));
        let has = |c: &Config| c.categories[&Category::Interface].settings.iter().any(|e| enum_of(e).map(short_name) == Some(MUTED_WORDS));
        assert!(has(&cfg));
        let shared = for_share(&cfg, &[Category::Interface], false);
        assert!(!has(&shared) && shared.source.is_none());
        assert!(has(&for_share(&cfg, &[Category::Interface], true)));
    }

    #[test]
    fn classification() {
        assert_eq!(classify_cloud("CrosshairColor"), Some(Category::Crosshair));
        assert_eq!(classify_cloud("MicSensitivityThreshold"), Some(Category::Audio));
        assert_eq!(classify_cloud("MouseSensitivity"), Some(Category::Mouse));
        assert_eq!(classify_cloud("MuteMusicOnAppWindowDeactivate"), Some(Category::Audio));
        assert_eq!(classify_cloud("MinimapSize"), Some(Category::Interface));
        assert_eq!(classify_cloud("HasSeenBTEModal"), None);
        assert_eq!(classify_cloud("MutedWords"), Some(Category::Interface));
        assert!(is_local_graphics("MaterialQuality"));
        assert!(is_local_graphics("MaxFramerateAlways"));
        assert!(is_local_graphics("MultithreadedRenderingEnabled"));
        assert!(is_local_graphics("NetworkSmoothing"));
        assert!(!is_local_graphics("VoiceDeviceRenderHandle"));
    }

    fn muted(v: &Value) -> Option<Value> {
        let l = v["stringSettings"].as_array()?;
        l.iter().find(|e| enum_of(e) == Some("EAresStringSettingName::MutedWords")).map(|e| e["value"].clone())
    }

    #[test]
    fn full_apply_makes_categories_equal_and_keeps_private() {
        let a = account_a();
        let b = account_b();
        let cfg = build_config("a".into(), &a, &LocalFiles::default(), None);
        let out = apply_cloud(&b, &cfg, &Category::ALL, &ApplyOptions::default()).unwrap();

        let ea = extract(&a, &LocalFiles::default());
        let eo = extract(&out, &LocalFiles::default());
        let muted_change = "s:EAresStringSettingName::MutedWords";
        for c in Category::CLOUD {
            let left: Vec<_> = changes(&ea[&c], &eo[&c]).into_iter().filter(|x| x.key != muted_change).collect();
            assert_eq!(left, vec![], "{c:?}");
        }
        // B keeps its muted words unless the apply asks for them; A's personal values don't leak.
        assert_eq!(muted(&out), Some(json!("zzz")));
        // B's MinimapZoom and outline were non-default and are reset (absent in A).
        assert!(!names(&out, "floatSettings").contains(&"MinimapZoom".to_owned()));
        assert!(!names(&out, "boolSettings").contains(&"CrosshairHasOutline".to_owned()));
        assert_eq!(out["roamingSetttingsVersion"], 15);
        let d = diff(&eo, &cfg);
        assert!(d.iter().all(|(c, n)| *n == Some(if *c == Category::Interface { 1 } else { 0 })), "{d:?}");

        // asked for: the config's muted words, and the account matches the config fully
        let with = ApplyOptions { muted_words: true, ..Default::default() };
        let out = apply_cloud(&b, &cfg, &Category::ALL, &with).unwrap();
        assert_eq!(muted(&out), Some(json!("a,b")));
        let d = diff(&extract(&out, &LocalFiles::default()), &cfg);
        assert!(d.values().all(|n| *n == Some(0)), "{d:?}");
        // a config without muted words clears the account's list only when asked
        let empty = build_config("b".into(), &json!({"stringSettings": []}), &LocalFiles::default(), None);
        assert_eq!(muted(&apply_cloud(&b, &empty, &[Category::Interface], &ApplyOptions::default()).unwrap()), Some(json!("zzz")));
        assert_eq!(muted(&apply_cloud(&b, &empty, &[Category::Interface], &with).unwrap()), None);
        // other categories never touch them
        assert_eq!(muted(&apply_cloud(&b, &cfg, &[Category::Mouse], &with).unwrap()), Some(json!("zzz")));
        // an emptied list is no change from none
        let emptied = CategoryData { settings: vec![s("String", "MutedWords", json!("[]"))], ..Default::default() };
        assert_eq!(changes(&emptied, &CategoryData::default()), vec![]);
        assert_eq!(changes(&CategoryData::default(), &emptied), vec![]);
        let one = CategoryData { settings: vec![s("String", "MutedWords", json!("[\"x\"]"))], ..Default::default() };
        assert_eq!(changes(&emptied, &one).len(), 1);
    }

    #[test]
    fn partial_apply_touches_only_selected() {
        let a = account_a();
        let b = account_b();
        let cfg = build_config("a".into(), &a, &LocalFiles::default(), None);
        let out = apply_cloud(&b, &cfg, &[Category::Mouse], &ApplyOptions::default()).unwrap();
        let f = out["floatSettings"].as_array().unwrap();
        assert!(f.iter().any(|e| enum_of(e).unwrap().ends_with("MouseSensitivity") && e["value"] == 0.43));
        assert!(names(&out, "floatSettings").contains(&"MinimapZoom".to_owned()));
        assert_eq!(out["actionMappings"], b["actionMappings"]);
        assert_eq!(out["stringSettings"], b["stringSettings"]);
    }

    #[test]
    fn picked_changes_apply_alone() {
        let a = extract(&account_a(), &LocalFiles::default());
        let b = extract(&account_b(), &LocalFiles::default());
        for c in [Category::Mouse, Category::Binds, Category::Interface, Category::Audio] {
            let all = changes(&b[&c], &a[&c]);
            let keys = |l: &[Change]| l.iter().map(|x| x.key.clone()).collect::<HashSet<_>>();
            assert_eq!(changes(&pick(&b[&c], &a[&c], &keys(&all)), &a[&c]), vec![], "{c:?} all");
            assert_eq!(pick(&b[&c], &a[&c], &HashSet::new()), b[&c], "{c:?} none");
            for one in &all {
                let got = pick(&b[&c], &a[&c], &HashSet::from([one.key.clone()]));
                assert_eq!(changes(&b[&c], &got), vec![one.clone()], "{c:?} {}", one.key);
            }
        }
        // binds: Reload T goes, Jump on scroll comes; each is its own change
        let binds = changes(&b[&Category::Binds], &a[&Category::Binds]);
        assert_eq!(binds.len(), 2, "{binds:?}");
        let jump = binds.iter().find(|x| x.key.contains("Jump")).unwrap();
        let got = pick(&b[&Category::Binds], &a[&Category::Binds], &HashSet::from([jump.key.clone()]));
        let names: Vec<&str> = got.extra["actionMappings"].as_array().unwrap().iter().map(|m| m["name"].as_str().unwrap()).collect();
        assert_eq!(names, ["Reload", "Jump"]);

        // axes: both directions of one axis are separate changes
        let axis = |key: &str, scale: f64| json!({"bindIndex": 0, "characterName": "None", "key": key, "name": "MoveUp", "scale": scale});
        let cur = CategoryData::default();
        let mut want = CategoryData::default();
        want.extra.insert("axisMappings".to_owned(), json!([axis("Three", 1.0), axis("Four", -1.0)]));
        let both = changes(&cur, &want);
        assert_eq!(both.len(), 2, "{both:?}");
        let down = both.iter().find(|x| x.key.ends_with("|-")).unwrap();
        let got = pick(&cur, &want, &HashSet::from([down.key.clone()]));
        assert_eq!(got.extra["axisMappings"], json!([axis("Four", -1.0)]));

        // ini values: one key changed, one removed, one left alone
        let cur = CategoryData {
            riot_ini: [("A".to_owned(), "0".to_owned()), ("B".to_owned(), "1".to_owned())].into(),
            game_ini: [("[S]X".to_owned(), "1".to_owned()), ("[S]Y".to_owned(), "1".to_owned())].into(),
            ..Default::default()
        };
        let want = CategoryData {
            riot_ini: [("B".to_owned(), "2".to_owned())].into(),
            game_ini: [("[S]X".to_owned(), "2".to_owned()), ("[S]Y".to_owned(), "3".to_owned())].into(),
            ..Default::default()
        };
        assert_eq!(changes(&cur, &want).len(), 4);
        let got = pick(&cur, &want, &HashSet::from(["r:A".to_owned(), "g:[S]Y".to_owned()]));
        assert_eq!(got.riot_ini, [("B".to_owned(), "1".to_owned())].into());
        assert_eq!(got.game_ini, [("[S]X".to_owned(), "1".to_owned()), ("[S]Y".to_owned(), "3".to_owned())].into());
    }

    #[test]
    fn crosshair_append_renames_duplicates_and_keeps_current() {
        let a = account_a();
        let b = account_b();
        let cfg = build_config("a".into(), &a, &LocalFiles::default(), None);
        let out = apply_cloud(&b, &cfg, &[Category::Crosshair], &ApplyOptions { crosshair_append: true, ..Default::default() }).unwrap();
        let (_, data) = crosshair_data(out["stringSettings"].as_array().unwrap()).unwrap();
        let names: Vec<&str> = data["profiles"].as_array().unwrap().iter().map(|p| p["profileName"].as_str().unwrap()).collect();
        assert_eq!(names, ["dot", "line", "dot (2)"]);
        assert_eq!(data["currentProfile"], 0);
        assert!(names_contains_outline(&out));
    }

    #[test]
    fn crosshair_append_only_chosen_profiles() {
        let xh = json!({"currentProfile":0,"profiles":[{"profileName":"a","primary":{}},{"profileName":"b","primary":{}},{"profileName":"c","primary":{}}]}).to_string();
        let src = json!({"stringSettings": [s("String","SavedCrosshairProfileData",json!(xh))]});
        let cfg = build_config("src".into(), &src, &LocalFiles::default(), None);
        let opts = ApplyOptions { crosshair_append: true, crosshair_profiles: Some(vec![0, 2]), ..Default::default() };
        let out = apply_cloud(&account_b(), &cfg, &[Category::Crosshair], &opts).unwrap();
        let (_, data) = crosshair_data(out["stringSettings"].as_array().unwrap()).unwrap();
        let names: Vec<&str> = data["profiles"].as_array().unwrap().iter().map(|p| p["profileName"].as_str().unwrap()).collect();
        assert_eq!(names, ["dot", "line", "a", "c"]);
        assert_eq!(data["currentProfile"], 0);
    }

    #[test]
    fn crosshair_append_takes_the_shown_crosshair_from_flat_keys() {
        let xh = json!({"currentProfile":0,"profiles":[{"profileName":"old","primary":{"color":{"b":0,"g":0,"r":255,"a":255},"innerLines":{"lineOffset":0}}}]}).to_string();
        let src = json!({
            "floatSettings": [s("Float","CrosshairInnerLinesLineOffset",json!(2))],
            "boolSettings": [s("Bool","CrosshairHasOutline",json!(false))],
            "stringSettings": [
                s("String","SavedCrosshairProfileData",json!(xh)),
                s("String","CrosshairColor",json!("(R=0,G=255,B=0,A=255)")),
                s("String","CrosshairProfileName",json!("shown"))
            ],
            "roamingSetttingsVersion": 15
        });
        let cfg = build_config("src".into(), &src, &LocalFiles::default(), None);
        let out = apply_cloud(&account_b(), &cfg, &[Category::Crosshair], &ApplyOptions { crosshair_append: true, ..Default::default() }).unwrap();
        let (_, data) = crosshair_data(out["stringSettings"].as_array().unwrap()).unwrap();
        let added = &data["profiles"][2];
        assert_eq!(added["profileName"], "shown");
        assert_eq!(added["primary"]["innerLines"]["lineOffset"], 2);
        assert_eq!(added["primary"]["color"], json!({"b":0,"g":255,"r":0,"a":255}));
        assert_eq!(added["primary"]["bHasOutline"], false);
        assert_eq!(data["currentProfile"], 0);
        assert!(flat_keys().len() > 50);
    }

    /// Real data check: `VCM_REAL_PREFS=<cloud.json> cargo test real_`.
    #[test]
    fn real_prefs_self_apply_is_noop() {
        let Ok(path) = std::env::var("VCM_REAL_PREFS") else { return };
        let prefs: Value = serde_json::from_str(&std::fs::read_to_string(path).unwrap()).unwrap();
        let cfg = build_config("me".into(), &prefs, &LocalFiles::default(), None);
        let out = apply_cloud(&prefs, &cfg, &Category::ALL, &ApplyOptions::default()).unwrap();
        assert_eq!(out, prefs);
        let code = crate::store::to_code(&cfg).unwrap();
        assert_eq!(crate::store::from_code(&code).unwrap().categories, cfg.categories);
        eprintln!("share code length: {}", code.len());
        for (c, d) in &cfg.categories {
            eprintln!("{c:?}: {} settings, extra {:?}", d.settings.len(), d.extra.keys().collect::<Vec<_>>());
        }
    }

    /// Real data: `VCM_REAL_PREFS=<cloud.json> VCM_REAL_DIR=<account config dir> cargo test real_mirror`.
    #[test]
    fn real_mirror_matches_cloud() {
        let (Ok(p), Ok(dir)) = (std::env::var("VCM_REAL_PREFS"), std::env::var("VCM_REAL_DIR")) else { return };
        let cloud: Value = serde_json::from_str(&std::fs::read_to_string(p).unwrap()).unwrap();
        let dir = std::path::Path::new(&dir);
        let riot = Ini::parse(&std::fs::read_to_string(dir.join("Windows/RiotUserSettings.ini")).unwrap());
        let kb: Value = serde_json::from_str(&std::fs::read_to_string(dir.join("WindowsClient/BackupKeybinds.json")).unwrap()).unwrap();
        let mirror = prefs_from_mirror(&riot, Some(&kb));
        let a = extract(&cloud, &LocalFiles::default());
        let b = extract(&mirror, &LocalFiles::default());
        for c in Category::CLOUD {
            let n = changes(&a[&c], &b[&c]).len();
            eprintln!("{c:?}: {n} differences");
            assert_eq!(n, 0, "{c:?}");
        }
    }

    /// Real data: `VCM_REAL_PREFS=<cloud.json> VCM_REAL_CONFIG=<config.json> cargo test real_pick -- --nocapture`.
    /// Applying every other change of each category changes exactly those values.
    #[test]
    fn real_pick_applies_only_the_chosen() {
        let (Ok(p), Ok(c)) = (std::env::var("VCM_REAL_PREFS"), std::env::var("VCM_REAL_CONFIG")) else { return };
        let prefs: Value = serde_json::from_str(&std::fs::read_to_string(p).unwrap()).unwrap();
        let cfg: Config = serde_json::from_str(&std::fs::read_to_string(c).unwrap()).unwrap();
        let cur = extract(&prefs, &LocalFiles::default());
        for c in Category::CLOUD {
            let (Some(want), Some(have)) = (cfg.categories.get(&c), cur.get(&c)) else { continue };
            let all = changes(have, want);
            for ch in &all {
                eprintln!("{c:?} {} : {:?} -> {:?}", ch.key, ch.from, ch.to);
            }
            let chosen: HashSet<String> = all.iter().step_by(2).map(|x| x.key.clone()).collect();
            let mut picked = cfg.clone();
            picked.categories.insert(c, pick(have, want, &chosen));
            let out = apply_cloud(&prefs, &picked, &[c], &ApplyOptions::default()).unwrap();
            let after = extract(&out, &LocalFiles::default());
            let done: HashSet<String> = changes(have, &after[&c]).into_iter().map(|x| x.key).collect();
            assert_eq!(done, chosen, "{c:?}");
        }
    }

    fn names_contains_outline(v: &Value) -> bool {
        names(v, "boolSettings").contains(&"CrosshairHasOutline".to_owned())
    }

    #[test]
    fn local_graphics_and_display() {
        let riot_a = "[Settings]\r\nEAresIntSettingName::MaterialQuality=0\r\nEAresFloatSettingName::MouseSensitivity=0.43\r\nEAresStringSettingName::VoiceDeviceRenderHandle=\"{x}\"\r\n";
        let riot_b = "[Settings]\r\nEAresIntSettingName::TextureQuality=0\r\nEAresStringSettingName::VoiceDeviceRenderHandle=\"{y}\"\r\n";
        let game_a = "[/Script/ShooterGame.ShooterGameUserSettings]\r\nResolutionSizeX=1920\r\nbUseVSync=False\r\nDefaultMonitorIndex=0\r\n\r\n[ScalabilityGroups]\r\nsg.ShadowQuality=0\r\n";
        let game_b = "[/Script/ShooterGame.ShooterGameUserSettings]\r\nResolutionSizeX=2560\r\nbUseVSync=True\r\nDefaultMonitorIndex=1\r\n\r\n[ScalabilityGroups]\r\nsg.ShadowQuality=3\r\n";
        let a_local = LocalFiles { riot_ini: Some(Ini::parse(riot_a)), game_ini: Some(Ini::parse(game_a)) };
        let mut b_local = LocalFiles { riot_ini: Some(Ini::parse(riot_b)), game_ini: Some(Ini::parse(game_b)) };
        let prefs = json!({"floatSettings":[s("Float","MouseSensitivity",json!(0.43))]});
        let cfg = build_config("a".into(), &prefs, &a_local, None);
        assert_eq!(cfg.categories[&Category::Graphics].riot_ini.len(), 1);

        let (r, g) = apply_local(&mut b_local, &cfg, &[Category::Graphics], &cloud_short_names(&prefs));
        assert!(r && g);
        let riot = b_local.riot_ini.as_ref().unwrap().render();
        assert_eq!(riot, "[Settings]\r\nEAresStringSettingName::VoiceDeviceRenderHandle=\"{y}\"\r\nEAresIntSettingName::MaterialQuality=0\r\n");
        let game = b_local.game_ini.as_ref().unwrap();
        assert_eq!(game.get(GUS_MAIN, "bUseVSync").as_deref(), Some("False"));
        assert_eq!(game.get(GUS_SCALABILITY, "sg.ShadowQuality").as_deref(), Some("0"));
        assert_eq!(game.get(GUS_MAIN, "ResolutionSizeX").as_deref(), Some("2560"));
        assert_eq!(game.get(GUS_MAIN, "DefaultMonitorIndex").as_deref(), Some("1"));

        apply_local(&mut b_local, &cfg, &[Category::Display], &HashSet::new());
        assert_eq!(b_local.game_ini.as_ref().unwrap().get(GUS_MAIN, "ResolutionSizeX").as_deref(), Some("1920"));
    }
}
