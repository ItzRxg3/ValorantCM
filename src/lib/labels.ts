import type { Category, CategoryData, Config } from "./api";
import { i18n, num as fmtNum, t, ta, tg } from "../i18n/index.svelte";

export const CATEGORY_ORDER: Category[] = ["crosshair", "mouse", "binds", "audio", "interface", "graphics", "display"];

const LOCAL: Category[] = ["graphics", "display"];

export const isLocal = (c: Category) => LOCAL.includes(c);
export const catTitle = (c: Category) => t(`categories.${c}.title`);
export const catHint = (c: Category) => t(`categories.${c}.hint`);

export function presentCategories(cfg: Config): Category[] {
  return CATEGORY_ORDER.filter((c) => cfg.categories[c]);
}

export function shortName(settingEnum: string): string {
  const i = settingEnum.lastIndexOf("::");
  return i >= 0 ? settingEnum.slice(i + 2) : settingEnum;
}

function humanize(name: string): string {
  const words = name
    .replace(/^b(?=[A-Z])/, "")
    .replace(/_/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .trim()
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function settingLabel(name: string): string {
  return tg("settingNames", name) ?? humanize(name);
}

export function formatValue(name: string, value: unknown): string {
  if (name === "MutedWords") return mutedWords(value);
  const raw = typeof value === "string" ? value.replace(/^"(.*)"$/, "$1") : value;
  if (raw === true || raw === "True") return t("common.on");
  if (raw === false || raw === "False") return t("common.off");
  const num = typeof raw === "number" ? raw : typeof raw === "string" && /^-?\d+(\.\d+)?$/.test(raw) ? Number(raw) : null;
  if (num !== null) {
    if (/^(Material|Texture|Detail|UI)Quality$/.test(name)) return ta("values.quality")[num] ?? String(num);
    if (/Volume$/.test(name))
      return new Intl.NumberFormat(i18n.locale, { style: "percent" }).format(Math.round(num > 1 ? num : num * 100) / 100);
    if (name === "FullscreenMode") return ta("values.windowMode")[num] ?? String(num);
    if (name === "FrameRateLimit" && num === 0) return t("values.noLimit");
    return fmtNum(num);
  }
  return String(raw ?? "");
}

/** Muted words are stored as a JSON list in a string: `["word","other"]`. */
function mutedWords(value: unknown): string {
  let list: unknown = value;
  try {
    if (typeof value === "string") list = JSON.parse(value);
  } catch {
    return String(value);
  }
  if (!Array.isArray(list)) return String(value ?? "");
  return list.length ? list.join(", ") : t("opts.none");
}

export function volumeOf(name: string, value: unknown): number | null {
  if (!/Volume$/.test(name) || typeof value !== "number") return null;
  return Math.max(0, Math.min(1, value > 1 ? value / 100 : value));
}

export interface Row {
  key: string;
  name: string;
  label: string;
  value: string;
  meter: number | null;
}

/** Generic rows for a category (everything except crosshair profile data and keybinds). */
export function rowsOf(data: CategoryData): Row[] {
  const rows: Row[] = [];
  for (const s of data.settings ?? []) {
    const n = shortName(s.settingEnum);
    if (n === "SavedCrosshairProfileData") continue;
    rows.push({ key: s.settingEnum, name: n, label: settingLabel(n), value: formatValue(n, s.value), meter: volumeOf(n, s.value) });
  }
  for (const [k, v] of Object.entries(data.riotIni ?? {})) {
    const n = shortName(k);
    rows.push({ key: k, name: n, label: settingLabel(n), value: formatValue(n, v), meter: null });
  }
  for (const [k, v] of Object.entries(data.gameIni ?? {})) {
    const n = k.slice(k.indexOf("]") + 1);
    if (/Resolution|LastConfirmed|LastUserConfirmed|PreferredFullscreenMode/.test(n)) continue;
    rows.push({ key: k, name: n, label: settingLabel(n), value: formatValue(n, v), meter: null });
  }
  return rows.sort((a, b) => (a.meter === null ? 1 : 0) - (b.meter === null ? 1 : 0));
}

const GUS = "[/Script/ShooterGame.ShooterGameUserSettings]";

export function resolutionOf(data: CategoryData): string | null {
  const x = data.gameIni?.[`${GUS}ResolutionSizeX`];
  const y = data.gameIni?.[`${GUS}ResolutionSizeY`];
  return x && y ? `${x} × ${y}` : null;
}

export function sensitivityOf(cfg: Config): string | null {
  const s = cfg.categories.mouse?.settings?.find((e) => shortName(e.settingEnum) === "MouseSensitivity");
  return s && typeof s.value === "number" ? fmtNum(s.value) : null;
}

// ---------- keybinds ----------

export function actionLabel(name: string): string {
  return tg("actions", name) ?? humanize(name);
}

/** A movement axis direction (MoveForward with scale 1 is "Move forward", -1 "Move back"). */
export function moveLabel(name: string, scale: number): string {
  return tg("moves", `${name}${scale < 0 ? "-" : "+"}`) ?? actionLabel(name);
}

/** Language-neutral key names; translated ones (mouse buttons, Space, unbound) live in the locale files. */
const KEY_LABELS: Record<string, string> = {
  LeftShift: "L Shift",
  RightShift: "R Shift",
  LeftControl: "L Ctrl",
  RightControl: "R Ctrl",
  LeftAlt: "L Alt",
  RightAlt: "R Alt",
  CapsLock: "Caps Lock",
  BackSpace: "Backspace",
  Escape: "Esc",
  Tilde: "~",
  One: "1", Two: "2", Three: "3", Four: "4", Five: "5", Six: "6", Seven: "7", Eight: "8", Nine: "9", Zero: "0",
};

export interface Mapping {
  name: string;
  characterName?: string;
  bindIndex?: number;
  key: string;
  shift?: boolean;
  ctrl?: boolean;
  alt?: boolean;
}

export function keyLabel(m: Mapping): string {
  const mods = [m.ctrl && "Ctrl", m.shift && "Shift", m.alt && "Alt"].filter(Boolean);
  const k = tg("keys", m.key) ?? KEY_LABELS[m.key] ?? m.key;
  return [...mods, k].join(" + ");
}

export function mappingsOf(data: CategoryData | undefined): Mapping[] {
  const list = data?.extra?.actionMappings;
  return Array.isArray(list) ? (list as Mapping[]) : [];
}

/** Keybinds grouped by agent ("" = general), general first. */
export function groupBinds(list: Mapping[]): [string, Mapping[]][] {
  const groups = new Map<string, Mapping[]>();
  for (const m of list) {
    const g = m.characterName && m.characterName !== "None" ? m.characterName : "";
    groups.set(g, [...(groups.get(g) ?? []), m]);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}
