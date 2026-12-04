// VALORANT's settings menu as tabs and sections, with where each value is stored and its default.
// The data lives in catalog.data.ts; this file holds the types and the read/write rules.
import type { Category, CategoryData } from "./api";
import { cloudEntry, iniParse, iniText, removeCloud, sameValue, setCloud } from "./draft";
import { BINDS, SECTIONS_BY_TAB } from "./catalog.data";

export type TabId = "general" | "controls" | "crosshair" | "video" | "audio";

export interface Opt {
  /** null: the game's default, stored as an absent key (its number is not known) */
  value: number | string | boolean | null;
  /** i18n key (contains a dot) or a literal label such as "MSAA 4x" */
  label: string;
}

export interface SettingDef {
  /** Stored key: "EAres…SettingName::Name" for cloud and RiotUserSettings.ini, the bare key for GameUserSettings.ini */
  key: string;
  store: "cloud" | "riotIni" | "gameIni";
  /** GameUserSettings.ini section */
  section?: string;
  type: "bool" | "int" | "float" | "string";
  control: "toggle" | "select" | "slider" | "number" | "text" | "key";
  options?: Opt[];
  min?: number;
  max?: number;
  step?: number;
  /** shown as a percentage */
  percent?: boolean;
  unit?: string;
  /** the game's default; undefined when not known */
  def?: unknown;
  /** the default is a best guess: show it, but never drop a stored value because it equals it */
  weak?: boolean;
  /** i18n key of the label; settingNames.<name> when absent */
  label?: string;
  /** i18n key of a short explanation */
  hint?: string;
  /** GameUserSettings keys the game keeps equal to this one */
  followers?: string[];
}

export interface SectionDef {
  id: string;
  /** i18n key of a note under the heading */
  hint?: string;
  settings: SettingDef[];
}

export interface TabDef {
  id: TabId;
  sections: SectionDef[];
}

export const TABS: TabDef[] = (["general", "controls", "crosshair", "video", "audio"] as TabId[]).map((id) => ({
  id,
  sections: SECTIONS_BY_TAB[id] ?? [],
}));

// ---------- categories (must match settings.rs) ----------

const PRIVATE = new Set([
  "MutedWords",
  "DeletedInboxEntries",
  "PreferredGamePods",
  "VoiceDeviceRenderHandle",
  "VoiceDeviceCaptureHandle",
  "ContextAwareModuleComplete",
  "CollectionShowOwnedOnly",
  "ShootingRangeSkillTestSetting",
  "ShootingRangeBotArmorEnabled",
  "LocalSettingsVersion",
]);
const PRIVATE_PREFIXES = ["Has", "LastSeen", "LastAccepted", "LastKnown"];
const AUDIO_MARKERS = ["Volume", "Music", "Voice", "Voip", "PushToTalk", "HRTF", "Audio", "Sound"];
const DISPLAY_KEYS = new Set([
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
]);

const short = (key: string) => key.slice(key.lastIndexOf("::") + 2);

export function cloudCategory(name: string): Category | null {
  if (PRIVATE.has(name) || PRIVATE_PREFIXES.some((p) => name.startsWith(p))) return null;
  if (name.includes("Crosshair")) return "crosshair";
  if (name.startsWith("Mic") || AUDIO_MARKERS.some((m) => name.includes(m))) return "audio";
  if (name.includes("Sensitivity") || name.includes("Mouse") || name.includes("RawInput")) return "mouse";
  return "interface";
}

export function categoryOf(s: SettingDef): Category {
  if (s.store === "riotIni") return "graphics";
  if (s.store === "gameIni") return DISPLAY_KEYS.has(s.key) ? "display" : "graphics";
  return cloudCategory(short(s.key)) ?? "interface";
}

/**
 * The categories a tab stands for (its scope chips). A few rows live in another category:
 * Stats and the walk/crouch options are "interface", the voice keys are "audio".
 */
export const TAB_CATEGORIES: Record<TabId, Category[]> = {
  general: ["mouse", "interface"],
  controls: ["binds"],
  crosshair: ["crosshair"],
  video: ["display", "graphics"],
  audio: ["audio"],
};

// ---------- values ----------

const gkey = (s: SettingDef) => `[${s.section}]${s.key}`;
const kind = (s: SettingDef) => (s.type === "bool" ? "bool" : s.type === "string" ? "text" : "number");

export function readValue(data: CategoryData | undefined, s: SettingDef): unknown {
  if (!data) return undefined;
  if (s.store === "cloud") return cloudEntry(data, s.key)?.value;
  if (s.store === "riotIni") return iniParse(data.riotIni?.[s.key], kind(s));
  return iniParse(data.gameIni?.[gkey(s)], kind(s));
}

function coerce(s: SettingDef, v: unknown): unknown {
  if (s.type === "bool") return !!v;
  if (s.type === "int") return Math.round(Number(v));
  if (s.type === "float") return Number(v);
  return String(v ?? "");
}

/** `undefined` puts the game's default back. */
export function writeValue(data: CategoryData, s: SettingDef, v: unknown) {
  if (s.store === "cloud") {
    if (v === undefined) removeCloud(data, s.key);
    else setCloud(data, s.key, coerce(s, v), s.weak ? undefined : s.def);
    return;
  }
  if (s.store === "riotIni") {
    const map = (data.riotIni ??= {});
    const sure = !s.weak && s.def !== undefined && s.def !== null;
    if (v === undefined || (sure && sameValue(coerce(s, v), s.def))) delete map[s.key];
    else map[s.key] = iniText(coerce(s, v));
    return;
  }
  // GameUserSettings.ini always holds every key: write the value, keep followers in step
  if (v === undefined) {
    if (s.def === undefined || s.def === null) return;
    v = s.def;
  }
  const map = (data.gameIni ??= {});
  const old = map[gkey(s)];
  const text = like(old, coerce(s, v));
  map[gkey(s)] = text;
  for (const f of s.followers ?? []) {
    const k = `[${s.section}]${f}`;
    if (k in map) map[k] = text;
  }
}

/** Keeps the number format already in the file ("0.000000" stays six decimals). */
function like(old: string | undefined, v: unknown): string {
  if (typeof v === "number" && old) {
    const m = old.match(/\.(\d+)$/);
    if (m) return v.toFixed(m[1].length);
  }
  return iniText(v);
}

let covered: Set<string> | null = null;

/** Every key the tabs show, followers and crosshair data included. */
export function coveredKeys(): Set<string> {
  if (covered) return covered;
  covered = new Set(["EAresStringSettingName::SavedCrosshairProfileData"]);
  for (const tab of TABS)
    for (const sec of tab.sections)
      for (const s of sec.settings) {
        covered.add(s.store === "gameIni" ? gkey(s) : s.key);
        for (const f of s.followers ?? []) covered.add(`[${s.section}]${f}`);
      }
  return covered;
}

// ---------- keybinds ----------

export interface BindGroup {
  id: string;
  actions: string[];
}

export const BIND_GROUPS: BindGroup[] = BINDS.groups;

const DEFAULT_KEYS = new Map(BINDS.defaults.map((d) => [`${d.name}|${d.bindIndex}`, d.key]));

export function defaultKey(name: string, slot: number): string | undefined {
  return DEFAULT_KEYS.get(`${name}|${slot}`);
}
