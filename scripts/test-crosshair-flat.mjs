// Tests src/lib/crosshairFlat.ts (node 22+ runs the .ts directly): node scripts/test-crosshair-flat.mjs
// The fixture is shaped like a game-written config: the selected profile in SavedCrosshairProfileData
// is out of date and the flat keys hold what the game shows.
import assert from "node:assert/strict";
import { overlayFlat, syncFlat, DEFAULT_PROFILE } from "../src/lib/crosshairFlat.ts";

const profile = (name, offset, color) => {
  const p = structuredClone(DEFAULT_PROFILE);
  Object.assign(p.primary, { color, bHasOutline: false, outlineOpacity: 0, centerDotSize: 1, bFadeCrosshairWithFiringError: false });
  Object.assign(p.primary.innerLines, { lineThickness: 1, lineLength: 5, lineLengthVertical: 5, lineOffset: offset, opacity: 1, bShowShootingError: false, firingErrorScale: 0, movementErrorScale: 0 });
  Object.assign(p.primary.outerLines, { opacity: 0, bShowLines: false });
  p.profileName = name;
  return p;
};
const RED = { r: 255, g: 0, b: 0, a: 255 };
const S = (kind, name, value) => ({ settingEnum: `EAres${kind}SettingName::${name}`, value });
const fixture = () => {
  const data = { currentProfile: 1, profiles: [structuredClone({ ...DEFAULT_PROFILE, profileName: "Default" }), profile("Old name", 0, RED)] };
  return [
    S("Float", "CrosshairCenterDotSize", 1),
    S("Float", "CrosshairInnerLinesFiringErrorScale", 0),
    S("Float", "CrosshairInnerLinesLineLength", 5),
    S("Float", "CrosshairInnerLinesLineLengthVertical", 5),
    S("Float", "CrosshairInnerLinesLineOffset", 2),
    S("Float", "CrosshairInnerLinesLineThickness", 1),
    S("Float", "CrosshairInnerLinesMovementErrorScale", 0),
    S("Float", "CrosshairInnerLinesOpacity", 1),
    S("Float", "CrosshairOuterLinesOpacity", 0),
    S("Float", "CrosshairOutlineOpacity", 0),
    S("Bool", "CrosshairHasOutline", false),
    S("Bool", "CrosshairInnerLinesShowShootingError", false),
    S("Bool", "CrosshairOuterLinesShowLines", false),
    S("Bool", "FadeCrosshairWithFiringError", false),
    S("Bool", "TeamColorCrosshair", true),
    S("String", "CrosshairColor", "(R=255,G=0,B=0,A=255)"),
    S("String", "CrosshairProfileName", "Shown name"),
    S("String", "SavedCrosshairProfileData", JSON.stringify(data)),
  ];
};
const parse = (st) => JSON.parse(st.find((s) => s.settingEnum.endsWith("::SavedCrosshairProfileData")).value);
const flat = (st, name) => st.find((s) => s.settingEnum.endsWith("::" + name))?.value;

// overlay: the selected profile takes the flat values, nothing else changes
{
  const st = fixture();
  const d = parse(st);
  const before = structuredClone(d);
  overlayFlat(d, st);
  assert.equal(d.profiles[1].profileName, "Shown name");
  assert.equal(d.profiles[1].primary.innerLines.lineOffset, 2);
  before.profiles[1].profileName = "Shown name";
  before.profiles[1].primary.innerLines.lineOffset = 2;
  assert.deepEqual(d, before);
}

// a no-op sync keeps the flat keys exactly as the game wrote them
{
  const st = fixture();
  const d = parse(st);
  overlayFlat(d, st);
  const out = structuredClone(st);
  syncFlat(out, d);
  assert.deepEqual(out, st);
}

// an edit writes changed values and drops the ones back at their default, as the game does
{
  const st = fixture();
  const d = parse(st);
  overlayFlat(d, st);
  const p = d.profiles[1].primary;
  p.color = { r: 0, g: 255, b: 0, a: 255 };
  p.innerLines.lineOffset = 5;
  p.bHasOutline = true;
  p.outlineOpacity = 0.5;
  p.bDisplayCenterDot = true;
  syncFlat(st, d);
  assert.equal(flat(st, "CrosshairColor"), "(R=0,G=255,B=0,A=255)");
  assert.equal(flat(st, "CrosshairInnerLinesLineOffset"), 5);
  assert.equal(flat(st, "CrosshairHasOutline"), undefined);
  assert.equal(flat(st, "CrosshairOutlineOpacity"), undefined);
  assert.equal(flat(st, "CrosshairDisplayCenterDot"), true);
  assert.equal(flat(st, "TeamColorCrosshair"), true);
}

// selecting another profile puts that profile into the flat keys
{
  const st = fixture();
  const d = parse(st);
  overlayFlat(d, st);
  d.currentProfile = 0;
  syncFlat(st, d);
  const names = st.map((s) => s.settingEnum.split("::")[1]).filter((n) => n !== "SavedCrosshairProfileData" && n !== "TeamColorCrosshair");
  assert.deepEqual(names, ["CrosshairProfileName"]);
  assert.equal(flat(st, "CrosshairProfileName"), "Default");
}

// no flat keys at all: the profile list is left as it is
{
  const st = fixture().filter((s) => /SavedCrosshairProfileData|TeamColor/.test(s.settingEnum));
  const d = parse(st);
  const before = structuredClone(d);
  overlayFlat(d, st);
  assert.deepEqual(d, before);
}

console.log("crosshair flat keys: ok");
