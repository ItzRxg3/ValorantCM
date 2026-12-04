"""Builds src/lib/catalog.data.ts and the en/ru strings of the editor tabs from the settings
research in research/settings/catalog.json. Labels live in catalog_labels.py.
Run: python scripts/gen-catalog.py  (then translate new keys into the other locales)."""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catalog_labels import SETTINGS, SECTIONS, OPTS, ACTIONS, MOVES, EXTRA_UI

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cat = json.load(open(f"{ROOT}/research/settings/catalog.json", encoding="utf-8"))

OPT_KEYS = {
 "Red (Default)": "red", "Yellow (Deuteranopia)": "yellowDeut", "Yellow (Protanopia)": "yellowProt", "Purple (Tritanopia)": "purpleTrit",
 "Rotate": "rotate", "Fixed": "fixed", "Always the Same": "alwaysSame", "Based On Side": "bySide",
 "Always": "always", "Only in Buy Phase": "buyPhase", "Never": "never", "Right": "right", "Left": "left",
 "Run": "run", "Walk": "walk", "Toggle": "toggle", "Hold": "hold", "Cycle": "cycle",
 "Most Recently Equipped": "recent", "Strongest": "strongest",
 "Fullscreen": "fullscreen", "Windowed Fullscreen": "windowedFullscreen", "Windowed": "windowed",
 "Letterbox": "letterbox", "Fill": "fill", "Off": "off", "On": "on", "On + Boost": "onBoost",
 "Low": "low", "Med": "medium", "High": "high", "None": "none",
 "Hide": "hide", "Text Only": "textOnly", "Graph Only": "graphOnly", "Show Both": "textAndGraph",
 "Show Text": "textOnly", "Show Graph": "graphOnly",
 "Performance": "performance", "Performance Detailed": "performanceDetailed",
 "General": "general", "Input": "input", "Input Detailed": "inputDetailed", "Network": "network", "Network Detailed": "networkDetailed",
 "Automatic": "automatic", "Push to Talk": "pushToTalk",
 "Minimum": "minimum", "Moderate": "moderate", "Maximum": "maximum",
 "Auto Detect": "autoDetect", "Stereo": "stereo", "Mono": "mono",
}
LITERAL = {"MSAA 2x", "MSAA 4x", "FXAA", "1x", "2x", "4x", "8x", "16x"}

def short(key):
    return key.split("::")[-1]

def typ(key, store):
    if store != "gameIni" and "::" in key:
        p = key.split("::")[0]
        return {"EAresBoolSettingName": "bool", "EAresIntSettingName": "int", "EAresFloatSettingName": "float", "EAresStringSettingName": "string"}[p]
    if key.startswith("b"): return "bool"
    if key == "FrameRateLimit": return "float"
    return "int"

FOLLOW = {
 "ResolutionSizeX": ["LastUserConfirmedResolutionSizeX"], "ResolutionSizeY": ["LastUserConfirmedResolutionSizeY"],
 "FullscreenMode": ["LastConfirmedFullscreenMode", "PreferredFullscreenMode"], "bShouldLetterbox": ["bLastConfirmedShouldLetterbox"],
}
RANGES = {  # min, max, step, extra
 "MaxFramerateOnBattery": (1, 1000, 1), "MaxFramerateInMenu": (1, 1000, 1), "MaxFramerateInBackground": (1, 1000, 1), "MaxFramerateAlways": (1, 1000, 1),
 "ResolutionSizeX": (640, 7680, 1), "ResolutionSizeY": (480, 4320, 1),
 "MinimapSize": (0.1, 2, 0.01), "MinimapZoom": (0.1, 2, 0.01),
}
missing = []

def setting(x):
    st = x["store"]
    section = None
    if st.startswith("gameIni:"):
        section = st.split(":", 1)[1]; st = "gameIni"
    k = x["key"]
    d = {"key": k, "store": st}
    if section: d["section"] = section
    d["type"] = typ(k, st)
    ctl = x["control"]
    if short(k) in ("PushToTalkKey", "TeamPushToTalkKey"): ctl = "key"
    d["control"] = ctl
    if x.get("options"):
        opts = []
        for o in x["options"]:
            lab = o["label"]
            if lab in LITERAL: L = lab
            elif lab in OPT_KEYS: L = "opts." + OPT_KEYS[lab]
            else: raise SystemExit(f"no option key for {lab!r} in {k}")
            v = o["value"]
            if d["type"] == "bool" and isinstance(v, str): v = v == "true"
            opts.append({"value": v, "label": L})
        d["options"] = opts
    sh = short(k)
    if sh in RANGES:
        d["min"], d["max"], d["step"] = RANGES[sh]
    else:
        for f in ("min", "max", "step"):
            if x.get(f) is not None: d[f] = x[f]
    if sh.endswith("Volume") and d["type"] == "float": d.update(min=0, max=1, step=0.01, percent=True)
    if d["type"] == "int" and sh in ("VoiceVolume", "MicVolume", "MicSensitivityThreshold"): d.update(min=0, max=100, step=1, percent=True)
    if sh in ("PingWheelHoldDelayMS", "AESWheelHoldDelayMS"): d["unit"] = "ms"
    conf = x.get("defaultConfidence")
    if x.get("default") is not None and conf != "unknown":
        d["def"] = x["default"]
        if conf == "low": d["weak"] = True
    if sh in FOLLOW: d["followers"] = FOLLOW[sh]
    if sh not in SETTINGS: missing.append(sh)
    return d

tabs = {t["id"]: {s["id"]: s for s in t["sections"]} for t in cat["tabs"]}
def secs(tab, ids):
    return [setting(x) for i in ids for x in tabs[tab][i]["settings"]]

vg = tabs["video"]["general"]["settings"]
DISPLAY = {"FullscreenMode", "ResolutionSizeX", "ResolutionSizeY", "bShouldLetterbox"}
USG = "/Script/ShooterGame.ShooterGameUserSettings"
SG = ["sg.ViewDistanceQuality", "sg.AntiAliasingQuality", "sg.ShadowQuality", "sg.GlobalIlluminationQuality", "sg.ReflectionQuality",
      "sg.PostProcessQuality", "sg.TextureQuality", "sg.EffectsQuality", "sg.FoliageQuality", "sg.ShadingQuality"]
quality4 = [{"value": i, "label": "opts." + n} for i, n in enumerate(["low", "medium", "high", "epic"])]
advanced = [{"key": k, "store": "gameIni", "section": "ScalabilityGroups", "type": "int", "control": "select", "options": quality4} for k in SG]
advanced += [
 {"key": "FrameRateLimit", "store": "gameIni", "section": USG, "type": "float", "control": "number", "min": 0, "max": 1000, "step": 1},
 {"key": "bUseHDRDisplayOutput", "store": "gameIni", "section": USG, "type": "bool", "control": "toggle"},
 {"key": "HDRDisplayOutputNits", "store": "gameIni", "section": USG, "type": "int", "control": "number", "min": 0, "max": 10000, "step": 1},
]

SECTIONS_BY_TAB = {
 "general": [
  {"id": "accessibility", "settings": secs("general", ["accessibility"])},
  {"id": "mouse", "settings": secs("general", ["mouse"])},
  {"id": "map", "settings": secs("general", ["map"])},
  {"id": "userInterface", "settings": secs("general", ["userInterface"])},
  {"id": "contentFilter", "settings": secs("general", ["contentFilter"])},
  {"id": "privacy", "settings": secs("general", ["privacy"])},
  {"id": "other", "settings": secs("general", ["other"])},
  {"id": "observer", "settings": secs("viewing", ["observerReplays", "replayUi"])},
 ],
 "controls": [{"id": s, "settings": secs("controls", [s])} for s in ["movement", "weapons", "equipment", "interface", "communication"]],
 "video": [
  {"id": "display", "settings": [setting(x) for x in vg if short(x["key"]) in DISPLAY]},
  {"id": "framerate", "settings": [setting(x) for x in vg if short(x["key"]) not in DISPLAY]},
  {"id": "graphicsQuality", "settings": secs("video", ["graphicsQuality"])},
  {"id": "stats", "settings": secs("video", ["stats"])},
  {"id": "advanced", "hint": "tabs.advancedHint", "settings": advanced},
 ],
 "audio": [{"id": s, "settings": secs("audio", [s])} for s in ["sounds", "voiceChat", "voiceOver"]],
}
for a in advanced:
    if a["key"] not in SETTINGS: missing.append(a["key"])

# ---- keybinds ----
GROUP_OF = {"movement": "movement", "weapons": "weapons", "equipment": "equipment", "interaction": "equipment", "abilities": "abilities",
            "communication": "communication", "interface": "interface", "observer": "spectating", "observerHidden": "spectating", "customGame": "other"}
ORDER = ["movement", "weapons", "equipment", "abilities", "communication", "interface", "spectating", "other"]
groups = {g: [] for g in ORDER}
defaults = []
for b in cat["keybindDefaults"]:
    if b.get("axis"): continue
    g = GROUP_OF[b["section"]]
    if b["name"] not in groups[g]: groups[g].append(b["name"])
    if b["key"] is not None:  # null: the default is not known yet
        defaults.append({"name": b["name"], "bindIndex": b["bindIndex"], "key": b["key"]})
have1 = {d["name"] for d in defaults if d["bindIndex"] == 1}
known_names = {d["name"] for d in defaults}
for n in sorted(known_names):
    if n not in have1:
        defaults.append({"name": n, "bindIndex": 1, "key": "None"})
for g in ORDER:
    for n in groups[g]:
        if n not in ACTIONS: missing.append("action:" + n)

if missing:
    raise SystemExit("missing labels: " + ", ".join(missing))

out = [
 "// Generated from research/settings/catalog.json by scripts/gen-catalog.py. Edit the generator, not this file.",
 'import type { SectionDef, TabId } from "./catalog";',
 "",
 "export const SECTIONS_BY_TAB: Partial<Record<TabId, SectionDef[]>> = " + json.dumps(SECTIONS_BY_TAB, ensure_ascii=False, indent=2) + ";",
 "",
 "export const BINDS: { groups: { id: string; actions: string[] }[]; defaults: { name: string; bindIndex: number; key: string }[] } = "
 + json.dumps({"groups": [{"id": g, "actions": groups[g]} for g in ORDER if groups[g]], "defaults": defaults}, ensure_ascii=False, indent=2) + ";",
 "",
]
open(f"{ROOT}/src/lib/catalog.data.ts", "w", encoding="utf-8", newline="\n").write("\n".join(out))

# ---- locales ----
for li, lang in enumerate(["en", "ru"]):
    p = f"{ROOT}/src/i18n/locales/{lang}.json"
    d = json.load(open(p, encoding="utf-8"))
    sn = d.setdefault("settingNames", {})
    for k, v in SETTINGS.items(): sn[k] = v[li]
    for k in ["InvertMouse"]: sn.pop(k, None)
    d["sections"] = {k: v[li] for k, v in SECTIONS.items()}
    d["opts"] = {k: v[li] for k, v in OPTS.items()}
    d["actions"] = {k: v[li] for k, v in ACTIONS.items()}
    d["moves"] = {k: v[li] for k, v in MOVES.items()}
    for path, v in EXTRA_UI.items():
        a, b = path.split(".")
        d.setdefault(a, {})[b] = v[li]
    # keep group order: put new groups right after bindGroups
    order = list(d.keys())
    for g in ["sections", "opts", "moves"]:
        order.remove(g)
    i = order.index("bindGroups") + 1
    order[i:i] = ["sections", "opts", "moves"]
    bg = d["bindGroups"]
    d["bindGroups"] = {k: bg[k] for k in ["movement", "weapons", "equipment", "abilities", "communication", "interface", "spectating", "other", "agents"]}
    d = {k: d[k] for k in order}
    s = json.dumps(d, ensure_ascii=False, indent=2) + "\n"
    open(p, "w", encoding="utf-8", newline="\n").write(s)
print("ok", sum(len(s["settings"]) for t in SECTIONS_BY_TAB.values() for s in t), "settings,", len(defaults), "bind defaults")
