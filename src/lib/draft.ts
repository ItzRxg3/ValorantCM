// Reading and changing values of a config the way the game stores them: cloud settings and the
// local RiotUserSettings.ini keep only values that differ from the default, so setting a value
// back to its default removes it.
import type { Category, CategoryData, Config, Setting } from "./api";

/** JSON with sorted keys and order-insensitive setting/keybind lists, for "did anything change". */
export function canonical(v: unknown): string {
  return JSON.stringify(normalize(v));
}

function sortKey(e: unknown): string {
  if (e && typeof e === "object") {
    const o = e as Record<string, unknown>;
    if (typeof o.settingEnum === "string") return o.settingEnum;
    if (typeof o.name === "string") return `${o.characterName ?? ""}|${o.name}|${o.bindIndex ?? 0}|${o.key ?? ""}`;
  }
  return JSON.stringify(e);
}

function normalize(v: unknown): unknown {
  if (Array.isArray(v)) {
    const items = v.map(normalize);
    const keyed = v.every((e) => e && typeof e === "object" && ("settingEnum" in e || ("name" in e && "key" in e)));
    return keyed ? items.map((e, i) => [sortKey(v[i]), e] as const).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([, e]) => e) : items;
  }
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(o)
        .sort()
        .filter((k) => o[k] !== undefined)
        .map((k) => [k, normalize(o[k])]),
    );
  }
  return v;
}

export function sameContent(a: Config, b: Config): boolean {
  return canonical(a.categories) === canonical(b.categories);
}

/** Numbers within float noise (the game keeps 32-bit floats) count as equal. */
export function sameValue(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-4;
  return a === b;
}

// ---------- cloud ----------

export function cloudEntry(data: CategoryData | undefined, key: string): Setting | undefined {
  return data?.settings?.find((s) => s.settingEnum === key);
}

/** Sets a cloud value; `def` known and equal → the entry is removed, as the game does. */
export function setCloud(data: CategoryData, key: string, value: unknown, def?: unknown) {
  data.settings ??= [];
  const i = data.settings.findIndex((s) => s.settingEnum === key);
  if (def !== undefined && def !== null && sameValue(value, def)) {
    if (i >= 0) data.settings.splice(i, 1);
  } else if (i >= 0) {
    data.settings[i].value = value;
  } else {
    data.settings.push({ settingEnum: key, value });
  }
}

export function removeCloud(data: CategoryData, key: string) {
  const i = data.settings?.findIndex((s) => s.settingEnum === key) ?? -1;
  if (i >= 0) data.settings!.splice(i, 1);
}

// ---------- ini ----------

/** "True"/"False" and numbers as text, the way the game writes them. */
export function iniText(value: unknown): string {
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "number") return Number.isInteger(value) ? String(value) : String(Math.round(value * 1e6) / 1e6);
  return String(value);
}

export function iniParse(raw: string | undefined, kind: "bool" | "number" | "text"): unknown {
  if (raw === undefined) return undefined;
  if (kind === "bool") return raw === "True" || raw === "true" || raw === "1";
  if (kind === "number") {
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  }
  return raw;
}

export function setIni(map: Record<string, string>, key: string, value: unknown, def?: unknown) {
  if (def !== undefined && def !== null && sameValue(value, def)) delete map[key];
  else map[key] = iniText(value);
}

// ---------- categories ----------

export function ensureCategory(d: Config, cat: Category): CategoryData {
  return (d.categories[cat] ??= {});
}
