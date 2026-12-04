// The game draws the selected crosshair from the legacy flat keys (CrosshairColor,
// CrosshairInnerLinesLineOffset, ...), not from SavedCrosshairProfileData. With the profile list
// edited and the flat keys left alone, VALORANT 13.11 kept showing the old crosshair; with both
// edited it showed the new one (checked in game 2026-12-04).
// The flat keys are a delta against the default crosshair: a key the game leaves out means the
// default value below. The defaults are a profile the game itself created.
import type { Setting } from "./api";
import type { CrosshairData, RGBA } from "./crosshair";
import FLAT_JSON from "./crosshairFlat.json" with { type: "json" };

type Kind = "Bool" | "Float" | "String";

/** [flat key, stored type, path in a profile]. Shared with the Rust side, which reads the same file. */
const FLAT = FLAT_JSON.keys as [string, Kind, string][];
const NAME_KEY = "CrosshairProfileName";

const W: RGBA = { r: 255, g: 255, b: 255, a: 255 };
const BLACK: RGBA = { r: 0, g: 0, b: 0, a: 255 };
const lines = (thickness: number, length: number, offset: number, opacity: number, movement: boolean) => ({
  lineThickness: thickness, lineLength: length, lineLengthVertical: length, lineOffset: offset,
  bAllowVertScaling: false, bShowMovementError: movement, bShowShootingError: true, bShowMinError: true,
  opacity, bShowLines: true, firingErrorScale: 1, movementErrorScale: 1,
});
const set = (fade: boolean) => ({
  color: W, colorCustom: W, bUseCustomColor: false, bHasOutline: true, outlineThickness: 1, outlineColor: BLACK,
  outlineOpacity: 0.5, centerDotSize: 2, centerDotOpacity: 1, bDisplayCenterDot: false,
  bFadeCrosshairWithFiringError: fade, innerLines: lines(2, 6, 3, 0.8, false), outerLines: lines(2, 2, 10, 0.35, true),
});
/** The default crosshair, as the game writes a new profile (13.11). */
export const DEFAULT_PROFILE = {
  primary: set(true),
  aDS: set(false),
  sniper: { centerDotColor: { r: 255, g: 0, b: 0, a: 255 }, centerDotColorCustom: W, centerDotSize: 1, centerDotOpacity: 0.75,
    bDisplayCenterDot: true, bUseCustomCenterDotColor: false },
  bUsePrimaryCrosshairForADS: true,
  bUseCustomCrosshairOnAllPrimary: false,
  bUseAdvancedOptions: false,
};

const enumOf = (kind: Kind, name: string) => `EAres${kind}SettingName::${name}`;
const shortOf = (e: string) => e.slice(e.lastIndexOf("::") + 2);

function get(o: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((x, k) => (x && typeof x === "object" ? (x as Record<string, unknown>)[k] : undefined), o);
}

function put(o: Record<string, unknown>, path: string, v: unknown) {
  const ks = path.split(".");
  let x = o;
  for (const k of ks.slice(0, -1)) {
    if (!x[k] || typeof x[k] !== "object") x[k] = {};
    x = x[k] as Record<string, unknown>;
  }
  x[ks[ks.length - 1]] = v;
}

const isRgba = (v: unknown): v is RGBA => !!v && typeof v === "object" && "r" in v && "g" in v && "b" in v;
const toFlat = (c: RGBA) => `(R=${Math.round(c.r)},G=${Math.round(c.g)},B=${Math.round(c.b)},A=${Math.round(c.a ?? 255)})`;
function fromFlat(s: unknown): RGBA | undefined {
  const m = typeof s === "string" && s.match(/R=(\d+),G=(\d+),B=(\d+),A=(\d+)/);
  return m ? { r: +m[1], g: +m[2], b: +m[3], a: +m[4] } : undefined;
}

function same(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-4;
  if (isRgba(a) && isRgba(b)) return a.r === b.r && a.g === b.g && a.b === b.b && (a.a ?? 255) === (b.a ?? 255);
  return a === b;
}

/**
 * Puts what the game shows into the selected profile: the value of each flat key the config holds.
 * Absent keys are left to the profile: in game-written files they already agree with it. The ADS
 * and sniper keys are written too (CrosshairADSColor, CrosshairSniperCenterDotSize, ... checked in game).
 */
export function overlayFlat(d: CrosshairData, settings: Setting[] | undefined) {
  const p = d.profiles[d.currentProfile] as unknown as Record<string, unknown> | undefined;
  if (!p || !settings) return;
  const stored = new Map(settings.map((s) => [shortOf(s.settingEnum), s.value]));
  for (const [name, kind, path] of FLAT) {
    if (!stored.has(name)) continue;
    let v = stored.get(name);
    if (kind === "String") v = isRgba(v) ? v : fromFlat(v);
    else if (kind === "Bool") v = typeof v === "string" ? v.toLowerCase() === "true" : v;
    else if (typeof v === "string") v = Number(v);
    if (v === undefined || (kind === "Float" && !Number.isFinite(v as number))) continue;
    if (!same(get(p, path), v)) put(p, path, v);
  }
  const name = stored.get(NAME_KEY);
  if (typeof name === "string" && name) p.profileName = name;
}

/** Rewrites the flat keys from the selected profile: default values are left out, as the game does. */
export function syncFlat(settings: Setting[], d: CrosshairData) {
  const p = d.profiles[d.currentProfile];
  if (!p) return;
  const upsert = (kind: Kind, name: string, value: unknown) => {
    const e = settings.find((s) => shortOf(s.settingEnum) === name);
    if (e) e.value = value;
    else settings.push({ settingEnum: enumOf(kind, name), value });
  };
  const drop = (name: string) => {
    const i = settings.findIndex((s) => shortOf(s.settingEnum) === name);
    if (i >= 0) settings.splice(i, 1);
  };
  for (const [name, kind, path] of FLAT) {
    const v = get(p, path);
    if (v === undefined || same(v, get(DEFAULT_PROFILE, path))) drop(name);
    else upsert(kind, name, kind === "String" ? (isRgba(v) ? toFlat(v) : String(v)) : v);
  }
  if (p.profileName) upsert("String", NAME_KEY, p.profileName);
}
