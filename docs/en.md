# ValorantCM: user guide

[Main page](../README.md) · English

ValorantCM keeps your VALORANT settings as configs. You save the settings of an account once, then apply them to the same account later, move them to your other accounts, or share them with friends as a code or a file.

## Contents

- [Download](#download)
- [Before you start](#before-you-start)
- [Save your settings](#save-your-settings)
- [View and edit a config](#view-and-edit-a-config)
- [Apply a config](#apply-a-config)
- [Several accounts](#several-accounts)
- [Share and import](#share-and-import)
- [Backups](#backups)
- [App settings](#app-settings)
- [What a config holds](#what-a-config-holds)
- [Safety](#safety)
- [Common problems](#common-problems)
- [Disclaimer](#disclaimer)

## Download

1. Open the [latest release](https://github.com/ItzRxg3/ValorantCM/releases/latest) and download `ValorantCM.exe`.
2. Run it. There is no installer: the app is one file, and you can keep it in any folder.

It runs on Windows 10 and 11 (64-bit). It needs the WebView2 Runtime, which Windows 11 and an up-to-date Windows 10 already have.

To make sure the file is the official one, compare its SHA-256 hash with the hash in the release notes and in `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

The app can do the same check itself: **About** → **Check against the GitHub release**.

## Before you start

- **Riot Client** must be running and signed in. The card at the top of the sidebar shows the signed-in account and whether Riot Client is connected.
- **VALORANT** must be closed while settings are being changed: the game writes its own settings back when it exits. Riot Client can stay open.
- An account shows up in the app after it has started VALORANT on this PC at least once.

## Save your settings

![Saving settings as a config](screenshots/en/save.webp)

1. Open **Configs** and press **Save current settings**.
2. Give the config a name, or leave the field empty to name it after the account and the date.
3. Under **What to save**, untick the categories you don't want in the config.
4. Press **Save config**.

You can also save the settings of any other account on this PC: **Accounts** → **Save as config**. For the signed-in account the snapshot comes from Riot's cloud, for the others from this PC's copy of their settings (as of their last session here).

## View and edit a config

![A config on the Crosshair tab](screenshots/en/config.webp)

A config opens in the same tabs as the game's settings: **General**, **Controls**, **Crosshair**, **Video** and **Audio**, with readable values instead of raw numbers. A value that differs from the game default has a reset icon next to it: **Back to the game default**.

- The chips under **In this config:** show which categories the config includes. Untick one to leave those settings alone when the config is applied.
- Change any value and the config goes into editing mode. Press **Save changes**, **Save as copy** or **Discard** at the bottom.
- **Crosshair**: every crosshair profile with a live preview. **Duplicate** copies a profile, **Delete profile** removes it, **Make this the selected crosshair** chooses the one the game shows. **Use advanced options** opens the aim-down-sights and sniper crosshairs, as in the game.

![The Controls tab](screenshots/en/controls.webp)

- **Controls**: sensitivity and every keybind, including binds for single agents. Click a key and press the new one (a mouse button or a wheel step works too). Right-click a key to unbind it, and Esc cancels.

## Apply a config

![The apply dialog](screenshots/en/apply.webp)

1. Open the config and press **Apply**.
2. The dialog lists the categories with the number of values each would change. **already the same** means there is nothing to change.
3. Press the number next to a category to see each value as "now → after", and untick the ones you want to keep as they are.
4. Crosshairs can either **Replace my crosshairs** or be added to yours (**Add to mine**, then tick the profiles to add).
5. Press **Apply**.

Your current settings are backed up first. If you don't like the result, press **Undo** in the message that appears, or restore the backup on the **Backups** tab. You'll see the changes the next time you start VALORANT.

Good to know:

- **Display** (resolution and window mode) depends on the monitor, so it starts unticked when the config comes from another account.
- **Graphics** and **Display** are stored on this PC, not in Riot's cloud. If this PC has no files for the account yet, start VALORANT with it once.
- **Muted words** are personal. They are listed under **Interface & gameplay** and move only when you tick them.

## Several accounts

![Accounts on this PC](screenshots/en/accounts.webp)

**Accounts** lists every account that has played VALORANT on this PC, with its crosshair and sensitivity.

Riot only lets the cloud settings of the account signed in to Riot Client be changed. To put a config on several accounts at once, open it and press **To accounts…**, then choose the accounts and what to transfer, and press **Sync**:

- the signed-in account gets everything right away;
- the other accounts get graphics and display right away, and the rest waits in a queue. When you sign in to such an account in Riot Client, the app (it has to be running) applies the config by itself.

A new sync for an account replaces the one waiting for it. A queued sync can be cancelled on the **Accounts** page.

The bin icon next to an account removes it from this PC: the app backs up its settings files and deletes its VALORANT settings folder. The settings stored with Riot (crosshair, keybinds, sensitivity and most game settings) stay as they are.

## Share and import

**Share** on a config's page makes a copy for other people:

- choose the categories to include;
- **Copy code** puts a `VCM1-…` code on the clipboard, **Save file…** saves a `.vcm` file.

Personal data never goes in: audio devices, accepted agreements, monitor IDs and your Riot ID. Muted words go in only if you tick them.

To add someone else's config, press **Import** on the **Configs** page and paste the code, or choose the `.vcm` file (you can also drag the file into the window). An imported config goes into your library and nothing changes until you apply it. The app keeps only the known settings from it, each in its own category.

## Backups

The app makes a backup before every apply, sync and restore, and keeps the last 50 for each account. A backup holds the account's cloud settings and its graphics files.

**Restore** puts the account's settings back to the state in the backup. It needs that account signed in to Riot Client and VALORANT closed, and it backs up the current state first, so a restore can be undone too. **Open folder** shows the backup files.

## App settings

![Settings](screenshots/en/settings.webp)

- **Language**: 26 languages, or the Windows language.
- **Theme**: eight themes, or **System** to follow the Windows light or dark mode.
- **Animations**: full or reduced. Reduced is used by itself when Windows "Show animations" is off.
- **Open data folder**: configs and backups are stored in `%APPDATA%\ValorantCM`.

**About** shows the version and the SHA-256 of the running file, and checks it against the GitHub release.

## What a config holds

| Category | What it covers | Stored |
| --- | --- | --- |
| Crosshairs | every crosshair profile and the selected one | Riot's cloud |
| Mouse | sensitivity | Riot's cloud |
| Keybinds | keys, including binds for single agents | Riot's cloud |
| Audio | volume, voice chat, microphone | Riot's cloud |
| Interface & gameplay | minimap, performance stats, other settings | Riot's cloud |
| Graphics | quality, FPS limits, Reflex | this PC |
| Display | resolution and window mode | this PC |

Never transferred: audio devices, accepted agreements, the monitor choice and your Riot ID. A few options belong to your Riot account rather than to the game's settings (for example hiding your Riot ID), so they aren't part of a config either.

## Safety

- ValorantCM never touches the game process or Riot Vanguard: no process handles, no memory reading, no injection, no drivers, no simulated input. To see whether the game is running it only reads the list of process names.
- Settings are read and written the way the game does it: through the Riot Client's local connection and Riot's settings service, and through the game's config files in `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nothing is sent anywhere except to Riot's own services.
- The settings service is not an official public API. Riot can change it at any time, and you use the app at your own risk.

## Common problems

- **"Needs Riot Client running and signed in"**: start Riot Client and sign in.
- **"Close VALORANT to apply"**: quit the game. Riot Client can stay open.
- **"no files on this PC"** next to Graphics or Display: this account hasn't played on this PC yet. Start VALORANT with it once.
- **The account isn't listed**: start VALORANT with it once, then press **Refresh** on the **Accounts** page.
- **Something went wrong after an apply**: press **Undo**, or restore the backup from the **Backups** tab.

## Disclaimer

ValorantCM is a free, unofficial tool provided "as is", without any warranty. You use it at your own risk.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
