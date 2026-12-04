//! User-facing messages travel to the UI as codes it translates:
//! `{"code":"gameRunning","params":{...}}`. Anything else is shown as plain text.

use serde_json::{json, Value};

pub fn code(c: &str) -> String {
    json!({ "code": c }).to_string()
}

pub fn with(c: &str, params: Value) -> String {
    json!({ "code": c, "params": params }).to_string()
}

/// The first coded message in an error chain, else the whole chain as text.
pub fn from_anyhow(e: &anyhow::Error) -> String {
    e.chain()
        .map(|c| c.to_string())
        .find(|s| s.starts_with("{\"code\""))
        .unwrap_or_else(|| format!("{e:#}"))
}
