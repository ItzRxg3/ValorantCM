// Readable rows for the values an apply would change (the `items` of preview_apply).
import type { ApplyChoice, Category, Change } from "./api";
import { TABS, defaultKey, type SettingDef } from "./catalog";
import { iniParse, sameValue } from "./draft";
import { actionLabel, formatValue, keyLabel, moveLabel, settingLabel, shortName, type Mapping } from "./labels";
import { i18n, num, t } from "../i18n/index.svelte";

export interface ChangeRow {
  key: string;
  label: string;
  /** null: nothing to show (a value too large to print) */
  from: string | null;
  to: string | null;
}

let defs: Map<string, SettingDef> | null = null;

function defOf(key: string): SettingDef | undefined {
  if (!defs) {
    defs = new Map();
    for (const tab of TABS)
      for (const sec of tab.sections)
        for (const s of sec.settings) defs.set(s.store === "gameIni" ? `[${s.section}]${s.key}` : s.key, s);
  }
  return defs.get(key);
}

const kindOf = (s: SettingDef) => (s.type === "bool" ? "bool" : s.type === "string" ? "text" : "number");

function shown(s: SettingDef | undefined, name: string, v: unknown): string {
  if (v === undefined && name === "MutedWords") return t("opts.none");
  if (v === undefined) {
    const opt = s?.options?.find((o) => o.value === null);
    if (opt) return opt.label.includes(".") ? t(opt.label) : opt.label;
    if (s && s.def !== undefined && s.def !== null) return shown(s, name, s.def);
    return t("tabs.gameDefault");
  }
  const opt = s?.options?.find((o) => o.value !== null && sameValue(o.value, v));
  if (opt) return opt.label.includes(".") ? t(opt.label) : opt.label;
  if (typeof v === "number" && s?.percent) {
    const n = (s.max ?? 1) <= 1 ? v : v / 100;
    return new Intl.NumberFormat(i18n.locale, { style: "percent", maximumFractionDigits: 1 }).format(n);
  }
  if (typeof v === "number" && s?.unit) return `${num(v)} ${t(`units.${s.unit}`)}`;
  return formatValue(name, v);
}

function setting(key: string, ini: boolean, c: Change): ChangeRow {
  const s = defOf(key);
  const name = key.startsWith("[") ? key.slice(key.indexOf("]") + 1) : shortName(key);
  const read = (v: unknown) => (ini && s && typeof v === "string" ? iniParse(v, kindOf(s)) : v);
  return {
    key: c.key,
    label: s?.label ? t(s.label) : settingLabel(name),
    from: shown(s, name, read(c.from)),
    to: shown(s, name, read(c.to)),
  };
}

function bind(c: Change): ChangeRow {
  const m = (c.to ?? c.from) as Mapping & { characterName?: string; scale?: number };
  const agent = m.characterName && m.characterName !== "None" ? m.characterName : "";
  const slot = m.bindIndex ?? 0;
  let label = typeof m.scale === "number" ? moveLabel(m.name, m.scale) : actionLabel(m.name);
  if (agent) label += ` · ${t("detail.agent", { name: agent })}`;
  if (slot > 0) label += t("detail.secondary");
  const key = (v: unknown) => {
    if (v) return keyLabel(v as Mapping);
    const def = agent ? undefined : defaultKey(m.name, slot);
    return def ? keyLabel({ name: m.name, key: def }) : t("tabs.gameDefault");
  };
  return { key: c.key, label, from: key(c.from), to: key(c.to) };
}

export function changeRow(c: Change): ChangeRow {
  const kind = c.key.slice(0, 2);
  const rest = c.key.slice(2);
  if (kind === "s:") return setting(rest, false, c);
  if (kind === "r:" || kind === "g:") return setting(rest, true, c);
  if (kind === "m:") return bind(c);
  return { key: c.key, label: settingLabel(rest), from: null, to: null };
}

// ---------- choosing changes (apply and sync dialogs) ----------

/** What the dialogs keep per category: ticked or not, and the values unticked inside it. */
export interface Choice {
  picked: Partial<Record<Category, boolean>>;
  /** `category|change key` → unticked */
  skip: Record<string, boolean>;
  mode: "replace" | "append";
  /** Adding crosshairs: profile index → unticked */
  profileSkip: Record<number, boolean>;
}

export const skipKey = (c: Category, key: string) => `${c}|${key}`;

/** The muted words row: personal, so it starts unticked and moves only when ticked. */
export const MUTED_ROW = "s:EAresStringSettingName::MutedWords";
export const optIn = (key: string) => key === MUTED_ROW;

export function skipped(choice: Choice, c: Category, key: string): boolean {
  return choice.skip[skipKey(c, key)] ?? optIn(key);
}

export function keptRows(choice: Choice, c: Category, rows: ChangeRow[] | undefined): ChangeRow[] {
  return (rows ?? []).filter((r) => !skipped(choice, c, r.key));
}

export function isPartial(choice: Choice, c: Category, rows: ChangeRow[] | undefined): boolean {
  return !!choice.picked[c] && keptRows(choice, c, rows).length < (rows?.length ?? 0);
}

/** "Add to mine" with every profile unticked: nothing would be added. */
export function addsNothing(choice: Choice, profileCount: number): boolean {
  if (!choice.picked.crosshair || choice.mode !== "append" || profileCount === 0) return false;
  return [...Array(profileCount).keys()].every((i) => choice.profileSkip[i]);
}

/** The extra part of an apply: values chosen one by one, crosshair profiles to add. */
export function choiceOf(
  choice: Choice,
  cats: Category[],
  rows: Partial<Record<Category, ChangeRow[]>>,
  profileCount: number,
): ApplyChoice {
  const out: ApplyChoice = {};
  for (const c of cats) {
    if (c === "crosshair" || !isPartial(choice, c, rows[c])) continue;
    (out.only ??= {})[c] = keptRows(choice, c, rows[c]).map((r) => r.key);
  }
  if (choice.picked.crosshair && choice.mode === "append") {
    const kept = [...Array(profileCount).keys()].filter((i) => !choice.profileSkip[i]);
    if (kept.length < profileCount) out.crosshairProfiles = kept;
  }
  if (choice.picked.interface && keptRows(choice, "interface", rows.interface).some((r) => optIn(r.key))) out.mutedWords = true;
  return out;
}
