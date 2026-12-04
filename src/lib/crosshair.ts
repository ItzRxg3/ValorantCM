import type { Config } from "./api";
import { overlayFlat } from "./crosshairFlat";

export interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface LineSet {
  lineThickness: number;
  lineLength: number;
  lineLengthVertical: number;
  lineOffset: number;
  bAllowVertScaling: boolean;
  opacity: number;
  bShowLines: boolean;
}

export interface CrosshairSet {
  color: RGBA;
  colorCustom: RGBA;
  bUseCustomColor: boolean;
  bHasOutline: boolean;
  outlineThickness: number;
  outlineColor: RGBA;
  outlineOpacity: number;
  centerDotSize: number;
  centerDotOpacity: number;
  bDisplayCenterDot: boolean;
  bHideCrosshair: boolean;
  innerLines: LineSet;
  outerLines: LineSet;
}

export interface Profile {
  profileName: string;
  primary: CrosshairSet;
}

export interface CrosshairData {
  currentProfile: number;
  profiles: Profile[];
}

export function crosshairData(cfg: Config): CrosshairData | null {
  const s = cfg.categories.crosshair?.settings?.find((e) => e.settingEnum.endsWith("::SavedCrosshairProfileData"));
  if (!s || typeof s.value !== "string") return null;
  try {
    const d = JSON.parse(s.value);
    if (!Array.isArray(d?.profiles)) return null;
    overlayFlat(d as CrosshairData, cfg.categories.crosshair?.settings);
    return d as CrosshairData;
  } catch {
    return null;
  }
}

export function currentProfile(cfg: Config): Profile | null {
  const d = crosshairData(cfg);
  if (!d) return null;
  return d.profiles[d.currentProfile] ?? d.profiles[0] ?? null;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  opacity: number;
}

const css = (c: RGBA | undefined) => (c ? `rgb(${c.r} ${c.g} ${c.b})` : "rgb(255 255 255)");

/** Crosshair geometry in game pixels, centred on (0, 0). An approximation of the in-game look. */
export function shapes(s: CrosshairSet | undefined): Rect[] {
  if (!s || s.bHideCrosshair) return [];
  const color = s.bUseCustomColor ? s.colorCustom : s.color;
  const alpha = (color?.a ?? 255) / 255;
  const parts: Omit<Rect, "fill">[] = [];

  for (const l of [s.outerLines, s.innerLines]) {
    if (!l?.bShowLines || l.opacity <= 0 || l.lineLength <= 0 || l.lineThickness <= 0) continue;
    const t = l.lineThickness;
    const len = l.lineLength;
    const lenV = l.bAllowVertScaling ? l.lineLengthVertical : l.lineLength;
    const o = l.lineOffset;
    const opacity = l.opacity;
    parts.push(
      { x: o, y: -t / 2, w: len, h: t, opacity },
      { x: -o - len, y: -t / 2, w: len, h: t, opacity },
      { x: -t / 2, y: -o - lenV, w: t, h: lenV, opacity },
      { x: -t / 2, y: o, w: t, h: lenV, opacity },
    );
  }
  if (s.bDisplayCenterDot && s.centerDotSize > 0 && s.centerDotOpacity > 0) {
    const d = s.centerDotSize;
    parts.push({ x: -d / 2, y: -d / 2, w: d, h: d, opacity: s.centerDotOpacity });
  }

  const out: Rect[] = [];
  if (s.bHasOutline && s.outlineThickness > 0 && s.outlineOpacity > 0) {
    const k = s.outlineThickness;
    for (const p of parts) {
      out.push({ x: p.x - k, y: p.y - k, w: p.w + 2 * k, h: p.h + 2 * k, fill: css(s.outlineColor), opacity: s.outlineOpacity });
    }
  }
  for (const p of parts) out.push({ ...p, fill: css(color), opacity: p.opacity * alpha });
  return out;
}
