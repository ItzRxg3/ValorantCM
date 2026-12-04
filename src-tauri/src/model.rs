use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::BTreeMap;

pub const FORMAT: &str = "valorantcm";
pub const FORMAT_VERSION: u32 = 1;

#[derive(Serialize, Deserialize, Clone, Copy, PartialEq, Eq, Hash, PartialOrd, Ord, Debug)]
#[serde(rename_all = "lowercase")]
pub enum Category {
    Crosshair,
    Mouse,
    Binds,
    Audio,
    Interface,
    Graphics,
    Display,
}

impl Category {
    #[allow(dead_code)]
    pub const ALL: [Category; 7] = [
        Category::Crosshair,
        Category::Mouse,
        Category::Binds,
        Category::Audio,
        Category::Interface,
        Category::Graphics,
        Category::Display,
    ];
    pub const CLOUD: [Category; 5] =
        [Category::Crosshair, Category::Mouse, Category::Binds, Category::Audio, Category::Interface];

    pub fn is_cloud(self) -> bool {
        Self::CLOUD.contains(&self)
    }
}

/// Everything a config holds for one category. Cloud categories use `settings`/`extra`,
/// local ones use the ini maps. An empty category is meaningful: "all values at defaults".
#[derive(Serialize, Deserialize, Clone, Default, Debug, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct CategoryData {
    /// Cloud entries `{settingEnum, value}` exactly as Riot stores them.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub settings: Vec<Value>,
    /// Cloud top-level arrays (keybinds): actionMappings, axisMappings, ...
    #[serde(default, skip_serializing_if = "Map::is_empty")]
    pub extra: Map<String, Value>,
    /// RiotUserSettings.ini `[Settings]`: full key -> raw value.
    #[serde(default, skip_serializing_if = "BTreeMap::is_empty")]
    pub riot_ini: BTreeMap<String, String>,
    /// GameUserSettings.ini: "[Section]Key" -> raw value.
    #[serde(default, skip_serializing_if = "BTreeMap::is_empty")]
    pub game_ini: BTreeMap<String, String>,
}

#[derive(Serialize, Deserialize, Clone, Debug)]
#[serde(rename_all = "camelCase")]
pub struct Config {
    pub format: String,
    pub version: u32,
    pub id: String,
    pub name: String,
    #[serde(default)]
    pub note: String,
    pub created_at: i64,
    /// Riot ID the snapshot was taken from. Kept locally, stripped when sharing.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub source: Option<String>,
    /// `Some("local")`: read from this PC's copy of the account's settings, not from Riot's server.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub origin: Option<String>,
    /// Riot's `roamingSetttingsVersion` at snapshot time.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub settings_version: Option<u64>,
    pub categories: BTreeMap<Category, CategoryData>,
}

impl Config {
    pub fn new(name: String) -> Self {
        Config {
            format: FORMAT.into(),
            version: FORMAT_VERSION,
            id: new_id(),
            name,
            note: String::new(),
            created_at: chrono::Utc::now().timestamp_millis(),
            source: None,
            origin: None,
            settings_version: None,
            categories: BTreeMap::new(),
        }
    }
}

pub fn new_id() -> String {
    uuid::Uuid::new_v4().simple().to_string()
}
