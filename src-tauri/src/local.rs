//! VALORANT's per-account config files on this PC and the running-game check.

use crate::ini::Ini;
use crate::settings::LocalFiles;
use anyhow::{Context, Result};
use std::path::{Path, PathBuf};

const GAME_PROCESSES: [&str; 2] = ["VALORANT-Win64-Shipping.exe", "VALORANT.exe"];

pub fn valorant_running() -> bool {
    any_process_named(&GAME_PROCESSES)
}

/// Whether a process with one of these exe names runs, from a snapshot of the process list: it holds
/// names only, so no process is ever opened. The game and Riot Vanguard must never see a handle from this app.
#[cfg(windows)]
fn any_process_named(names: &[&str]) -> bool {
    use windows_sys::Win32::Foundation::{CloseHandle, INVALID_HANDLE_VALUE};
    use windows_sys::Win32::System::Diagnostics::ToolHelp::{
        CreateToolhelp32Snapshot, Process32FirstW, Process32NextW, PROCESSENTRY32W, TH32CS_SNAPPROCESS,
    };
    // SAFETY: plain Win32 calls on a snapshot handle we own and close; the entry is sized as the API asks.
    unsafe {
        let snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if snap == INVALID_HANDLE_VALUE || snap.is_null() {
            return false;
        }
        let mut entry: PROCESSENTRY32W = std::mem::zeroed();
        entry.dwSize = std::mem::size_of::<PROCESSENTRY32W>() as u32;
        let mut found = false;
        let mut more = Process32FirstW(snap, &mut entry) != 0;
        while more {
            let len = entry.szExeFile.iter().position(|&c| c == 0).unwrap_or(entry.szExeFile.len());
            let name = String::from_utf16_lossy(&entry.szExeFile[..len]);
            if names.iter().any(|n| name.eq_ignore_ascii_case(n)) {
                found = true;
                break;
            }
            more = Process32NextW(snap, &mut entry) != 0;
        }
        CloseHandle(snap);
        found
    }
}

#[cfg(not(windows))]
fn any_process_named(_names: &[&str]) -> bool {
    false
}

fn config_root() -> Option<PathBuf> {
    Some(dirs::data_local_dir()?.join("VALORANT").join("Saved").join("Config"))
}

/// `<puuid>-<region>` folder of the account; the most recently used one if there are several.
pub fn account_dir(puuid: &str) -> Option<PathBuf> {
    let puuid = puuid.to_ascii_lowercase();
    account_dirs().into_iter().find(|d| d.puuid == puuid).map(|d| d.path)
}

#[derive(Clone)]
pub struct LocalPaths {
    pub riot_ini: PathBuf,
    pub game_ini: PathBuf,
}

pub fn paths(puuid: &str) -> Option<LocalPaths> {
    let dir = account_dir(puuid)?;
    Some(LocalPaths {
        riot_ini: dir.join("Windows").join("RiotUserSettings.ini"),
        game_ini: dir.join("WindowsClient").join("GameUserSettings.ini"),
    })
}

pub fn read_text(path: &Path) -> Option<String> {
    std::fs::read_to_string(path).ok()
}

pub fn read_files(paths: Option<&LocalPaths>) -> LocalFiles {
    let Some(p) = paths else { return LocalFiles::default() };
    LocalFiles {
        riot_ini: read_text(&p.riot_ini).map(|t| Ini::parse(&t)),
        game_ini: read_text(&p.game_ini).map(|t| Ini::parse(&t)),
    }
}

/// Writes via a temp file + rename. A read-only file (stretched-resolution setups) stays read-only.
pub fn write_text(path: &Path, text: &str) -> Result<()> {
    let meta = std::fs::metadata(path).ok();
    let was_readonly = meta.as_ref().is_some_and(|m| m.permissions().readonly());
    if was_readonly {
        let mut perm = meta.unwrap().permissions();
        #[allow(clippy::permissions_set_readonly_false)]
        perm.set_readonly(false);
        std::fs::set_permissions(path, perm)?;
    }
    let tmp = path.with_extension("ini.vcm-tmp");
    std::fs::write(&tmp, text).with_context(|| format!("write {}", tmp.display()))?;
    std::fs::rename(&tmp, path).with_context(|| format!("write {}", path.display()))?;
    if was_readonly {
        let mut perm = std::fs::metadata(path)?.permissions();
        perm.set_readonly(true);
        std::fs::set_permissions(path, perm)?;
    }
    Ok(())
}

pub struct AccountDir {
    pub puuid: String,
    pub region: String,
    pub path: PathBuf,
}

/// Deletes every `<puuid>-<region>` folder of the account under VALORANT/Saved/Config and nothing
/// else: real folders only (no links), named exactly like that. Returns how many were removed.
pub fn remove_account_dirs(puuid: &str) -> Result<usize> {
    remove_account_dirs_in(&config_root().context("no VALORANT config folder")?, puuid)
}

fn remove_account_dirs_in(root: &Path, puuid: &str) -> Result<usize> {
    let puuid = puuid.to_ascii_lowercase();
    anyhow::ensure!(is_puuid(&puuid), "not an account id");
    let mut n = 0;
    for e in std::fs::read_dir(root)?.flatten() {
        let name = e.file_name().to_string_lossy().to_ascii_lowercase();
        let ours = name.len() > 37 && name.starts_with(&puuid) && name.as_bytes()[36] == b'-';
        if ours && e.file_type().is_ok_and(|t| t.is_dir()) {
            std::fs::remove_dir_all(e.path()).with_context(|| format!("couldn't delete {}", e.path().display()))?;
            n += 1;
        }
    }
    Ok(n)
}

fn is_puuid(s: &str) -> bool {
    s.len() == 36
        && s.char_indices().all(|(i, c)| if [8, 13, 18, 23].contains(&i) { c == '-' } else { c.is_ascii_hexdigit() })
}

/// Every `<puuid>-<region>` folder: accounts that have played on this PC.
pub fn account_dirs() -> Vec<AccountDir> {
    let Some(root) = config_root() else { return vec![] };
    let Ok(rd) = std::fs::read_dir(root) else { return vec![] };
    let mut out: Vec<AccountDir> = rd
        .filter_map(|e| e.ok())
        .filter(|e| e.path().is_dir())
        .filter_map(|e| {
            let name = e.file_name().to_string_lossy().to_string();
            let (puuid, region) = (name.get(..36)?, name.get(37..)?);
            (is_puuid(puuid) && name.as_bytes().get(36) == Some(&b'-') && !region.is_empty())
                .then(|| AccountDir { puuid: puuid.to_ascii_lowercase(), region: region.to_owned(), path: e.path() })
        })
        .collect();
    // One entry per account: the most recently used region folder.
    out.sort_by_key(|d| std::cmp::Reverse(modified_ms(&d.path.join("Windows").join("RiotUserSettings.ini"))));
    let mut seen = std::collections::HashSet::new();
    out.retain(|d| seen.insert(d.puuid.clone()));
    out
}

pub fn modified_ms(path: &Path) -> Option<i64> {
    let t = std::fs::metadata(path).ok()?.modified().ok()?;
    Some(chrono::DateTime::<chrono::Utc>::from(t).timestamp_millis())
}

pub fn keybinds_path(paths: &LocalPaths) -> PathBuf {
    paths.game_ini.with_file_name("BackupKeybinds.json")
}

/// Game build, e.g. `release-13.11-shipping-8-6022148`, from the newest game log.
pub fn client_version() -> Option<String> {
    let logs = dirs::data_local_dir()?.join("VALORANT").join("Saved").join("Logs");
    let mut files: Vec<PathBuf> = std::fs::read_dir(&logs)
        .ok()?
        .filter_map(|e| e.ok().map(|e| e.path()))
        .filter(|p| p.extension().is_some_and(|x| x == "log"))
        .collect();
    files.sort_by_key(|p| std::cmp::Reverse(modified_ms(p)));
    const MARK: &str = "CI server version: ";
    files.iter().take(5).find_map(|p| {
        let text = String::from_utf8_lossy(&std::fs::read(p).ok()?).into_owned();
        let at = text.find(MARK)? + MARK.len();
        let v: String = text[at..].chars().take_while(|c| !c.is_whitespace()).collect();
        (!v.is_empty()).then_some(v)
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(windows)]
    #[test]
    fn snapshot_finds_a_running_process() {
        let exe = std::env::current_exe().unwrap();
        let me = exe.file_name().unwrap().to_str().unwrap();
        assert!(any_process_named(&[me]));
        assert!(!any_process_named(&["no-such-process-7f3a.exe"]));
    }

    /// The app must never touch the game or Riot Vanguard: no process handles, no memory access,
    /// no synthetic input, no service control. Any of these in the code fails the build.
    #[test]
    fn no_process_access_in_code() {
        let banned: Vec<String> = [
            ["Open", "Process"], ["ReadProcess", "Memory"], ["WriteProcess", "Memory"], ["Create", "RemoteThread"],
            ["Send", "Input"], ["mouse", "_event"], ["keybd", "_event"], ["Open", "SCManager"], ["Control", "Service"],
            ["sys", "info"],
        ]
        .iter()
        .map(|p| p.concat())
        .collect();
        let root = Path::new(env!("CARGO_MANIFEST_DIR"));
        let mut files = vec![root.join("Cargo.toml")];
        for e in std::fs::read_dir(root.join("src")).unwrap() {
            files.push(e.unwrap().path());
        }
        for f in files {
            let text = std::fs::read_to_string(&f).unwrap();
            for b in &banned {
                assert!(!text.contains(b.as_str()), "{} uses {b}", f.display());
            }
        }
    }
}

#[cfg(test)]
mod remove_tests {
    use super::*;

    #[test]
    fn removes_only_the_accounts_folders() {
        let root = std::env::temp_dir().join(format!("vcm-remove-{}", std::process::id()));
        let a = "11111111-2222-5333-8444-555555555555";
        for d in [format!("{a}-eu"), format!("{a}-na"), "99999999-8888-5777-8666-555555555555-eu".into(), "WindowsClient".into(), a.into()] {
            std::fs::create_dir_all(root.join(&d).join("Windows")).unwrap();
            std::fs::write(root.join(&d).join("Windows").join("RiotUserSettings.ini"), "x").unwrap();
        }
        assert!(remove_account_dirs_in(&root, "..").is_err());
        assert_eq!(remove_account_dirs_in(&root, &a.to_uppercase()).unwrap(), 2);
        let mut left: Vec<String> =
            std::fs::read_dir(&root).unwrap().map(|e| e.unwrap().file_name().to_string_lossy().into_owned()).collect();
        left.sort();
        assert_eq!(left, [a, "99999999-8888-5777-8666-555555555555-eu", "WindowsClient"]);
        std::fs::remove_dir_all(&root).unwrap();
    }
}
