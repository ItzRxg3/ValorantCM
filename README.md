# ValorantCM

A config manager for VALORANT. Save your settings as configs, apply them to any of your accounts, and share them as a short code or a file.

<p align="center"><img src="docs/screenshots/en/config.webp" alt="A config open on the Crosshair tab" width="100%"></p>
<p align="center">
  <img src="docs/screenshots/en/apply.webp" alt="Applying a config: every value that changes" width="49%">
  <img src="docs/screenshots/en/accounts.webp" alt="Accounts on this PC" width="49%">
</p>
<p align="center">
  <img src="docs/screenshots/en/controls.webp" alt="Keybinds" width="49%">
  <img src="docs/screenshots/en/settings.webp" alt="Themes and languages" width="49%">
</p>

## Guide in your language

How to save, edit, apply, sync and share configs, with screenshots of the app in that language:

|   |   |   |   |
| --- | --- | --- | --- |
| [English](docs/en.md) | [Русский](docs/ru.md) | [Українська](docs/uk.md) | [Deutsch](docs/de.md) |
| [Français](docs/fr.md) | [Español](docs/es.md) | [Português (Brasil)](docs/pt-BR.md) | [Italiano](docs/it.md) |
| [Polski](docs/pl.md) | [Nederlands](docs/nl.md) | [Čeština](docs/cs.md) | [Română](docs/ro.md) |
| [Magyar](docs/hu.md) | [Svenska](docs/sv.md) | [Ελληνικά](docs/el.md) | [Türkçe](docs/tr.md) |
| [العربية](docs/ar.md) | [हिन्दी](docs/hi.md) | [Bahasa Indonesia](docs/id.md) | [Filipino](docs/fil.md) |
| [Tiếng Việt](docs/vi.md) | [ไทย](docs/th.md) | [日本語](docs/ja.md) | [한국어](docs/ko.md) |
| [简体中文](docs/zh-CN.md) | [繁體中文](docs/zh-TW.md) |  |  |

## What it does

- **Everything, by category:** crosshairs (all profiles), sensitivity, keybinds (including per-agent binds), audio, interface, graphics, display. You choose which categories to apply, share or sync.
- **Applies for real:** cloud settings are written through Riot's settings service, the same way the game saves them. That means the cloud doesn't overwrite them on the next launch.
- **Value by value:** before applying, see every value that would change ("now → after") and untick the ones to keep.
- **All your accounts:** every account that has played on this PC is listed. A config can be synced to several accounts at once. The signed-in account gets it right away. The others get their graphics right away and the rest the next time you sign in to them in Riot Client.
- **Choose what goes in:** save only the categories you want from an account, and edit a saved config afterwards.
- **Edit it like in the game:** a config opens in the same tabs as VALORANT's settings (General, Controls, Crosshair, Video, Audio), with readable values instead of raw numbers. You can rebind keys, build crosshairs with a live preview, and put any value back to the game default.
- **Backups before every change**, with one-click undo.
- **Sharing:** a `VCM1-…` code or a `.vcm` file. Personal data stays out: audio devices, accepted agreements, monitor IDs, Riot ID. Muted words go in only if you tick them.
- 26 languages, 8 themes plus one that follows Windows (Graphite, AMOLED, Light, Midnight, Dusk, Forest, Crimson, High contrast).

## Is it safe?

ValorantCM never touches the game process or Riot Vanguard: no process handles, no memory reading, no injection, no drivers, no input simulation. To see whether the game runs it reads only the list of process names. A test fails the build if any of this appears in the code. It reads and writes settings the way the game does:

- **Cloud settings** (crosshairs, sensitivity, binds, audio, interface) go through the local Riot Client API, which gives the session token, and Riot's player-preferences service.
- **Local settings** (graphics, display) are written to the game's config files in `%LOCALAPPDATA%\VALORANT\Saved\Config`.

Changes are applied only while VALORANT is closed, because the game overwrites settings when it exits. Riot Client can stay open.

## Disclaimer

ValorantCM is a free, unofficial tool. It is provided "as is", without warranty of any kind, and you use it at your own risk.

The player-preferences service is not an official public API. Riot can change it at any time, and the app may stop working until it is updated.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.

## Download or build it yourself

ValorantCM is a single file, `ValorantCM.exe`: no installer, just run it. Each release has the exe and `SHA256SUMS.txt`, and both are built by GitHub Actions from the tagged source ([`.github/workflows/release.yml`](.github/workflows/release.yml)). If you'd rather not run a downloaded binary, build it from source.

### Verifying a download

1. **Hash.** Compare it with the one in `SHA256SUMS.txt` and in the release notes:
   ```powershell
   (Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
   ```
2. **Build provenance.** Confirm GitHub built the file from this repository:
   ```powershell
   gh attestation verify .\ValorantCM.exe -R ItzRxg3/ValorantCM
   ```
3. **In the app.** The About page shows the SHA-256 of the running file. "Check against the GitHub release" compares it with `SHA256SUMS.txt` of the release for the same version.

A build you made yourself won't match the official hash. That's expected, see [Comparing with a release](#comparing-with-a-release).

### Requirements (Windows 10/11, x64)

| Tool | Notes |
| --- | --- |
| [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) | In the installer, select the "Desktop development with C++" workload. It provides MSVC and the Windows SDK. |
| [Rust](https://rustup.rs/) (stable) | Install with `rustup` and keep the default `x86_64-pc-windows-msvc` toolchain. Tested with 1.100. |
| [Node.js](https://nodejs.org/) 20.19+ or 22.12+ | npm comes with it. Tested with 22. |
| [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) | Preinstalled on Windows 11 and on up-to-date Windows 10. |
| [Git](https://git-scm.com/) | Optional: you can download the source as a ZIP instead. |

### Build

```powershell
git clone https://github.com/ItzRxg3/ValorantCM.git
cd ValorantCM
npm ci
npm run tauri build
```

The first build downloads and compiles the Rust dependencies, which takes a few minutes. The result is a single file, `src-tauri\target\release\ValorantCM.exe`. The interface is embedded in it, so you can copy it anywhere and run it.

`npm ci` installs the exact dependency versions from `package-lock.json`. Cargo uses `src-tauri/Cargo.lock` the same way.

### Run in development mode

```powershell
npm run tauri dev
```

This opens the app with hot reload for the interface. Rust changes rebuild and restart it.

### Checks

```powershell
npm run check                      # Svelte + TypeScript
cd src-tauri; cargo test; cd ..    # Rust: settings parsing, apply logic, share codes
node scripts/check-locales.mjs     # every translation has all keys, placeholders and plural forms
```

### Comparing with a release

Builds aren't bit-for-bit reproducible: the compiler embeds paths, and toolchain versions differ between machines. So your own build will have a different hash from the official one. There are two ways to trust a release:

- **Build it yourself** from the same tag (`git checkout v1.0.0`) and use your exe.
- **Check the official exe.** Its hash and its GitHub build-provenance attestation tie it to the exact commit and workflow that produced it. See [Verifying a download](#verifying-a-download).

### Publishing a release (maintainers)

1. Bump `version` in `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml` and `package.json`.
2. Commit, then tag with the same version and push: `git tag v1.0.0 && git push origin v1.0.0`.
3. The Release workflow runs the checks, builds `ValorantCM.exe`, writes `SHA256SUMS.txt` and attests the build (public repositories). It keeps them as the run's `ValorantCM` artifact.
4. Publish the release from that artifact, so it carries your name:
   ```powershell
   gh run download <run id> -n ValorantCM -D out
   gh release create v1.0.0 out/ValorantCM.exe out/SHA256SUMS.txt --title "ValorantCM 1.0.0" --notes-file <notes>
   ```

### Common build problems

- **`link.exe` not found** or **`cannot find -lkernel32`**: the C++ build tools are missing. Install the "Desktop development with C++" workload, then open a new terminal.
- **`npm ci` fails**: check `node -v`. Vite needs 20.19+ or 22.12+.
- **The app opens with a blank window**: install or repair the WebView2 Runtime.

## Where data is stored

- `%APPDATA%\ValorantCM\configs`: your config library, one JSON file per config.
- `%APPDATA%\ValorantCM\backups`: backups taken before every change. The last 50 are kept per account. Each backup holds the raw cloud blob plus the two ini files.
- `%APPDATA%\ValorantCM\accounts.json`, `sync.json`: Riot IDs of known accounts and syncs waiting for a sign-in.

Nothing is sent anywhere except to Riot's own services.

## Project layout

```
src-tauri/src/   Rust core
  riot.rs          Riot Client auth (lockfile → local API) and the player-preferences service
  local.rs         game config files, account folders, game process check
  settings.rs      splitting settings into categories, applying them, diffs
  store.rs         config library, backups, share codes, sync queue
  lib.rs           Tauri commands
src/             Svelte 5 interface
  components/      views and dialogs
  i18n/            translations (locales/*.json) and the runtime
  lib/             API bindings, state, themes, labels, settings catalog (catalog.ts)
scripts/         check-locales.mjs, gen-catalog.py (builds lib/catalog.data.ts)
docs/            the user guide in every language, with screenshots
research/        settings/catalog.json: every setting the editor shows, where it's stored,
                 its default and the evidence; notes.md lists open doubts
assets/logo/     logo sources (current + v1 backup)
.github/         release workflow: checks, build, SHA-256, provenance attestation
```

## Translations

`src/i18n/locales/en.json` is the source. To add or fix a language:

1. Copy `en.json` to `<code>.json`, for example `nb.json`, and translate the values. Keep every `{placeholder}`.
2. For new languages, add the code and its native name to `LOCALES` in `src/i18n/index.svelte.ts`.
3. Run `node scripts/check-locales.mjs <code>`. It reports missing keys, broken placeholders and missing plural forms.

The app follows the Windows display language and falls back to English. You can also pick a language in Settings.

## Support the project

ValorantCM is free. If it saved you time, you can support development:

| Network | Address |
| --- | --- |
| USDT, Tron (TRC20) | `TWDzGHG48RTyoiD8pd6v2if5e5VEotJNgU` |
| EVM (Ethereum, BNB Chain, Polygon, Arbitrum, Base…) | `0x017c46f049C87819d515BFF8B45c618b15D48174` |
| Solana (SOL, SPL tokens) | `FBfUT1xN1aC9RMMXM36MoWWeyqTtvcsnpTmB8Eukw4Jx` |

Send only on the network listed for each address.

## License

[MIT](LICENSE). The license covers ValorantCM's own code; VALORANT and Riot Games trademarks belong to Riot Games, Inc.
