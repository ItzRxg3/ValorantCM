import { i18n } from "../i18n/index.svelte";

const cache = new Map<string, Intl.DateTimeFormat>();

function fmt(kind: "short" | "long"): Intl.DateTimeFormat {
  const key = `${i18n.locale}:${kind}`;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat(
      i18n.locale,
      kind === "short"
        ? { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }
        : { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" },
    );
    cache.set(key, f);
  }
  return f;
}

export const shortDate = (ms: number) => fmt("short").format(ms);
export const longDate = (ms: number) => fmt("long").format(ms);
