// Editing a config in place: row descriptors over a CategoryData (a Svelte state proxy, so
// writes through `set`/`remove` re-render), crosshair profile edits, and key capture.
import type { CategoryData } from "./api";
import type { CrosshairData } from "./crosshair";
import { overlayFlat, syncFlat } from "./crosshairFlat";
import { settingLabel, shortName, type Mapping } from "./labels";
import { ta } from "../i18n/index.svelte";

export type Kind = "bool" | "number" | "int" | "select" | "volume" | "text";

export interface EditRow {
  key: string;
  label: string;
  kind: Kind;
  value: unknown;
  options?: string[];
  /** volume: 1 for 0..1 floats, 100 for 0..100 ints */
  max?: number;
  set(v: unknown): void;
  remove(): void;
}

const QUALITY = /^(Material|Texture|Detail|UI)Quality$/;
const CROSSHAIR_DATA = "SavedCrosshairProfileData";
const GUS = "[/Script/ShooterGame.ShooterGameUserSettings]";

/** Display keys the game keeps in step with the visible one. */
const FOLLOWERS: Record<string, string[]> = {
  ResolutionSizeX: ["LastUserConfirmedResolutionSizeX"],
  ResolutionSizeY: ["LastUserConfirmedResolutionSizeY"],
  FullscreenMode: ["LastConfirmedFullscreenMode", "PreferredFullscreenMode"],
  bShouldLetterbox: ["bLastConfirmedShouldLetterbox"],
};
const HIDDEN = new Set(Object.values(FOLLOWERS).flat());

/** Writes a number the way the original string was written ("144.000000" stays 6 decimals). */
function like(orig: string, n: number): string {
  const m = orig.match(/\.(\d+)$/);
  return m ? n.toFixed(m[1].length) : String(Math.round(n));
}

function iniRow(map: Record<string, string>, key: string, name: string, onSet?: (v: string) => void, onRemove?: () => void): EditRow {
  const raw = map[key];
  const write = (v: string) => {
    map[key] = v;
    onSet?.(v);
  };
  const base = {
    key,
    label: settingLabel(name),
    remove: () => {
      delete map[key];
      onRemove?.();
    },
  };
  if (raw === "True" || raw === "False") {
    return { ...base, kind: "bool", value: raw === "True", set: (v) => write(v ? "True" : "False") };
  }
  if ((QUALITY.test(name) || name === "FullscreenMode") && /^\d+$/.test(raw)) {
    const options = name === "FullscreenMode" ? ta("values.windowMode") : ta("values.quality");
    return { ...base, kind: "select", value: Number(raw), options, set: (v) => write(String(v)) };
  }
  if (/^-?\d+(\.\d+)?$/.test(raw)) {
    return {
      ...base,
      kind: raw.includes(".") ? "number" : "int",
      value: Number(raw),
      set: (v) => write(like(raw, Number(v))),
    };
  }
  return { ...base, kind: "text", value: raw, set: (v) => write(String(v)) };
}

/** Editable rows of a category (crosshair profiles and keybinds have their own editors). */
export function editRows(data: CategoryData): EditRow[] {
  const rows: EditRow[] = [];
  const settings = data.settings ?? [];
  for (const s of settings) {
    const name = shortName(s.settingEnum);
    if (name === CROSSHAIR_DATA) continue;
    const type = s.settingEnum.match(/^EAres(\w+?)SettingName/)?.[1];
    const base = {
      key: s.settingEnum,
      label: settingLabel(name),
      value: s.value,
      set: (v: unknown) => (s.value = v),
      remove: () => {
        const i = settings.indexOf(s);
        if (i >= 0) settings.splice(i, 1);
      },
    };
    if (type === "Bool") rows.push({ ...base, kind: "bool" });
    else if (/Volume$/.test(name) && (type === "Float" || type === "Int"))
      rows.push({ ...base, kind: "volume", max: type === "Int" ? 100 : 1 });
    else if (type === "Int" && QUALITY.test(name)) rows.push({ ...base, kind: "select", options: ta("values.quality") });
    else if (type === "Int") rows.push({ ...base, kind: "int" });
    else if (type === "Float") rows.push({ ...base, kind: "number" });
    else rows.push({ ...base, kind: "text" });
  }

  const riot = data.riotIni ?? {};
  for (const k of Object.keys(riot)) rows.push(iniRow(riot, k, shortName(k)));

  const game = data.gameIni ?? {};
  for (const k of Object.keys(game)) {
    const name = k.slice(k.indexOf("]") + 1);
    if (HIDDEN.has(name) && k.startsWith(GUS)) continue;
    const followers = k.startsWith(GUS) ? (FOLLOWERS[name] ?? []).map((f) => GUS + f) : [];
    rows.push(
      iniRow(
        game,
        k,
        name,
        (v) => followers.forEach((f) => f in game && (game[f] = v)),
        () => followers.forEach((f) => delete game[f]),
      ),
    );
  }
  return rows;
}

// ---------- crosshair ----------

function crosshairEntry(data: CategoryData) {
  return data.settings?.find((s) => shortName(s.settingEnum) === CROSSHAIR_DATA);
}

export function readCrosshair(data: CategoryData): CrosshairData | null {
  const e = crosshairEntry(data);
  if (!e || typeof e.value !== "string") return null;
  try {
    const d = JSON.parse(e.value) as CrosshairData;
    if (!Array.isArray(d.profiles)) return null;
    overlayFlat(d, data.settings);
    return d;
  } catch {
    return null;
  }
}

/**
 * Parses, lets `fn` change it, writes it back, then rewrites the flat keys from the selected
 * profile: the game draws the crosshair from those (see crosshairFlat.ts).
 */
export function updateCrosshair(data: CategoryData, fn: (d: CrosshairData) => void) {
  const e = crosshairEntry(data);
  const d = readCrosshair(data);
  if (!e || !d) return;
  fn(d);
  d.currentProfile = Math.min(Math.max(0, d.currentProfile), Math.max(0, d.profiles.length - 1));
  e.value = JSON.stringify(d);
  if (data.settings) syncFlat(data.settings, d);
}

export function deleteProfile(d: CrosshairData, i: number) {
  d.profiles.splice(i, 1);
  if (d.currentProfile > i) d.currentProfile--;
  else if (d.currentProfile === i) d.currentProfile = 0;
}

// ---------- keybinds ----------

export const bindId = (m: Mapping, i: number) => `${m.name}|${m.characterName ?? ""}|${m.bindIndex ?? 0}|${i}`;

const DIGITS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

const CODES: Record<string, string> = {
  Space: "SpaceBar",
  Enter: "Enter",
  NumpadEnter: "Enter",
  Tab: "Tab",
  Backspace: "BackSpace",
  CapsLock: "CapsLock",
  ShiftLeft: "LeftShift",
  ShiftRight: "RightShift",
  ControlLeft: "LeftControl",
  ControlRight: "RightControl",
  AltLeft: "LeftAlt",
  AltRight: "RightAlt",
  Backquote: "Tilde",
  Minus: "Hyphen",
  Equal: "Equals",
  BracketLeft: "LeftBracket",
  BracketRight: "RightBracket",
  Backslash: "Backslash",
  Semicolon: "Semicolon",
  Quote: "Apostrophe",
  Comma: "Comma",
  Period: "Period",
  Slash: "Slash",
  ArrowUp: "Up",
  ArrowDown: "Down",
  ArrowLeft: "Left",
  ArrowRight: "Right",
  Insert: "Insert",
  Delete: "Delete",
  Home: "Home",
  End: "End",
  PageUp: "PageUp",
  PageDown: "PageDown",
  NumpadMultiply: "Multiply",
  NumpadAdd: "Add",
  NumpadSubtract: "Subtract",
  NumpadDecimal: "Decimal",
  NumpadDivide: "Divide",
};

/** Unreal key name for a keyboard event, as VALORANT stores it in keybinds. */
export function ueKeyFromKeyboard(e: KeyboardEvent): string | null {
  const c = e.code;
  if (/^Key[A-Z]$/.test(c)) return c.slice(3);
  if (/^Digit\d$/.test(c)) return DIGITS[Number(c[5])];
  if (/^Numpad\d$/.test(c)) return `NumPad${DIGITS[Number(c[6])]}`;
  if (/^F([1-9]|1[0-2])$/.test(c)) return c;
  if (CODES[c]) return CODES[c];
  // synthetic input (macro tools, remote desktop) can come without a scan code: fall back to the virtual key
  const vk = e.keyCode;
  if (vk >= 0x41 && vk <= 0x5a) return String.fromCharCode(vk);
  if (vk >= 0x30 && vk <= 0x39) return DIGITS[vk - 0x30];
  if (vk >= 0x70 && vk <= 0x7b) return `F${vk - 0x6f}`;
  return null;
}

const MOUSE = ["LeftMouseButton", "MiddleMouseButton", "RightMouseButton", "ThumbMouseButton", "ThumbMouseButton2"];

export function ueKeyFromMouse(e: MouseEvent): string | null {
  return MOUSE[e.button] ?? null;
}

export function ueKeyFromWheel(e: WheelEvent): string | null {
  if (e.deltaY < 0) return "MouseScrollUp";
  if (e.deltaY > 0) return "MouseScrollDown";
  return null;
}
