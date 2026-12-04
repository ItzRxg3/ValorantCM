# VALORANT settings catalog: sources and open doubts

`catalog.json` holds 137 settings in 6 tabs, plus 80 keybind defaults. It covers the PC menu as of 2025–2026.
It includes only keys seen verbatim in real files or in code. Each entry's `evidence` field cites the sources by the tags below.

## Sources (evidence tags)

| Tag | What it is | Trust |
|---|---|---|
| `[loc]` | 4 `RiotUserSettings.ini` + `GameUserSettings.ini` files of the accounts on this PC (Dec 2026, LocalSettingsVersion 7) | game-written, current |
| `[ayvi]` | `ayvi-0001/dotfiles` `games/valorant/RiotUserSettings.ini` (LocalSettingsVersion 6, ~2024) | game-written |
| `[trn44]` | `Trn44/Windows-Optimisations-And-Configs` `Game Configs/Valorant/RiotUserSettings.ini` (~2022-23) | game-written; the only file with AntiAliasing/UIQuality/BloomQuality/ShadowsEnabled |
| `[valoreye]` | `nyrpqsqq35/valoreye` `web/src/pages/sampleprefs.ts`, a cloud blob sample (2023) | looks real (odd floats, dev perf stats) |
| `[tanishq]` | `tanishqmanuja/valorant-api-client` `tests/assets/ShooterGame.old.log`, a cloud blob dumped in a game log (Dec 2023) | game-written, full float precision |
| `[shidqi]` | `ShidqiFaadhil/logs` `ShooterGame.log`, a cloud blob in a game log (Jun 2025) | game-written |
| `[yexo]` | `Yexo0/yexofps` `src/config/valorant-settings.ts`: the full PC menu transcribed from screenshots on 2026-11-12, with literal English labels, row order, slider positions and the "modified" mark on keybinds | best source for current labels and layout; values are one player's, not defaults |
| `[nova]` | `nova-tran/Valorant-Setting-Default` `setting.json` (2022) | key names and default action list look genuine; values are hand-reset, **not** used as defaults |
| `[shared]` | `Facio-Leaks/Valorant-strings` `Settings/SharedSettingsOverrides.json` and `ConsoleSettingsOverrides.json` (asset dump, Mar 2023) | real Min/Max/Default for a few floats; may be console/mobile overrides |
| `[valoutils]` | `windowsedd/ValoUtils` `src/types/valorant-settings.ts`, an enum list | key names |
| `[prime]` | `spiiritual/prime` `src/game_settings/summary.rs` + `tests.rs` | key names, default crosshair |
| `[valtrainer]` | `idoraz1/ValTrainer` `ValorantImporter.cs` | AntiAliasing MSAA = 1/2; some of its other key names are guesses (wrong) |
| `[ima]` | `iMAboud/iMA-Switcher` `ui_components.py` / `game_switcher.py` | treats absent quality keys as High, absent Reflex as On, 100% volume as absent (except menu/agent-select music) |
| `[opt]` | optimizers: `unknownaimer/unknownutility`, `chemg0d/HiddenDisplay`, `PQueirozDev/Optimizer`, `migueleduardoribeiro/Kockie-*` (`[kockie]`) | show encodings they write (AF 1/4/16, Reflex 0/1/2); their files are tool-made, not game-written |
| `[ponkan]`, `[hrtz]`, `[open-aim test]` | `rfpupo/ponkan` `portable.rs` (sens/ADS range 0.01–10), `azaek/hrtz` test string, `unkwsr/open-aim` test | code |
| `[riotfaq]` | support.riotgames.com "VALORANT UI settings FAQ" | labels/paths for Show Map Region Names, Player Loadouts Always Visible, Hide UI, Combat Report = N |
| `[ingame]` | 2026-12-04, VALORANT 13.11 on a test account: each option picked in the menu, then `RiotUserSettings.ini` read back; defaults are the choices that remove the key | game-written, current; the strongest source |
| `[ingame-ss]` | 2026-12-04, the same account with every non-crosshair key removed from the cloud and `RiotUserSettings.ini`: screenshots of every settings page show the defaults directly | game-shown, current; as strong as `[ingame]` for anything with a readable value |
| `[dignitas]` / guides | dignitas.gg settings overview, prosettings.net, esports guides (enemy highlight options, Stats options Hide/Text Only/Graph Only/Show Both) | labels only |

## How defaults were inferred

- **Stored-bool rule.** A bool stored as True has default False, and the other way round. This was applied only to game-written sources (`[loc] [ayvi] [trn44] [valoreye] [tanishq] [shidqi]`), never to `[nova]` or tool-made files. No game-written source contradicts it.
- **Numbers.** If a value is stored, it is not the default. That rules values out, for example MinimapZoom = 1, VoiceVolume = 70/100 and MenuAndLobbyMusicVolume = 1/0.5.
  - Floats are f32, so 1.00051 is stored as "not default". Old 6-decimal ini output such as `1.000000` may hide float noise, so those values were not used to exclude a default.
- **Confidence levels.**
  - `high`: the stored-bool rule from a game-written file, or a direct statement.
  - `medium`: consistent indirect evidence.
  - `low`: one weak source, usually a `[yexo]` value that looks untouched, or `[ima]`.
  - Anything weaker is `null`/`unknown`.

## Storage notes

- **Volumes.** `OverallVolume`, `SoundEffectsVolume`, `VoiceOverVolume`, `VideoVolume`, `AllMusicOverallVolume`, `MenuAndLobbyMusicVolume` and `CharacterSelectMusicVolume` are **floats 0–1**. `VoiceVolume`, `MicVolume` and `MicSensitivityThreshold` are **ints 0–100**.
- **Local-only keys** (store `riotIni`): the Video > General FPS limits, Reflex and all Graphics Quality keys except VSync. They follow the same "absent = default" rule as the cloud keys. All four `[loc]` files omit some of them.
- **The game mirrors** `TextureQuality` into `GameUserSettings.ini [ScalabilityGroups] sg.TextureQuality` (0 ↔ 0, absent ↔ 2). The app does not need to edit `sg.*`.
- **Display mode** is stored in 3 keys: `FullscreenMode`, `PreferredFullscreenMode` and `LastConfirmedFullscreenMode`. Resolution and letterbox also have `LastUserConfirmed*` / `bLastConfirmed*` companions (`alsoWrite`).
- **`DisableDistortion` is inverted**: True means the Distortion row is Off.
- **`PushToTalkKey` / `TeamPushToTalkKey`** are string settings holding UE key names. They are not actionMappings, and the menu ignores them: with `PushToTalkKey="K"` stored and no `VOICE_PartyPTTAction` bind, Party Voice Push To Talk Key showed U (2026-12-05).
- **Keybind defaults.** Keybinds are stored as deltas too: `[loc]` `BackupKeybinds.json` stores only changed slots, for example `Jump[1]=SpaceBar` after slot 0 was moved. The `keybindDefaults` entries come from the 2022 `[nova]` list, corrected by `[yexo]` rows shown without the "modified" mark. CommWheelIndex, ObserverFollowNext and ObserverFollowPrev changed default since 2022. Axis entries carry `axis: true` and `scale`.

## Menu rows in the 2026 menu with NO known key (not in catalog)

Defaults in brackets come from `[ingame-ss]`, for when a key turns up.

- **General:** Text Language (Riot Client locale) and Hide My Riot ID from Players Outside My Party (Off).
- **Controls:** Explicit Language Filter (Off).
- Hide My Riot ID and Explicit Language Filter were switched with a file watcher running and wrote nothing to any VALORANT file, the cloud blob included: they are kept on the Riot account side, out of reach of a settings transfer.
- **Crosshair:** all rows live inside `SavedCrosshairProfileData` (by design).
- **Video:** Monitor (device id, left out on purpose).
- **Audio:** Output/Input Device (handles, left out) and Loopback Test.
- **Viewing:** the gamepad rows under Viewing > Controls (Right Analog Squaring On, Invert Y Off, deadzones 0.2/0.1, rotation speeds 6/6) are `Gamepad*` keys, left out on purpose.

Found in game on 2026-12-04 (`[ingame]`) and now in the catalog: Experimental Sharpening = `AdaptiveSharpenEnabled`, Agent ID Preview = `PlankPreviewVolume`, Speaker Configuration = `SpeakerConfiguration`, Party Voice Chat = `VoiceChatEnabled`, Team Voice Chat = `TeamVoiceChatEnabled`, and the Voice-Over rows Gameplay = `GameplayVoiceEnabled`, Agent Flavor = `CharacterVoiceEnabled`, Tactical Callouts = `TacticalCalloutsEnabled`, Automated Tactical Callouts = `AutomatedTacticalCalloutsEnabled`, Announcer = `AnnouncerEnabled`. `VocalEmotesEnabled` is not a row of the current Voice-Over menu.

Found the same way later on 2026-12-04, by switching rows in the 13.11 menu and reading what got stored: Hide Outlines and Fresnel = `HideOutlinesAndFresnel` (General > User Interface and Viewing > General), Operator Zoom (Hold) = `SniperToggleHoldInputCycles` (True = Cycle, default Toggle; the row is used while Sniper Rifle Aim is Hold), and the Replay UI rows Show Lines for Kills & Deaths = `ShowDeathMarkersOnTimeline`, Show Icons for Ultimate Use = `ShowUltimateMarkersOnTimeline`, Show Bookmark Icons = `ShowBookmarkMarkersOnTimeline`, Spectate Dead Players = `SpectateDeadPlayersDuringReplayPlayback`, Player Loadouts Always Visible In Replays = `AllyLoadoutInfoAlwaysVisibleInReplays`. The same pass confirmed the 2022 keys of Invert Mouse, First Person Handedness, Player Loadouts Always Visible, Default Movement, Toggle Walk, Toggle Crouch and the seven observer toggles (each stored True when turned on), Operator Zoom = `CycleThroughSniperZoomLevels` (Toggle stored False), and Off as the default of Use Team Color for Crosshair Color, Party Voice During Custom Game and Show Final Match Stats (turning them off removed the stored True).

Found with a file watcher on 2026-12-04: the menu rows were switched one at a time, a few seconds apart, while a script logged every key the game wrote to `RiotUserSettings.ini`, `GameUserSettings.ini` and `BackupKeybinds.json` (the game writes the ini about 2.6 s after a change, so each change shows up on its own):
- **Stats** in menu order: Total Frame Time `FrameTime`, Idle Time `IdleFrameTime`, CPU (Game) Time `CPUFrameTime`, CPU (Render) Time `GPUFrameTime` (the catalog had it as GPU Render Time), CPU (RHI) Time `RHIFrameTime`, GPU Render Time `GpuRenderFrameTime`, Used Physical Memory, CPU Wait GPU Time `RenderWait`, Available Physical Memory, Game Latency (CPU) `InputLatencyCpu`, Render Latency (GPU) `InputLatencyGpu`, Present Latency (CPU) `RHIPresentTime`, Game to Render Latency `InputLatencyCpuPlusGpu`, Network RTT + Processing Delays `EndToEndLatency`, then the network rows and Shooting Error `FiringErrors` (all with the `PlayerPerfShow` prefix).
- **Selected Preset** stores its index: General 1, Input 2, Input Detailed 3, Performance 4, Performance Detailed 5, Network 6, Network Detailed 7. A preset also writes its rows (General: Client FPS and Packet Loss at Text Only). **Stats Info Visibility Level:** Show Graph 2, Show Both 3.
- **Network Buffering** `NetworkSmoothing`: Moderate 1, Maximum 2, Minimum absent. Kept in `RiotUserSettings.ini` only, like the video settings, so the app carries it in the Graphics category (the settings stored on this PC).
- **Content filter:** Show Mature Content `MatureContentFilter` (Off stores false). Show Corpses writes `ShowCorpses` and `ShowCorpsesVisual`, Show Blood `ShowBlood` and `ShowBloodVisual`, always together. Show Mature Content also makes the game write `[Internationalization.AssetGroupCultures] Mature` in the account's `GameUserSettings.ini` on its own.
- **Expression wheel:** Open on Hold `AESWheelHoldEnabled` (Off stores false), Hold Delay `AESWheelHoldDelayMS` (float, default 130).
- **Hide User Interface In Game** `HideUI`: stored True in `RiotUserSettings.ini` only, and the next game start removed it. It lasts one session.
- **Binds:** Fly Up/Down = axis `MoveUp` (scale 1 / -1; Space Bar / Left Ctrl), Use Spike (Plant or Defuse) = `UseAlternateObject` (default 4, not F), Dump Diagnostics = `DumpLiveDiagnostics` (Home), Add a Bookmark = `ReplayEventBookmark` (unbound), free camera Fly Up/Down = axis `ObserverMoveUp` (E / Q), Play / Pause = `ToggleReplayPlayback` (Space Bar), Skip Back / Forwards 5 Seconds = `ReplaySkipTimeBackward` / `ReplaySkipTimeForward` (Left / Right), Toggle Replay UI = `ToggleReplayUI` (T), Party / Team Voice Push To Talk Key = `VOICE_PartyPTTAction` / `VOICE_TeamPTTAction`. Rebinding the push-to-talk rows left the strings `PushToTalkKey` / `TeamPushToTalkKey` as they were.
- **Display mode:** Windowed = 2.
- **Agent profiles** are binds too: a profile for Neon stored `settingsProfiles: ["Sprinter"]`, a `settingsProfileData` entry and its own actionMappings with `characterName: "Sprinter"` (the agent's internal name). All three move with Binds.
- **Open Expression Wheel (`OpenAESWheel`) has no default key:** its reset button leaves it unbound.
- **Bind defaults read from the menu with nothing stored (2026-12-05):** every Controls > Interface row, the voice and radio wheel rows of Communication, and every Viewing > Controls row match the catalog. Show Teammate Loadouts (Hold) is Left Alt, Toggle Player Loadout Visibility is Period, Toggle Cursor is Middle Mouse Button plus Equals in the second slot. The reset buttons showed Combat Report N and Social Radio Command Wheel unbound.
- **Every bind row, by a unique-key pass:** each bind row of Controls and Viewing > Controls got its own key, screenshots showed row -> key and the cloud action -> key. All 91 rows match the catalog's action names, with three corrections: Show Teammate Loadouts (Hold) is `ShowExtendedInfo` (not `TogglePlayerLoadoutVisibility`, which is the observer row Toggle Player Loadout Visibility); Use Item (Tap) / Open Expression Wheel (Hold) is now Use Wheel Item (`Spray`); and Open Expression Wheel (`OpenAESWheel`, new) shows under Expression Wheel Open on Hold while that is Off. The former "hidden" observer actions are the Observer & Replays rows Toggle Free Camera, Toggle Sight Lines, Follow Projectiles, All / Friendly / Enemy / No Outlines and Observe Player 1-10. The game keeps a key bound to two actions; it doesn't clear the other one. During a session binds are saved to the cloud right away but reach `BackupKeybinds.json` only at the next start.
- **Crosshair flat keys:** Disable Crosshair stored `HideCrosshair` true; Show Spectated Player's Crosshair turned off stored `ShowSpecatedPlayerCrosshair` false (Riot's spelling; default On); Fade Crosshair with Firing Error turned on removed the stored false (default On). All three travel with the Crosshair category.
- **Confirmed by switching:** Always Show Inventory, Auto Equip Priority, Auto Equip Skips Melee, Aim Down Sights and Sniper Rifle Aim (Hold), the three privacy toggles, Cycle Includes Spike and Show New Player Tips stored true; Show Spectator Count and Lower Music When a Player Is Speaking stored false; Tactical Callouts in Chat turned off removed the stored true.

## Keys seen but deliberately left out

- Internal flags: `HasSeen*`, `HasEver*`, `HasAccepted*`, `HasShown*`, `HasCompleted*`, `HasAcknowledged*`, `LastSeen*`, `LastAccepted*`, `ContextAwareModuleComplete`, `CollectionShowOwnedOnly`, `LocalSettingsVersion`.
- Personal or device data: `PreferredGamePods`, `VoiceDevice*Handle`, `DeletedInboxEntries`.
- `MutedWords` (a JSON list in a string, `["word","other"]`) is kept in a config with Interface, but an apply writes it only when its row is ticked; otherwise the account keeps its own list.
- Shooting range: `ShootingRange*`.
- Gamepad / mobile: `Gamepad*`, `AimTooling*`, `ToggleTapHoldSwap`.
- Old stats preset string `PlayerPerfPresetType`: 13.11 uses the int `PlayerPerfPreset`. A stored string is still copied as is.
- Crosshair: the legacy flat crosshair keys (`Crosshair*`, `FadeCrosshairWithFiringError`, `CrosshairProfileName`, `ShowSpecatedPlayerCrosshair`) have no rows of their own, but they are what the game draws: see "Checked in game". The editor keeps them in step with the selected profile (`src/lib/crosshairFlat.ts`).
- `HideCrosshair` (Disable Crosshair) is a flat key like the other crosshair ones, but whether it mirrors the profile's `primary.bHideCrosshair` is not proven, so the editor doesn't write it. Copying the Crosshair category carries it.
- Dev network stats in `[valoreye]`, which are not in the menu: `PlayerPerfShowRemoteInterpDelayMs`, `QueuedRemoteMoveCount`, `ConsecutiveRemoteForwardPredictions`, `MoveCorrectionDistance`, `MoveTimelineShiftMs`, `ReceivedEquippableCorrection`, `Client/ServerIncomingMoveProcessingDelay`.
- `GameUserSettings.ini` keys with no menu row: `FrameRateLimit` (stays 0; the menu FPS caps are the riotIni keys), `bUseHDRDisplayOutput` / `HDRDisplayOutputNits`, `AudioQualityLevel`, `bUseDynamicResolution`, the monitor keys and `sg.*`.

## Checked in game (2026-12-04, `[ingame]`)

Each option was picked in the VALORANT 13.11 menu and `RiotUserSettings.ini` read back. A choice that removes the key is the default.

| Setting | Stored values |
|---|---|
| Enemy Highlight Color `ColorBlindMode` | Red absent (0), Purple (Tritanopia) 1, Yellow (Deuteranopia) 2, Yellow (Protanopia) 3. The old guess had 1–3 wrong. |
| Fixed Orientation `MinimapFixedRotation` | Always the Same true, Based On Side absent (false). The old guess was reversed. |
| Show Map Region Names `MegamapCalloutVisibility` | Never 0, Only in Buy Phase 1, Always absent (2). The old guess was reversed. |
| Material Quality | Low 0, Med 2, High absent (1 also shows High: UE order Low 0, High 1, Medium 2) |
| Texture / Detail / UI Quality | Low 0, Med 1, High absent (2) |
| Anti-Aliasing | None 0, MSAA 2x 1, MSAA 4x absent (2), FXAA 4. A stored 3 shows as None. |
| Anisotropic Filtering | 1/2/4/16 stored as is, 8x absent |
| Bloom, Reflex | Bloom Off 0, On absent (1). Reflex Off 0, On absent (1), On + Boost 2 |
| Bools | Vignette, Cast Shadows, Vision Cones, Keep Player Centered, Limit FPS on battery/in menus/in background, Lower Music, Party/Team Voice Chat, all Voice-Over rows except VOIP Ducks: default On. Improve Clarity, Experimental Sharpening, Distortion (`DisableDistortion` false), Limit FPS always, Mute Music out of focus, HRTF, Party Voice in custom games, Push to Talk, VOIP Ducks Flavor VO: default Off. |
| Speaker Configuration | Auto Detect 7, Mono 5, Stereo absent (number unknown). Needs a restart. |
| Volumes with the key absent | Menu And Lobby / Agent Select music 0.80, Voice-Over and Agent ID Preview 100%, Incoming and Mic volume ~72 (the slider snaps to 10, so not exact), Mic Sensitivity Threshold 43 |
| Keybinds | Reload has no default secondary key: with `Reload[1]` removed from the cloud the menu shows "-" |
| Multithreaded Rendering `MultithreadedRenderingEnabled` | Off stores False in `RiotUserSettings.ini` only; On is the default. The ini is written when the game closes, so a read during the session shows nothing. |
| Selected crosshair | The game draws the selected crosshair from the flat keys (`CrosshairColor`, `CrosshairInnerLinesLineOffset`, `CrosshairProfileName`, ...), not from `SavedCrosshairProfileData`. With only the profile list edited (name, color, offset) the menu still showed the old crosshair; with the flat keys edited too it showed the new one. The game also copies the flat values into the selected profile when it next saves it. The flat keys are a delta against the default crosshair (a new profile the game made): on all 4 accounts here every stored flat key differs from that default and every absent one equals it. |
| Use Team Color for Crosshair Color `TeamColorCrosshair` | Off removes the key from the cloud and the ini: default Off |
| Selected Preset | 13.11 stores an int `EAresIntSettingName::PlayerPerfPreset` in the cloud, not the old string `PlayerPerfPresetType`. Performance = 4, the 5th entry of the list None, General, Input, Input Detailed, Performance, Performance Detailed, Network, Network Detailed, so the value is the list index. Picking a preset also writes its stat rows (Performance: frame rate and server frame rate = 1, Text Only). Network Detailed = 7 (8th entry) was stored too, with its rows: two presets match their index. |
| Stat rows `PlayerPerfShow*` | Client FPS Show Both = 3, Server Tick Rate Graph Only = 2, Text Only = 1: the stored int is the menu order Hide, Text Only, Graph Only, Show Both. |
| Advanced crosshair options | Use Advanced Options On stores `CrosshairUseAdvancedOptions` true; only then does the menu show the Aim Down Sights and Sniper Scope tabs. Aim Down Sights: Use Base Crosshair for ADS Off stores `CrosshairUsePrimaryCrosshairForADS` false, color and offset store `CrosshairADSColor`, `CrosshairADSInnerLinesLineOffset`. Sniper Scope: `CrosshairSniperCenterDotColor`, `CrosshairSniperCenterDotSize`. These are the names `src/lib/crosshairFlat.json` already used. The game sent the flat keys but left the profile list unchanged, so here too the flat keys hold what the game shows. |

Limit FPS in Background: clicking its buttons didn't register, so its default comes from the screenshot (key absent, Max FPS in Background enabled) plus the stored-bool rule.

### Defaults read from screenshots (`[ingame-ss]`)

Every key except the crosshair ones was removed, then each settings page was captured without touching anything.

- **New or corrected:** Minimap Size **1.1** (not 1.0); Show New Player Tips Off; Max FPS in Menus 144 (on a 239 Hz monitor, so it does not follow the refresh rate); the observer bind Toggle Minimap = Apostrophe (Viewing > Controls; it was thought to have no row).
- **Confirmed** (were `low`): sensitivity, scoped and ADS multipliers 1, Minimap Zoom 0.9, Hide UI Off, weapon-cycle wraps/includes Spike Off, Instability Indicators On, Auto Re-enter Scope Off, Live Diagnostics Off, party/team voice keys U/V, ping wheel delay 130 ms, Max FPS on battery/background/always 60/30/60, Main Volume, Sound Effects, Store Video and All Music 100%, generic names Off, observer camera speeds 0.6/0.3, replay button shortcuts Off.
- **Every other default in the catalog matched**, including all keybind defaults shown in the menu.
- **Not testable this way:** Use Team Color for Crosshair Color, because `TeamColorCrosshair` sits in the crosshair category and stayed in the cloud (true). Checked later by turning it off (see above).
- **Hint only:** Stats Info Visibility Level shows Show Text (1) while disabled. The drop test later proved 1 is the default, so the stored 1 in `[shidqi]` came from an older version.

## Drop test and folder reset (2026-12-04)

- **Real-account round trip (2026-12-05, test `real_account_round_trip`, `VCM_REAL_ACCOUNT`):** a config made from a real account (cloud blob plus both ini files) and applied with every category to an empty account carried 83 of 116 values. The 33 left behind: the seen/accepted flags (`Has*`, `LastSeen*`, `LastAccepted*`, `ContextAwareModuleComplete`), two version numbers, and the GameUserSettings.ini lines with no menu row (monitor ID and index, window position, dynamic resolution, audio quality level, desired and recommended screen size, benchmark results, and the `Mature` line the game writes from Show Mature Content). Settings kept by the Riot account and not by VALORANT (Hide My Riot ID, Explicit Language Filter) are in neither file. The other two accounts on the PC have no keys beyond these.
- **Crosshair defaults.** With every crosshair key removed, the game made no profile list and drew the crosshair from the flat keys alone. A drop test wrote all 59 flat keys with the defaults in `src/lib/crosshairFlat.ts`, and the game removed all 59: every one is the default.
- **Drop test.** Candidate values were written into the cloud, then one unrelated setting was changed in game. On that save the game removed exactly the keys equal to their defaults and kept the other 82 (the control, OverallVolume = 1, was removed). Proven this way: Incoming Volume 72, Mic Volume 72, Menu and Lobby Music 0.8, Agent Select Music 0.8, Stats Info Visibility Level 1 (Show Text). Just starting the game and closing it changes nothing: the game saves only after a change. RiotUserSettings.ini kept the dropped keys until the next start.
- **Folder reset.** Deleting the account's `<puuid>-<region>` folder and starting the game brings the cloud settings back and resets only the local ones. The game wrote: no FullscreenMode line with PreferredFullscreenMode = 0 (Fullscreen), bShouldLetterbox = True (Letterbox), bUseVSync = False, the monitor's native resolution, and none of the local-only RiotUserSettings keys (FPS limits, Reflex, shadows, Bloom, Distortion), as "absent = default" says.

## Open doubts (most important first)

1. **The number behind Stereo** in Speaker Configuration (Stereo itself is the default: it removes the key).
2. **Time-sensitive values.**
   - Keybind defaults changed between 2022 and 2026: Ghost was LeftAlt and is now unbound, CommWheelIndex was None and is now Comma.

Testing note: VALORANT refuses to start (VAN 216) after many launches in a short time. Nine launches in under two hours, the last ones 2 to 3 minutes apart, were enough; Riot's advice is to wait 30 minutes without pressing Play. Plan in-game checks so that one launch covers many rows.
