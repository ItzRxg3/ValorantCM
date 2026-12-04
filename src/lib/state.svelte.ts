import { api, type AccountInfo, type BackupMeta, type Config, type Status } from "./api";
import { message, t } from "../i18n/index.svelte";
import { sameContent } from "./draft";

export type View = "configs" | "accounts" | "backups" | "settings" | "about" | "support";

export const app = $state({
  status: null as Status | null,
  configs: [] as Config[],
  configsLoaded: false,
  /** Bumped after anything that changes the account's settings (apply, undo, sync). */
  settingsRev: 0,
  backups: [] as BackupMeta[],
  accounts: [] as AccountInfo[],
  accountsLoading: false,
  selectedId: null as string | null,
  view: "configs" as View,
});

/** Changes to a config live in a draft until saved or discarded; it survives switching views. */
export const editor = $state({ id: null as string | null, draft: null as Config | null });

export function startEditing(cfg: Config) {
  editor.draft = structuredClone($state.snapshot(cfg)) as Config;
  editor.id = cfg.id;
}

export function stopEditing() {
  editor.id = null;
  editor.draft = null;
}

/** What the config page shows: the draft while there is one, else the stored config. */
export function working(cfg: Config): Config {
  return editor.id === cfg.id && editor.draft ? editor.draft : cfg;
}

/** Applies a change to the config's draft, starting one if needed. */
export function mutate(cfg: Config, fn: (d: Config) => void) {
  if (editor.id !== cfg.id || !editor.draft) startEditing(cfg);
  fn(editor.draft!);
}

/** True when the draft differs from what's saved. */
export function editorDirty(): boolean {
  if (!editor.id || !editor.draft) return false;
  const saved = app.configs.find((c) => c.id === editor.id);
  return !saved || !sameContent(saved, editor.draft);
}

export async function loadConfigs(selectId?: string) {
  try {
    app.configs = await api.listConfigs();
  } finally {
    app.configsLoaded = true;
  }
  if (selectId) app.selectedId = selectId;
  if (!app.configs.some((c) => c.id === app.selectedId)) app.selectedId = app.configs[0]?.id ?? null;
}

export async function loadBackups() {
  app.backups = await api.listBackups();
}

export async function loadAccounts() {
  app.accountsLoading = true;
  try {
    app.accounts = await api.listAccounts();
  } finally {
    app.accountsLoading = false;
  }
}

export function accountName(a: { gameName: string; tagLine: string; puuid: string }): string {
  return a.gameName ? `${a.gameName}#${a.tagLine}` : t("accounts.unnamed", { id: a.puuid.slice(0, 8) });
}

let misses = 0;

export async function pollStatus() {
  try {
    const s = await api.status();
    // One failed poll after a good one is usually the client busy for a moment: ride it out.
    if (!s.riotClient && app.status?.riotClient && ++misses < 2) return;
    misses = 0;
    app.status = s;
  } catch {
    /* keep the last known status */
  }
}

export function accountLabel(): string {
  const a = app.status?.account;
  if (!a) return "";
  return a.gameName ? `${a.gameName}#${a.tagLine}` : a.puuid.slice(0, 8);
}

export interface Toast {
  id: number;
  text: string;
  kind: "ok" | "warn" | "error";
  action?: { label: string; run: () => void };
}

export const toasts = $state<Toast[]>([]);
let seq = 0;

export function toast(text: string, kind: Toast["kind"] = "ok", action?: Toast["action"], ms = 7000) {
  const id = ++seq;
  toasts.push({ id, text, kind, action });
  setTimeout(() => dismiss(id), kind === "error" ? ms + 4000 : ms);
}

export function dismiss(id: number) {
  const i = toasts.findIndex((t) => t.id === id);
  if (i >= 0) toasts.splice(i, 1);
}

/** Error text in the current language (backend errors arrive as message codes). */
export function errText(e: unknown): string {
  return message(typeof e === "string" ? e : e instanceof Error ? e.message : String(e));
}
