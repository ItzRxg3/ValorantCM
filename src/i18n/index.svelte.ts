import en from "./locales/en.json";

type Dict = { [key: string]: unknown };
type Params = Record<string, string | number>;

export interface LocaleInfo {
  code: string;
  /** Name in the language itself. */
  name: string;
  rtl?: boolean;
}

/** Every bundled translation. en.json is the source of truth; scripts/check-locales.mjs validates the rest. */
export const LOCALES: LocaleInfo[] = [
  { code: "en", name: "English" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "de", name: "Deutsch" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
  { code: "pt-BR", name: "Português (Brasil)" },
  { code: "it", name: "Italiano" },
  { code: "pl", name: "Polski" },
  { code: "nl", name: "Nederlands" },
  { code: "cs", name: "Čeština" },
  { code: "ro", name: "Română" },
  { code: "hu", name: "Magyar" },
  { code: "sv", name: "Svenska" },
  { code: "el", name: "Ελληνικά" },
  { code: "tr", name: "Türkçe" },
  { code: "ar", name: "العربية", rtl: true },
  { code: "hi", name: "हिन्दी" },
  { code: "id", name: "Bahasa Indonesia" },
  { code: "fil", name: "Filipino" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "th", name: "ไทย" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "zh-CN", name: "简体中文" },
  { code: "zh-TW", name: "繁體中文" },
];

const loaders = import.meta.glob<{ default: Dict }>("./locales/*.json");
const loaded: Record<string, Dict> = { en: en as Dict };
const PREF_KEY = "vcm.lang";

class I18n {
  /** "system" or a locale code. */
  pref = $state("system");
  /** The locale in use. */
  locale = $state("en");
  dict = $state.raw<Dict>(en as Dict);
}

export const i18n = new I18n();

/** Best bundled match for the OS / WebView language list, English if none. */
export function systemLocale(): string {
  const codes = LOCALES.map((l) => l.code);
  for (const raw of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const tag = raw.toLowerCase();
    const exact = codes.find((c) => c.toLowerCase() === tag);
    if (exact) return exact;
    const base = tag.split("-")[0];
    if (base === "zh") return /-(tw|hk|mo)|hant/.test(tag) ? "zh-TW" : "zh-CN";
    if (base === "pt") return "pt-BR";
    if (base === "tl") return "fil";
    const byBase = codes.find((c) => c.split("-")[0].toLowerCase() === base);
    if (byBase) return byBase;
  }
  return "en";
}

async function dictFor(code: string): Promise<Dict> {
  if (loaded[code]) return loaded[code];
  const load = loaders[`./locales/${code}.json`];
  if (!load) return loaded.en;
  loaded[code] = (await load()).default;
  return loaded[code];
}

function resolve(pref: string): string {
  return pref !== "system" && LOCALES.some((l) => l.code === pref) ? pref : systemLocale();
}

/** Switch language. `swap` lets the caller wrap the visual change (e.g. in a view transition). */
export async function setLanguage(pref: string, swap: (fn: () => void) => void = (fn) => fn()) {
  const code = resolve(pref);
  const dict = await dictFor(code);
  try {
    localStorage.setItem(PREF_KEY, pref);
  } catch {
    /* storage unavailable: keep for this session */
  }
  swap(() => {
    i18n.pref = pref;
    i18n.locale = code;
    i18n.dict = dict;
    const root = document.documentElement;
    root.lang = code;
    root.dir = LOCALES.find((l) => l.code === code)?.rtl ? "rtl" : "ltr";
  });
}

export async function initI18n() {
  let pref = "system";
  try {
    pref = localStorage.getItem(PREF_KEY) ?? "system";
  } catch {
    /* ignore */
  }
  await setLanguage(pref);
}

function lookup(dict: Dict, path: string[]): unknown {
  let node: unknown = dict;
  for (const k of path) {
    if (!node || typeof node !== "object") return undefined;
    node = (node as Dict)[k];
  }
  return node;
}

/** The value at `path` in the current language, falling back to English. */
function raw(path: string[]): unknown {
  return lookup(i18n.dict, path) ?? lookup(loaded.en, path);
}

function fill(s: string, params?: Params): string {
  if (!params) return s;
  return s.replace(/\{(\w+)\}/g, (m, k) => (params[k] === undefined ? m : String(params[k])));
}

export function has(key: string): boolean {
  return typeof raw(key.split(".")) === "string";
}

/** t("detail.apply"), t("configs.saved", { name }) */
export function t(key: string, params?: Params): string {
  const v = raw(key.split("."));
  return typeof v === "string" ? fill(v, params) : key;
}

/** Plural-aware: tp("plural.changes", 5) → "5 changes" */
export function tp(key: string, n: number, params?: Params): string {
  const forms = raw(key.split(".")) as Record<string, string> | undefined;
  if (!forms) return String(n);
  const cat = new Intl.PluralRules(i18n.locale).select(n);
  const s = forms[cat] ?? forms.other ?? Object.values(forms)[0];
  return fill(s, { ...params, n: num(n) });
}

/** Arrays such as values.quality */
export function ta(key: string): string[] {
  const v = raw(key.split("."));
  return Array.isArray(v) ? (v as string[]) : [];
}

/** A label from a flat group whose keys may contain dots (settingNames["sg.ShadowQuality"]). */
export function tg(group: string, name: string): string | undefined {
  const g = (i18n.dict[group] ?? loaded.en[group]) as Dict | undefined;
  const v = g?.[name] ?? (loaded.en[group] as Dict | undefined)?.[name];
  return typeof v === "string" ? v : undefined;
}

export function num(n: number, digits = 4): string {
  return new Intl.NumberFormat(i18n.locale, { maximumFractionDigits: digits }).format(n);
}

/** Translate a backend message: `{"code":"gameRunning","params":{…}}` or plain text. */
export function message(s: string): string {
  if (!s.startsWith('{"code"')) return s;
  try {
    const m = JSON.parse(s) as { code: string; params?: Params };
    const key = `errors.${m.code}`;
    return has(key) ? t(key, m.params) : m.code;
  } catch {
    return s;
  }
}
