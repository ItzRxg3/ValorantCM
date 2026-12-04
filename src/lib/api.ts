import { invoke } from "@tauri-apps/api/core";

export type Category = "crosshair" | "mouse" | "binds" | "audio" | "interface" | "graphics" | "display";

export interface Setting {
  settingEnum: string;
  value: unknown;
}

export interface CategoryData {
  settings?: Setting[];
  extra?: Record<string, unknown>;
  riotIni?: Record<string, string>;
  gameIni?: Record<string, string>;
}

export interface Config {
  format: string;
  version: number;
  id: string;
  name: string;
  note: string;
  createdAt: number;
  source?: string;
  origin?: "local";
  settingsVersion?: number;
  categories: Partial<Record<Category, CategoryData>>;
}

export interface Account {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export interface Status {
  riotClient: boolean;
  account: Account | null;
  valorantRunning: boolean;
  hasLocalFiles: boolean;
  pending: number;
  message: string | null;
}

/** One value an apply would change; `from`/`to` absent: not stored (the game's default). */
export interface Change {
  key: string;
  from?: unknown;
  to?: unknown;
}

export interface DiffItem {
  category: Category;
  changes: number | null;
  /** Each change, for choosing some of them (empty for crosshairs). */
  items: Change[];
}

export interface ApplyResult {
  backupId: string;
  cloudChanged: boolean;
  localChanged: boolean;
  skipped: Category[];
}

export interface BackupMeta {
  id: string;
  createdAt: number;
  puuid: string;
  account: string;
  /** Legacy free text from older backups. */
  reason: string;
  kind: "" | "beforeApply" | "beforeSync" | "beforeRestore";
  /** Config name, or the restored backup's timestamp (ms) for beforeRestore. */
  subject: string;
  hasCloud: boolean;
  hasRiotIni: boolean;
  hasGameIni: boolean;
}

export interface SyncTask {
  id: string;
  configId: string;
  configName: string;
  puuid: string;
  account: string;
  categories: Category[];
  crosshairAppend: boolean;
  crosshairProfiles?: number[];
  mutedWords?: boolean;
  only?: Partial<Record<Category, string[]>>;
  createdAt: number;
}

export interface AccountDiff {
  puuid: string;
  items: DiffItem[];
}

/** What to apply beyond whole categories. */
export interface ApplyChoice {
  /** For a category listed, apply just these changes (keys from `DiffItem.items`). */
  only?: Partial<Record<Category, string[]>>;
  /** Adding crosshairs: only these profiles of the config (indexes). */
  crosshairProfiles?: number[];
  /** Write the config's muted words too; otherwise the account keeps its own. */
  mutedWords?: boolean;
}

export interface AccountInfo {
  puuid: string;
  gameName: string;
  tagLine: string;
  region: string;
  lastPlayed: number | null;
  isCurrent: boolean;
  hasLocal: boolean;
  crosshair: import("./crosshair").CrosshairSet | null;
  sensitivity: number | null;
  pending: SyncTask[];
}

export interface SyncOutcome {
  puuid: string;
  account: string;
  applied: Category[];
  pending: Category[];
  skipped: Category[];
  backupId: string | null;
  error: string | null;
}

export interface PendingRun {
  configName: string;
  account: string;
  backupId: string | null;
  changed: boolean;
  error: string | null;
}

export interface ReleaseCheck {
  version: string;
  hash: string;
  expected: string | null;
  status: "match" | "mismatch" | "missing";
}

export const api = {
  status: () => invoke<Status>("status"),
  listConfigs: () => invoke<Config[]>("list_configs"),
  snapshot: (name: string, categories: Category[]) => invoke<Config>("snapshot", { name, categories }),
  updateConfig: (id: string, name: string, note: string) => invoke<Config>("update_config", { id, name, note }),
  deleteConfig: (id: string) => invoke<void>("delete_config", { id }),
  previewApply: (id: string) => invoke<DiffItem[]>("preview_apply", { id }),
  applyConfig: (id: string, categories: Category[], crosshairAppend: boolean, choice: ApplyChoice = {}) =>
    invoke<ApplyResult>("apply_config", {
      id,
      categories,
      crosshairAppend,
      only: choice.only ?? null,
      crosshairProfiles: choice.crosshairProfiles ?? null,
      mutedWords: choice.mutedWords ?? false,
    }),
  listBackups: () => invoke<BackupMeta[]>("list_backups"),
  deleteBackup: (id: string) => invoke<void>("delete_backup", { id }),
  restoreBackup: (id: string) => invoke<string>("restore_backup", { id }),
  shareCode: (id: string, categories: Category[], mutedWords = false) =>
    invoke<string>("share_code", { id, categories, mutedWords }),
  exportFile: (id: string, categories: Category[], path: string, mutedWords = false) =>
    invoke<void>("export_file", { id, categories, path, mutedWords }),
  importCode: (code: string) => invoke<Config>("import_code", { code }),
  importFile: (path: string) => invoke<Config>("import_file", { path }),
  openBackupsFolder: () => invoke<void>("open_backups_folder"),
  openDataFolder: () => invoke<void>("open_data_folder"),
  openDiscord: () => invoke<void>("open_discord"),
  listAccounts: () => invoke<AccountInfo[]>("list_accounts"),
  snapshotAccount: (puuid: string, name: string, categories: Category[]) =>
    invoke<Config>("snapshot_account", { puuid, name, categories }),
  saveConfigEdit: (config: Config, asCopy: boolean) => invoke<Config>("save_config_edit", { config, asCopy }),
  exeHash: () => invoke<string>("exe_hash"),
  verifyRelease: () => invoke<ReleaseCheck>("verify_release"),
  previewSync: (id: string, puuids: string[]) => invoke<AccountDiff[]>("preview_sync", { id, puuids }),
  syncConfig: (id: string, puuids: string[], categories: Category[], crosshairAppend: boolean, choice: ApplyChoice = {}) =>
    invoke<SyncOutcome[]>("sync_config", {
      id,
      puuids,
      categories,
      crosshairAppend,
      only: choice.only ?? null,
      crosshairProfiles: choice.crosshairProfiles ?? null,
      mutedWords: choice.mutedWords ?? false,
    }),
  runPending: () => invoke<PendingRun[]>("run_pending"),
  cancelSync: (id: string) => invoke<void>("cancel_sync", { id }),
  /** Deletes the account's VALORANT folder on this PC (backed up first); returns the backup id. */
  removeAccount: (puuid: string) => invoke<string>("remove_account", { puuid }),
};
