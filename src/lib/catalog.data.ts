// Generated from research/settings/catalog.json by scripts/gen-catalog.py. Edit the generator, not this file.
import type { SectionDef, TabId } from "./catalog";

export const SECTIONS_BY_TAB: Partial<Record<TabId, SectionDef[]>> = {
  "general": [
    {
      "id": "accessibility",
      "settings": [
        {
          "key": "EAresIntSettingName::ColorBlindMode",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.red"
            },
            {
              "value": 1,
              "label": "opts.purpleTrit"
            },
            {
              "value": 2,
              "label": "opts.yellowDeut"
            },
            {
              "value": 3,
              "label": "opts.yellowProt"
            }
          ],
          "def": 0
        }
      ]
    },
    {
      "id": "mouse",
      "settings": [
        {
          "key": "EAresFloatSettingName::MouseSensitivity",
          "store": "cloud",
          "type": "float",
          "control": "number",
          "min": 0.01,
          "max": 10,
          "step": 0.001,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::MouseSensitivityZoomed",
          "store": "cloud",
          "type": "float",
          "control": "number",
          "min": 0.01,
          "max": 10,
          "step": 0.001,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::MouseSensitivityADS",
          "store": "cloud",
          "type": "float",
          "control": "number",
          "min": 0.01,
          "max": 10,
          "step": 0.001,
          "def": 1.0
        },
        {
          "key": "EAresBoolSettingName::MouseInverted",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "map",
      "settings": [
        {
          "key": "EAresBoolSettingName::MinimapRotates",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": true,
              "label": "opts.rotate"
            },
            {
              "value": false,
              "label": "opts.fixed"
            }
          ],
          "def": true
        },
        {
          "key": "EAresBoolSettingName::MinimapFixedRotation",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": true,
              "label": "opts.alwaysSame"
            },
            {
              "value": false,
              "label": "opts.bySide"
            }
          ],
          "def": false
        },
        {
          "key": "EAresFloatSettingName::MinimapSize",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0.1,
          "max": 2,
          "step": 0.01,
          "def": 1.1
        },
        {
          "key": "EAresFloatSettingName::MinimapZoom",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0.1,
          "max": 2,
          "step": 0.01,
          "def": 0.9
        },
        {
          "key": "EAresBoolSettingName::MinimapTranslates",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::EnableMinimapVisionCones",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresIntSettingName::MegamapCalloutVisibility",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.never"
            },
            {
              "value": 1,
              "label": "opts.buyPhase"
            },
            {
              "value": 2,
              "label": "opts.always"
            }
          ],
          "def": 2
        }
      ]
    },
    {
      "id": "userInterface",
      "settings": [
        {
          "key": "EAresBoolSettingName::LeftHanded",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.right"
            },
            {
              "value": true,
              "label": "opts.left"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::HideUI",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AlwaysShowInventoryWidgets",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AllyLoadoutInfoAlwaysVisibile",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::MouseWheelWrapsInventory",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::MouseWheelIncludesLevelSlot",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::EnableInstabilityIndicators",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowBulletTracers",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::SpectatorCountWidgetVisible",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::HideOutlinesAndFresnel",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "contentFilter",
      "settings": [
        {
          "key": "EAresBoolSettingName::MatureContentFilter",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowCorpses",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowBlood",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        }
      ]
    },
    {
      "id": "privacy",
      "settings": [
        {
          "key": "EAresBoolSettingName::IncognitoHideMatchmadePlayerNames",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::IncognitoRejectFriendRequests",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::IncognitoRejectPartyInvitesByDisplayName",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "other",
      "settings": [
        {
          "key": "EAresBoolSettingName::PlayerBehavior_MuteEnemyTextChat",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ShowNewPlayerTips",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresIntSettingName::NetworkSmoothing",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.minimum"
            },
            {
              "value": 1,
              "label": "opts.moderate"
            },
            {
              "value": 2,
              "label": "opts.maximum"
            }
          ],
          "def": 0
        }
      ]
    },
    {
      "id": "observer",
      "settings": [
        {
          "key": "EAresBoolSettingName::Hide1P",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::HandednessByTeam",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::HideSpectatedAgentPortrait",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ObserversSeeBlinds",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ShowKeybindsOnMinimap",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowKeybindsOnMegamap",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::FullscreenMegamap",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::TeamColorCrosshair",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::TeamColorAffectsHUD",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresFloatSettingName::ObserverRunSpeedModifier",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0.1,
          "max": 1.0,
          "step": 0.01,
          "def": 0.6
        },
        {
          "key": "EAresFloatSettingName::ObserverWalkSpeedModifier",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0.1,
          "max": 1.0,
          "step": 0.01,
          "def": 0.3
        },
        {
          "key": "EAresBoolSettingName::ObserverToggleScoreboard",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ShowDeathMarkersOnTimeline",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowUltimateMarkersOnTimeline",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowBookmarkMarkersOnTimeline",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowKeyboardShortcutsOnButtons",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::SpectateDeadPlayersDuringReplayPlayback",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::ShowFinalStatsInScoreboard",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AllyLoadoutInfoAlwaysVisibleInReplays",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    }
  ],
  "controls": [
    {
      "id": "movement",
      "settings": [
        {
          "key": "EAresBoolSettingName::DefaultToWalk",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.run"
            },
            {
              "value": true,
              "label": "opts.walk"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ToggleWalk",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ToggleCrouch",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "weapons",
      "settings": [
        {
          "key": "EAresBoolSettingName::HoldInputForADS",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.toggle"
            },
            {
              "value": true,
              "label": "opts.hold"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::HoldInputForSniperScopes",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.toggle"
            },
            {
              "value": true,
              "label": "opts.hold"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::CycleThroughSniperZoomLevels",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": true,
              "label": "opts.cycle"
            },
            {
              "value": false,
              "label": "opts.toggle"
            }
          ],
          "def": true
        },
        {
          "key": "EAresBoolSettingName::SniperToggleHoldInputCycles",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": true,
              "label": "opts.cycle"
            },
            {
              "value": false,
              "label": "opts.toggle"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AutoRescopeSniper",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "equipment",
      "settings": [
        {
          "key": "EAresBoolSettingName::AutoEquipPrioritizeStrongest",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.recent"
            },
            {
              "value": true,
              "label": "opts.strongest"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AutoEquipSkipsMelee",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AESWheelHoldEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresFloatSettingName::AESWheelHoldDelayMS",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 250,
          "step": 1,
          "unit": "ms",
          "def": 130
        }
      ]
    },
    {
      "id": "interface",
      "settings": [
        {
          "key": "EAresBoolSettingName::ToggleLiveDiagnostics",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        }
      ]
    },
    {
      "id": "communication",
      "settings": [
        {
          "key": "EAresStringSettingName::PushToTalkKey",
          "store": "cloud",
          "type": "string",
          "control": "key",
          "def": "U"
        },
        {
          "key": "EAresStringSettingName::TeamPushToTalkKey",
          "store": "cloud",
          "type": "string",
          "control": "key",
          "def": "V"
        },
        {
          "key": "EAresBoolSettingName::TacticalCalloutsInChat",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresFloatSettingName::PingWheelHoldDelayMS",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 250,
          "step": 1,
          "unit": "ms",
          "def": 130
        }
      ]
    }
  ],
  "video": [
    {
      "id": "display",
      "settings": [
        {
          "key": "FullscreenMode",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.fullscreen"
            },
            {
              "value": 1,
              "label": "opts.windowedFullscreen"
            },
            {
              "value": 2,
              "label": "opts.windowed"
            }
          ],
          "def": 0,
          "followers": [
            "LastConfirmedFullscreenMode",
            "PreferredFullscreenMode"
          ]
        },
        {
          "key": "ResolutionSizeX",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "int",
          "control": "number",
          "min": 640,
          "max": 7680,
          "step": 1,
          "followers": [
            "LastUserConfirmedResolutionSizeX"
          ]
        },
        {
          "key": "ResolutionSizeY",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "int",
          "control": "number",
          "min": 480,
          "max": 4320,
          "step": 1,
          "followers": [
            "LastUserConfirmedResolutionSizeY"
          ]
        },
        {
          "key": "bShouldLetterbox",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": true,
              "label": "opts.letterbox"
            },
            {
              "value": false,
              "label": "opts.fill"
            }
          ],
          "def": true,
          "followers": [
            "bLastConfirmedShouldLetterbox"
          ]
        }
      ]
    },
    {
      "id": "framerate",
      "settings": [
        {
          "key": "EAresBoolSettingName::LimitFramerateOnBattery",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresFloatSettingName::MaxFramerateOnBattery",
          "store": "riotIni",
          "type": "float",
          "control": "number",
          "min": 1,
          "max": 1000,
          "step": 1,
          "def": 60
        },
        {
          "key": "EAresBoolSettingName::LimitFramerateInMenu",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresFloatSettingName::MaxFramerateInMenu",
          "store": "riotIni",
          "type": "float",
          "control": "number",
          "min": 1,
          "max": 1000,
          "step": 1,
          "def": 144.0
        },
        {
          "key": "EAresBoolSettingName::LimitFramerateInBackground",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresFloatSettingName::MaxFramerateInBackground",
          "store": "riotIni",
          "type": "float",
          "control": "number",
          "min": 1,
          "max": 1000,
          "step": 1,
          "def": 30
        },
        {
          "key": "EAresBoolSettingName::LimitFramerateAlways",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresFloatSettingName::MaxFramerateAlways",
          "store": "riotIni",
          "type": "float",
          "control": "number",
          "min": 1,
          "max": 1000,
          "step": 1,
          "def": 60
        },
        {
          "key": "EAresIntSettingName::NvidiaReflexLowLatencySetting",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.off"
            },
            {
              "value": 1,
              "label": "opts.on"
            },
            {
              "value": 2,
              "label": "opts.onBoost"
            }
          ],
          "def": 1
        }
      ]
    },
    {
      "id": "graphicsQuality",
      "settings": [
        {
          "key": "EAresBoolSettingName::MultithreadedRenderingEnabled",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresIntSettingName::MaterialQuality",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 2,
              "label": "opts.medium"
            },
            {
              "value": 1,
              "label": "opts.high"
            }
          ],
          "def": 1
        },
        {
          "key": "EAresIntSettingName::TextureQuality",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            }
          ],
          "def": 2
        },
        {
          "key": "EAresIntSettingName::DetailQuality",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            }
          ],
          "def": 2
        },
        {
          "key": "EAresIntSettingName::UIQuality",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            }
          ],
          "def": 2
        },
        {
          "key": "EAresBoolSettingName::VignetteEnabled",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "bUseVSync",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresIntSettingName::AntiAliasing",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.none"
            },
            {
              "value": 1,
              "label": "MSAA 2x"
            },
            {
              "value": 2,
              "label": "MSAA 4x"
            },
            {
              "value": 4,
              "label": "FXAA"
            }
          ],
          "def": 2
        },
        {
          "key": "EAresIntSettingName::AnisotropicFiltering",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 1,
              "label": "1x"
            },
            {
              "value": 2,
              "label": "2x"
            },
            {
              "value": 4,
              "label": "4x"
            },
            {
              "value": 8,
              "label": "8x"
            },
            {
              "value": 16,
              "label": "16x"
            }
          ],
          "def": 8
        },
        {
          "key": "EAresBoolSettingName::ImproveClarity",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::AdaptiveSharpenEnabled",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresIntSettingName::BloomQuality",
          "store": "riotIni",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.off"
            },
            {
              "value": 1,
              "label": "opts.on"
            }
          ],
          "def": 1
        },
        {
          "key": "EAresBoolSettingName::DisableDistortion",
          "store": "riotIni",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.on"
            },
            {
              "value": true,
              "label": "opts.off"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::ShadowsEnabled",
          "store": "riotIni",
          "type": "bool",
          "control": "toggle",
          "def": true
        }
      ]
    },
    {
      "id": "stats",
      "settings": [
        {
          "key": "EAresIntSettingName::PlayerPerfPreset",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.none"
            },
            {
              "value": 1,
              "label": "opts.general"
            },
            {
              "value": 2,
              "label": "opts.input"
            },
            {
              "value": 3,
              "label": "opts.inputDetailed"
            },
            {
              "value": 4,
              "label": "opts.performance"
            },
            {
              "value": 5,
              "label": "opts.performanceDetailed"
            },
            {
              "value": 6,
              "label": "opts.network"
            },
            {
              "value": 7,
              "label": "opts.networkDetailed"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfPresetInfo",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.none"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 1
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowFrameRate",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowServerFrameRate",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowIdleFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowCPUFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowGPUFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowRHIFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowGpuRenderFrameTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowUsedPhysicalMemory",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowRenderWait",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowAvailablePhysicalMemory",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowInputLatencyCpu",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowInputLatencyGpu",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowRHIPresentTime",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowInputLatencyCpuPlusGpu",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowEndToEndLatency",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowNetworkRtt",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowNetworkJitter",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowPacketLossPercentage",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowIncomingPacketLossPercentage",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowOutgoingPacketLossPercentage",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowPacketsLostTotal",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowPacketsReceived",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowPacketsSent",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowUploadedData",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowOutgoingPacketSize",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        },
        {
          "key": "EAresIntSettingName::PlayerPerfShowFiringErrors",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.hide"
            },
            {
              "value": 1,
              "label": "opts.textOnly"
            },
            {
              "value": 2,
              "label": "opts.graphOnly"
            },
            {
              "value": 3,
              "label": "opts.textAndGraph"
            }
          ],
          "def": 0
        }
      ]
    },
    {
      "id": "advanced",
      "hint": "tabs.advancedHint",
      "settings": [
        {
          "key": "sg.ViewDistanceQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.AntiAliasingQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.ShadowQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.GlobalIlluminationQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.ReflectionQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.PostProcessQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.TextureQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.EffectsQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.FoliageQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "sg.ShadingQuality",
          "store": "gameIni",
          "section": "ScalabilityGroups",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 0,
              "label": "opts.low"
            },
            {
              "value": 1,
              "label": "opts.medium"
            },
            {
              "value": 2,
              "label": "opts.high"
            },
            {
              "value": 3,
              "label": "opts.epic"
            }
          ]
        },
        {
          "key": "FrameRateLimit",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "float",
          "control": "number",
          "min": 0,
          "max": 1000,
          "step": 1
        },
        {
          "key": "bUseHDRDisplayOutput",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "bool",
          "control": "toggle"
        },
        {
          "key": "HDRDisplayOutputNits",
          "store": "gameIni",
          "section": "/Script/ShooterGame.ShooterGameUserSettings",
          "type": "int",
          "control": "number",
          "min": 0,
          "max": 10000,
          "step": 1
        }
      ]
    }
  ],
  "audio": [
    {
      "id": "sounds",
      "settings": [
        {
          "key": "EAresFloatSettingName::OverallVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::SoundEffectsVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::VoiceOverVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::PlankPreviewVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::VideoVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::AllMusicOverallVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 1.0
        },
        {
          "key": "EAresFloatSettingName::MenuAndLobbyMusicVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 0.8
        },
        {
          "key": "EAresFloatSettingName::CharacterSelectMusicVolume",
          "store": "cloud",
          "type": "float",
          "control": "slider",
          "min": 0,
          "max": 1,
          "step": 0.01,
          "percent": true,
          "def": 0.8
        },
        {
          "key": "EAresBoolSettingName::VoipDucksMusicVolume",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::MuteMusicOnAppWindowDeactivate",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::EnableHRTF",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresIntSettingName::SpeakerConfiguration",
          "store": "cloud",
          "type": "int",
          "control": "select",
          "options": [
            {
              "value": 7,
              "label": "opts.autoDetect"
            },
            {
              "value": null,
              "label": "opts.stereo"
            },
            {
              "value": 5,
              "label": "opts.mono"
            }
          ]
        }
      ]
    },
    {
      "id": "voiceChat",
      "settings": [
        {
          "key": "EAresIntSettingName::VoiceVolume",
          "store": "cloud",
          "type": "int",
          "control": "slider",
          "min": 0,
          "max": 100,
          "step": 1,
          "percent": true,
          "def": 72
        },
        {
          "key": "EAresIntSettingName::MicVolume",
          "store": "cloud",
          "type": "int",
          "control": "slider",
          "min": 0,
          "max": 100,
          "step": 1,
          "percent": true,
          "def": 72
        },
        {
          "key": "EAresIntSettingName::MicSensitivityThreshold",
          "store": "cloud",
          "type": "int",
          "control": "slider",
          "min": 0,
          "max": 100,
          "step": 1,
          "percent": true,
          "def": 43
        },
        {
          "key": "EAresBoolSettingName::VoiceChatEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::CustomPartyVoiceChatEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::PushToTalkEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "select",
          "options": [
            {
              "value": false,
              "label": "opts.automatic"
            },
            {
              "value": true,
              "label": "opts.pushToTalk"
            }
          ],
          "def": false
        },
        {
          "key": "EAresBoolSettingName::TeamVoiceChatEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        }
      ]
    },
    {
      "id": "voiceOver",
      "settings": [
        {
          "key": "EAresBoolSettingName::GameplayVoiceEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::CharacterVoiceEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::TacticalCalloutsEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::AutomatedTacticalCalloutsEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::AnnouncerEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::MaxbotGameplayVO",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::MaxbotFlavorVO",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        },
        {
          "key": "EAresBoolSettingName::VoipDucksVOFlavor",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": false
        },
        {
          "key": "EAresBoolSettingName::VocalEmotesEnabled",
          "store": "cloud",
          "type": "bool",
          "control": "toggle",
          "def": true
        }
      ]
    }
  ]
};

export const BINDS: { groups: { id: string; actions: string[] }[]; defaults: { name: string; bindIndex: number; key: string }[] } = {
  "groups": [
    {
      "id": "movement",
      "actions": [
        "Walk",
        "Jump",
        "Crouch"
      ]
    },
    {
      "id": "weapons",
      "actions": [
        "PrimaryTrigger",
        "SecondaryTrigger",
        "ToggleZoomLevel",
        "Reload"
      ]
    },
    {
      "id": "equipment",
      "actions": [
        "Activate_Primary",
        "Activate_Secondary",
        "Activate_Melee",
        "Activate_Level",
        "NextWeapon",
        "PrevWeapon",
        "DropEquippable",
        "EquipLastUsed",
        "Inspect",
        "UseObject",
        "UseAlternateObject",
        "Spray",
        "OpenAESWheel"
      ]
    },
    {
      "id": "abilities",
      "actions": [
        "Activate_GrenadeAbility",
        "Activate_Ability1",
        "Activate_Ability2",
        "Activate_Ultimate"
      ]
    },
    {
      "id": "communication",
      "actions": [
        "VOICE_PartyPTTAction",
        "VOICE_TeamPTTAction",
        "VOICE_PartyClutchMuteAction",
        "VOICE_TeamClutchMuteAction",
        "Ping",
        "CautionPing",
        "WatchingHerePing",
        "NeedSupportPing",
        "CountdownPing",
        "OpenCommMenu",
        "OpenCommTree1",
        "OpenCommTree2",
        "OpenCommTree3",
        "OpenCommTree4",
        "CommWheelIndex",
        "ExpandedCombatCommWheel",
        "SocialCommWheel",
        "StrategyTacticsCommWheel"
      ]
    },
    {
      "id": "interface",
      "actions": [
        "ShowExtendedInfo",
        "InformationalHUD",
        "ToggleCharacterAbilityHUD",
        "ToggleShop",
        "ToggleMap",
        "OpenMegamap",
        "ShowScoreboard",
        "ToggleMouseCursor",
        "DumpLiveDiagnostics",
        "VoteOption0",
        "VoteOption1",
        "VoteOption2",
        "VoteOption3",
        "ReplayEventBookmark"
      ]
    },
    {
      "id": "spectating",
      "actions": [
        "ToggleFreeCam",
        "TogglePlayerLoadoutVisibility",
        "ToggleMinimap",
        "ToggleSightLines",
        "ProjectileFollow",
        "OutlinesAll",
        "OutlinesFriendly",
        "OutlinesEnemy",
        "OutlinesNone",
        "ObservePlayer1",
        "ObservePlayer2",
        "ObservePlayer3",
        "ObservePlayer4",
        "ObservePlayer5",
        "ObservePlayer6",
        "ObservePlayer7",
        "ObservePlayer8",
        "ObservePlayer9",
        "ObservePlayer10",
        "ObserverCycleCinematicCams",
        "ModifyObservePlayer",
        "ObserverFollowNext",
        "ObserverFollowPrev",
        "ToggleReplayPlayback",
        "ReplaySkipTimeBackward",
        "ReplaySkipTimeForward",
        "ToggleReplayUI"
      ]
    },
    {
      "id": "other",
      "actions": [
        "Ghost"
      ]
    }
  ],
  "defaults": [
    {
      "name": "Activate_GrenadeAbility",
      "bindIndex": 0,
      "key": "C"
    },
    {
      "name": "Activate_Ability1",
      "bindIndex": 0,
      "key": "Q"
    },
    {
      "name": "Activate_Ability2",
      "bindIndex": 0,
      "key": "E"
    },
    {
      "name": "Activate_Ultimate",
      "bindIndex": 0,
      "key": "X"
    },
    {
      "name": "Walk",
      "bindIndex": 0,
      "key": "LeftShift"
    },
    {
      "name": "Jump",
      "bindIndex": 0,
      "key": "SpaceBar"
    },
    {
      "name": "Crouch",
      "bindIndex": 0,
      "key": "LeftControl"
    },
    {
      "name": "Ghost",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "PrimaryTrigger",
      "bindIndex": 0,
      "key": "LeftMouseButton"
    },
    {
      "name": "SecondaryTrigger",
      "bindIndex": 0,
      "key": "RightMouseButton"
    },
    {
      "name": "ToggleZoomLevel",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "Reload",
      "bindIndex": 0,
      "key": "R"
    },
    {
      "name": "Activate_Primary",
      "bindIndex": 0,
      "key": "One"
    },
    {
      "name": "Activate_Secondary",
      "bindIndex": 0,
      "key": "Two"
    },
    {
      "name": "Activate_Melee",
      "bindIndex": 0,
      "key": "Three"
    },
    {
      "name": "Activate_Level",
      "bindIndex": 0,
      "key": "Four"
    },
    {
      "name": "NextWeapon",
      "bindIndex": 0,
      "key": "MouseScrollUp"
    },
    {
      "name": "PrevWeapon",
      "bindIndex": 0,
      "key": "MouseScrollDown"
    },
    {
      "name": "DropEquippable",
      "bindIndex": 0,
      "key": "G"
    },
    {
      "name": "EquipLastUsed",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "Inspect",
      "bindIndex": 0,
      "key": "Y"
    },
    {
      "name": "UseObject",
      "bindIndex": 0,
      "key": "F"
    },
    {
      "name": "UseAlternateObject",
      "bindIndex": 0,
      "key": "Four"
    },
    {
      "name": "Spray",
      "bindIndex": 0,
      "key": "T"
    },
    {
      "name": "OpenAESWheel",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "ShowExtendedInfo",
      "bindIndex": 0,
      "key": "LeftAlt"
    },
    {
      "name": "InformationalHUD",
      "bindIndex": 0,
      "key": "N"
    },
    {
      "name": "ToggleCharacterAbilityHUD",
      "bindIndex": 0,
      "key": "F1"
    },
    {
      "name": "ToggleShop",
      "bindIndex": 0,
      "key": "B"
    },
    {
      "name": "ToggleMap",
      "bindIndex": 0,
      "key": "M"
    },
    {
      "name": "OpenMegamap",
      "bindIndex": 0,
      "key": "CapsLock"
    },
    {
      "name": "ShowScoreboard",
      "bindIndex": 0,
      "key": "Tab"
    },
    {
      "name": "ToggleMouseCursor",
      "bindIndex": 0,
      "key": "MiddleMouseButton"
    },
    {
      "name": "ToggleMouseCursor",
      "bindIndex": 1,
      "key": "Equals"
    },
    {
      "name": "DumpLiveDiagnostics",
      "bindIndex": 0,
      "key": "Home"
    },
    {
      "name": "VoteOption0",
      "bindIndex": 0,
      "key": "F5"
    },
    {
      "name": "VoteOption1",
      "bindIndex": 0,
      "key": "F6"
    },
    {
      "name": "VoteOption2",
      "bindIndex": 0,
      "key": "F7"
    },
    {
      "name": "VoteOption3",
      "bindIndex": 0,
      "key": "F8"
    },
    {
      "name": "ReplayEventBookmark",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "VOICE_PartyPTTAction",
      "bindIndex": 0,
      "key": "U"
    },
    {
      "name": "VOICE_TeamPTTAction",
      "bindIndex": 0,
      "key": "V"
    },
    {
      "name": "VOICE_PartyClutchMuteAction",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "VOICE_TeamClutchMuteAction",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "Ping",
      "bindIndex": 0,
      "key": "Z"
    },
    {
      "name": "CautionPing",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "WatchingHerePing",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "NeedSupportPing",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "CountdownPing",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "OpenCommMenu",
      "bindIndex": 0,
      "key": "Period"
    },
    {
      "name": "OpenCommTree1",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "OpenCommTree2",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "OpenCommTree3",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "OpenCommTree4",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "CommWheelIndex",
      "bindIndex": 0,
      "key": "Comma"
    },
    {
      "name": "ExpandedCombatCommWheel",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "SocialCommWheel",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "StrategyTacticsCommWheel",
      "bindIndex": 0,
      "key": "None"
    },
    {
      "name": "ToggleFreeCam",
      "bindIndex": 0,
      "key": "V"
    },
    {
      "name": "TogglePlayerLoadoutVisibility",
      "bindIndex": 0,
      "key": "Period"
    },
    {
      "name": "ToggleMinimap",
      "bindIndex": 0,
      "key": "Apostrophe"
    },
    {
      "name": "ToggleSightLines",
      "bindIndex": 0,
      "key": "R"
    },
    {
      "name": "ProjectileFollow",
      "bindIndex": 0,
      "key": "F"
    },
    {
      "name": "OutlinesAll",
      "bindIndex": 0,
      "key": "H"
    },
    {
      "name": "OutlinesFriendly",
      "bindIndex": 0,
      "key": "J"
    },
    {
      "name": "OutlinesEnemy",
      "bindIndex": 0,
      "key": "K"
    },
    {
      "name": "OutlinesNone",
      "bindIndex": 0,
      "key": "L"
    },
    {
      "name": "ObservePlayer1",
      "bindIndex": 0,
      "key": "One"
    },
    {
      "name": "ObservePlayer2",
      "bindIndex": 0,
      "key": "Two"
    },
    {
      "name": "ObservePlayer3",
      "bindIndex": 0,
      "key": "Three"
    },
    {
      "name": "ObservePlayer4",
      "bindIndex": 0,
      "key": "Four"
    },
    {
      "name": "ObservePlayer5",
      "bindIndex": 0,
      "key": "Five"
    },
    {
      "name": "ObservePlayer6",
      "bindIndex": 0,
      "key": "Six"
    },
    {
      "name": "ObservePlayer7",
      "bindIndex": 0,
      "key": "Seven"
    },
    {
      "name": "ObservePlayer8",
      "bindIndex": 0,
      "key": "Eight"
    },
    {
      "name": "ObservePlayer9",
      "bindIndex": 0,
      "key": "Nine"
    },
    {
      "name": "ObservePlayer10",
      "bindIndex": 0,
      "key": "Zero"
    },
    {
      "name": "ObserverCycleCinematicCams",
      "bindIndex": 0,
      "key": "Equals"
    },
    {
      "name": "ModifyObservePlayer",
      "bindIndex": 0,
      "key": "LeftShift"
    },
    {
      "name": "ObserverFollowNext",
      "bindIndex": 0,
      "key": "RightBracket"
    },
    {
      "name": "ObserverFollowPrev",
      "bindIndex": 0,
      "key": "LeftBracket"
    },
    {
      "name": "ToggleReplayPlayback",
      "bindIndex": 0,
      "key": "SpaceBar"
    },
    {
      "name": "ReplaySkipTimeBackward",
      "bindIndex": 0,
      "key": "Left"
    },
    {
      "name": "ReplaySkipTimeForward",
      "bindIndex": 0,
      "key": "Right"
    },
    {
      "name": "ToggleReplayUI",
      "bindIndex": 0,
      "key": "T"
    },
    {
      "name": "Activate_Ability1",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Ability2",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_GrenadeAbility",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Level",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Melee",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Primary",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Secondary",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Activate_Ultimate",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "CautionPing",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "CommWheelIndex",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "CountdownPing",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Crouch",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "DropEquippable",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "DumpLiveDiagnostics",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "EquipLastUsed",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ExpandedCombatCommWheel",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Ghost",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "InformationalHUD",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Inspect",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Jump",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ModifyObservePlayer",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "NeedSupportPing",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "NextWeapon",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer1",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer10",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer2",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer3",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer4",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer5",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer6",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer7",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer8",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObservePlayer9",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObserverCycleCinematicCams",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObserverFollowNext",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ObserverFollowPrev",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenAESWheel",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenCommMenu",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenCommTree1",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenCommTree2",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenCommTree3",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenCommTree4",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OpenMegamap",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OutlinesAll",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OutlinesEnemy",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OutlinesFriendly",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "OutlinesNone",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Ping",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "PrevWeapon",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "PrimaryTrigger",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ProjectileFollow",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Reload",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ReplayEventBookmark",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ReplaySkipTimeBackward",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ReplaySkipTimeForward",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "SecondaryTrigger",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ShowExtendedInfo",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ShowScoreboard",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "SocialCommWheel",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Spray",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "StrategyTacticsCommWheel",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleCharacterAbilityHUD",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleFreeCam",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleMap",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleMinimap",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "TogglePlayerLoadoutVisibility",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleReplayPlayback",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleReplayUI",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleShop",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleSightLines",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "ToggleZoomLevel",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "UseAlternateObject",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "UseObject",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VOICE_PartyClutchMuteAction",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VOICE_PartyPTTAction",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VOICE_TeamClutchMuteAction",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VOICE_TeamPTTAction",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VoteOption0",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VoteOption1",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VoteOption2",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "VoteOption3",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "Walk",
      "bindIndex": 1,
      "key": "None"
    },
    {
      "name": "WatchingHerePing",
      "bindIndex": 1,
      "key": "None"
    }
  ]
};
