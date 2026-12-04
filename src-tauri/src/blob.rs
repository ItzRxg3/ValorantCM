//! Encoding of Riot's preference blobs and of ValorantCM share codes.
//! Riot stores `Ares.PlayerSettings` as base64(raw DEFLATE(JSON)).

use anyhow::{Context, Result};
use base64::{
    engine::general_purpose::{STANDARD, URL_SAFE_NO_PAD},
    Engine as _,
};
use flate2::{read::DeflateDecoder, write::DeflateEncoder, Compression};
use serde_json::Value;
use std::io::{Read, Write};

pub fn deflate(bytes: &[u8]) -> Result<Vec<u8>> {
    let mut enc = DeflateEncoder::new(Vec::new(), Compression::best());
    enc.write_all(bytes)?;
    Ok(enc.finish()?)
}

pub fn inflate(bytes: &[u8]) -> Result<Vec<u8>> {
    let mut out = Vec::new();
    DeflateDecoder::new(bytes).read_to_end(&mut out)?;
    Ok(out)
}

pub fn decode_prefs(b64: &str) -> Result<Value> {
    let raw = STANDARD.decode(b64.trim()).context("blob is not base64")?;
    let json = inflate(&raw).context("blob is not deflate data")?;
    serde_json::from_slice(&json).context("blob is not JSON")
}

pub fn encode_prefs(value: &Value) -> Result<String> {
    Ok(STANDARD.encode(deflate(&serde_json::to_vec(value)?)?))
}

pub fn encode_code(json: &[u8]) -> Result<String> {
    Ok(URL_SAFE_NO_PAD.encode(deflate(json)?))
}

pub fn decode_code(text: &str) -> Result<Vec<u8>> {
    let raw = URL_SAFE_NO_PAD.decode(text)?;
    inflate(&raw)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn prefs_roundtrip_keeps_float_precision() {
        let v = json!({"floatSettings":[{"settingEnum":"EAresFloatSettingName::MouseSensitivity","value":0.4300000071525574}]});
        let back = decode_prefs(&encode_prefs(&v).unwrap()).unwrap();
        assert_eq!(v, back);
    }

    #[test]
    fn code_roundtrip() {
        let data = b"{\"a\":1}";
        assert_eq!(decode_code(&encode_code(data).unwrap()).unwrap(), data);
    }
}
