import { setLanguage } from "../i18n/index.svelte";

export const THEMES = ["system", "graphite", "amoled", "light", "midnight", "dusk", "forest", "crimson", "contrast"] as const;
export type Theme = (typeof THEMES)[number];
export type Motion = "full" | "reduced";

const KEY_THEME = "vcm.theme";
const KEY_MOTION = "vcm.motion";

function read<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

class Prefs {
  theme = $state<Theme>("system");
  motion = $state<Motion>("full");
  /** Windows "Show animations" off. */
  osReduced = $state(false);
}

export const prefs = new Prefs();

const lightQuery = matchMedia("(prefers-color-scheme: light)");
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");

export function reduced(): boolean {
  return prefs.motion === "reduced" || prefs.osReduced;
}

/** Animation length that respects the motion setting. */
export function dur(ms: number): number {
  return reduced() ? 0 : ms;
}

/** Cross-fade the whole window while `fn` changes it (theme, language). */
export function withTransition(fn: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (reduced() || !doc.startViewTransition) fn();
  else doc.startViewTransition(fn);
}

/** The concrete palette a theme setting resolves to. */
export function resolvedTheme(theme: Theme = prefs.theme): Exclude<Theme, "system"> {
  if (theme !== "system") return theme;
  return lightQuery.matches ? "light" : "graphite";
}

function applyTheme() {
  document.documentElement.dataset.theme = resolvedTheme();
}

function applyMotion() {
  document.documentElement.dataset.motion = reduced() ? "reduced" : "full";
}

export function setTheme(theme: Theme) {
  write(KEY_THEME, theme);
  withTransition(() => {
    prefs.theme = theme;
    applyTheme();
  });
}

export function setMotion(motion: Motion) {
  write(KEY_MOTION, motion);
  prefs.motion = motion;
  applyMotion();
}

export function changeLanguage(pref: string) {
  return setLanguage(pref, withTransition);
}

export function initPrefs() {
  prefs.theme = read(KEY_THEME, THEMES, "system");
  prefs.motion = read(KEY_MOTION, ["full", "reduced"] as const, "full");
  prefs.osReduced = motionQuery.matches;
  applyTheme();
  applyMotion();
  lightQuery.addEventListener("change", () => prefs.theme === "system" && withTransition(applyTheme));
  motionQuery.addEventListener("change", () => {
    prefs.osReduced = motionQuery.matches;
    applyMotion();
  });
}
