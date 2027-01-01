/* ============================================================================
 * platform-rules.js — Modular Platform Prompt Formatting Rules
 * ============================================================================
 * Plain data file loaded by index.html via <script src="platform-rules.js">.
 * Works offline on file:// in Firefox (no fetch() required) and contains NO
 * functions or executable logic — only the single window.PLATFORM_RULES object.
 *
 * HOW TO EDIT THIS FILE
 * 1. Find the platform by its stable internal ID under "platforms" below.
 *    (Do NOT rename existing platform IDs — saved prompts, history, and CPB1
 *    exports store these IDs.)
 * 2. Update "currentModel", "rules", or a model entry under "models".
 * 3. Bump "revision" (+1), set "lastChecked" to today's YYYY-MM-DD date, update
 *    "sources", and add a one-line entry to "changelog".
 * 4. Keep "schemaVersion" at 1 unless index.html's renderer is also upgraded.
 * 5. Verify syntax with: node --check platform-rules.js
 *    See RULES-README.md for the full editing guide and rescan checklist.
 *
 * FIELD GUIDE (short reference)
 * - schemaVersion : Integer schema version supported by index.html (currently 1).
 * - updated       : ISO date (YYYY-MM-DD) of the latest edit to this file.
 * - platforms.<id>: One entry per platform in the dropdown.
 *   - label         : Display name shown in the platform dropdown.
 *   - currentModel  : Current model/version shown in the hint and tooltip (null for Generic).
 *   - revision      : Integer incremented on each rule update for this platform.
 *   - lastChecked   : ISO date (YYYY-MM-DD) when official docs were last verified.
 *   - sources       : Official pages checked ({ id, kind, url, checked, status }).
 *   - uncertainties : Notes on unverified behavior where the previous rule was kept.
 *   - changelog     : Short history of rule revisions for this platform.
 *   - defaultModel  : Key in "models" used by default when formatting for this platform.
 *   - rules         : Base formatting rules for the platform:
 *       - hint        : Tip shown beneath the platform dropdown.
 *       - note        : Note shown at the end of the Summary tab.
 *       - limits      : { hardChars, idealWords, hardTokens, idealTokens, negativeHardChars }.
 *       - output      : { renderer, joiner, blocks, opening, dedupeSubject, labeledSections, stripForeignSyntax }.
 *       - order       : Category output order using stable internal section keys.
 *       - categories  : Destination mapping ("prompt" | "negative" | "suffix" | "settings") per category.
 *       - weights     : { mode: "strip"|"preserve"|"apply", factor?, categories?, labels? }.
 *       - textInImage : { labels, quote: "double"|"raw", preserveLiteralText, addPlacementFrom? }.
 *       - negative    : { mode: "separate"|"suffix"|"positive"|"direct"|"none", positiveStyle?, prefix?, transform?, fallback? }.
 *       - parameters  : Aspect ratio, resolution, and flag syntax.
 *       - settings    : Declarative SETTINGS lines (supports named conditions: photo, vector, anime, 3d, hasText, hasAnnotations, over2k, transparent, always).
 *       - canvas      : Known supported aspectRatios / resolutions (empty = unknown, no warning).
 *   - models.<key>  : Per-model profile ({ name, id, status, inherits?, overrides }).
 *                     Aggregators can set inherits: "<platform>/<model>" to reuse another
 *                     platform's model profile and override only UI settings.
 * ============================================================================ */

window.PLATFORM_RULES = {
  "schemaVersion": 1,
  "updated": "2026-12-31",
  "platforms": {
    "generic": {
      "label": "Generic (any generator)",
      "currentModel": null,
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Initial modular rule set (unchanged universal formatter).",
          "sources": []
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "universal",
      "rules": {
        "hint": "Universal format. Use the tabs to switch between labeled blocks and one paragraph.",
        "note": "This neutral prompt works across most image generators; switch to a specific platform for tailored formatting.",
        "limits": {
          "hardChars": null,
          "idealWords": 0,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "generic",
          "joiner": ", ",
          "blocks": [
            "prompt",
            "negative"
          ],
          "opening": "none",
          "dedupeSubject": false,
          "labeledSections": true,
          "stripForeignSyntax": false
        },
        "order": [
          "parameters",
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "color_palette",
          "mood_lighting",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "prompt"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "negative",
            "mode": "separate",
            "prefix": "AVOID",
            "flatPrefix": "Avoid:"
          }
        },
        "weights": {
          "mode": "preserve"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "separate",
          "prefix": "AVOID",
          "flatPrefix": "Avoid:",
          "transform": "none"
        },
        "parameters": {
          "aspectRatio": {
            "to": "prompt"
          },
          "resolution": {
            "to": "prompt"
          },
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "universal": {
          "name": "Universal format",
          "id": null,
          "status": "current",
          "overrides": {}
        }
      }
    },
    "gpt": {
      "label": "ChatGPT (GPT Image)",
      "currentModel": "GPT-Image-2.6 (Flare / Sunburst)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "openai-guide",
          "kind": "prompting",
          "url": "https://developers.openai.com/api/docs/guides/image-prompting",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Named GPT-Image-2.6 Flare (fast) and Sunburst (detail/layout); kept ordered prose with Format and Constraints.",
          "sources": [
            "openai-guide"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "gpt-image-2.6-sunburst",
      "rules": {
        "hint": "Paste straight into ChatGPT (GPT Image 2.6 — Flare for speed, Sunburst for detail and layout). Ordered natural language with quoted exact text and positive framing for exclusions.",
        "note": "GPT Image tends to follow details and quoted text fairly literally, so specific wording is likely to be respected.",
        "limits": {
          "hardChars": 32000,
          "idealWords": 300,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": "\n",
          "blocks": [
            "prompt"
          ],
          "opening": "create",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "art_style",
          "color_palette",
          "mood_lighting",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "prompt",
            "prefix": "Format: "
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "gpt",
            "prefix": "Constraints: "
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true,
          "addPlacementFrom": [
            "Typography",
            "Typography Style",
            "Layout"
          ]
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "gpt",
          "prefix": "Constraints: ",
          "fallback": "Keep the image free of {value}."
        },
        "parameters": {
          "aspectRatio": {
            "to": "prompt",
            "group": "Format",
            "template": "Use a {orientation}."
          },
          "resolution": {
            "to": "prompt",
            "group": "Format",
            "template": "{resSentence}"
          },
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [
            "1:1",
            "3:2",
            "2:3",
            "16:9",
            "9:16",
            "4:3",
            "3:4",
            "4:5",
            "2:1",
            "21:9"
          ],
          "resolutions": [],
          "onUnsupported": "warn"
        }
      },
      "models": {
        "gpt-image-2.6-sunburst": {
          "name": "GPT-Image-2.6 Sunburst",
          "id": "gpt-image-2.6-sunburst",
          "status": "current",
          "overrides": {}
        },
        "gpt-image-2.6-flare": {
          "name": "GPT-Image-2.6 Flare",
          "id": "gpt-image-2.6-flare",
          "status": "current",
          "overrides": {}
        }
      }
    },
    "gemini": {
      "label": "Google Gemini (Nano Banana)",
      "currentModel": "Nano Banana 3 (gemini-nano-banana-3)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "google-img",
          "kind": "models",
          "url": "https://ai.google.dev/gemini-api/docs/image-generation",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "google-flow",
          "kind": "release",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "flow-help",
          "kind": "prompting",
          "url": "https://support.google.com/flow/answer/16729550?hl=en",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Named Nano Banana 3 (and Nano Banana Pro for complex tasks); added 1K/2K/4K/8K and transparent PNG note.",
          "sources": [
            "google-img",
            "google-flow",
            "flow-help"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "nano-banana-3",
      "rules": {
        "hint": "Covers Gemini and Google Flow (Nano Banana 3; use Nano Banana Pro for complex multi-step work). Natural descriptive paragraphs, no weighting, semantic positive exclusions. Set aspect ratio and resolution (1K–8K on Nano Banana 3) in Gemini/Flow, and remove conflicting Style Packs or reference images.",
        "note": "Gemini (Nano Banana 3) tends to work best with natural descriptive sentences and may let reference images or Flow Style Packs override the style you describe.",
        "limits": {
          "hardChars": null,
          "idealWords": 300,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "google",
          "joiner": "\n\n",
          "blocks": [
            "prompt"
          ],
          "opening": "create",
          "dedupeSubject": false,
          "labeledSections": false,
          "stripForeignSyntax": true
        },
        "order": [
          "image_type",
          "camera",
          "art_style",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "annotations",
          "color_palette",
          "mood_lighting",
          "parameters"
        ],
        "categories": {
          "parameters": {
            "to": "prompt"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "google",
            "fallback": "Leave out {value}."
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "google",
          "fallback": "Leave out {value}."
        },
        "parameters": {
          "aspectRatio": {
            "to": "prompt"
          },
          "resolution": {
            "to": "prompt"
          },
          "transparentNote": "Render with a native transparent background (PNG).",
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [
            "1:1",
            "3:2",
            "2:3",
            "4:3",
            "3:4",
            "4:5",
            "5:4",
            "16:9",
            "9:16",
            "21:9",
            "1:4",
            "4:1",
            "1:8",
            "8:1"
          ],
          "resolutions": [
            "1K",
            "2K",
            "4K",
            "8K"
          ],
          "onUnsupported": "warn"
        }
      },
      "models": {
        "nano-banana-3": {
          "name": "Nano Banana 3",
          "id": "gemini-nano-banana-3",
          "status": "current",
          "overrides": {}
        },
        "nano-banana-pro": {
          "name": "Nano Banana Pro",
          "id": "gemini-3-pro-image",
          "status": "current",
          "overrides": {
            "canvas": {
              "aspectRatios": [
                "1:1",
                "3:2",
                "2:3",
                "4:3",
                "3:4",
                "4:5",
                "5:4",
                "16:9",
                "9:16",
                "21:9"
              ],
              "resolutions": [
                "1K",
                "2K",
                "4K"
              ],
              "onUnsupported": "warn"
            }
          }
        },
        "nano-banana-2.1": {
          "name": "Nano Banana 2.1",
          "id": "gemini-nano-banana-2.1",
          "status": "current",
          "overrides": {
            "canvas": {
              "aspectRatios": [
                "1:1",
                "3:2",
                "2:3",
                "4:3",
                "3:4",
                "4:5",
                "5:4",
                "16:9",
                "9:16",
                "21:9"
              ],
              "resolutions": [
                "1K",
                "2K",
                "4K"
              ],
              "onUnsupported": "warn"
            }
          }
        },
        "nano-banana-2-lite": {
          "name": "Nano Banana 2 Lite",
          "id": "gemini-3.1-flash-lite-image",
          "status": "current",
          "overrides": {}
        }
      }
    },
    "midjourney": {
      "label": "Midjourney",
      "currentModel": "Midjourney V9",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "mj-ver",
          "kind": "models",
          "url": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "mj-params",
          "kind": "prompting",
          "url": "https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "mj-res",
          "kind": "prompting",
          "url": "https://docs.midjourney.com/hc/en-us/articles/35577175650957-Resolution",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Corrected resolution flag hint (--draft/--sd/--hd), mapped resolution to flags, raised idealWords to 180 for V9, noted --thinking and --tile.",
          "sources": [
            "mj-ver",
            "mj-params",
            "mj-res"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "v9",
      "rules": {
        "hint": "Midjourney V9 descriptive prompt with --ar, --raw, resolution (--draft/--sd/--hd), and --no flags at the end. Add --thinking for complex sheets or --tile for repeating patterns. Paste into /imagine or the web Imagine bar.",
        "note": "Midjourney V9 tends to add its own aesthetic polish unless --raw is used, which this prompt includes, and supports --draft, --sd, and --hd resolution flags.",
        "limits": {
          "hardChars": 4096,
          "idealWords": 180,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "comma",
          "joiner": ", ",
          "blocks": [
            "prompt"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "suffix"
          },
          "image_type": {
            "to": "prompt",
            "cameraAfter": true
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "suffix",
            "mode": "suffix",
            "prefix": "--no ",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "suffix",
          "prefix": "--no ",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "suffix",
            "flag": "--ar {value}"
          },
          "resolution": {
            "to": "suffix",
            "map": {
              "512": "--draft",
              "720": "--sd",
              "1024": "--sd",
              "1080": "--sd",
              "2048": "--hd",
              "draft": "--draft",
              "1k": "--sd",
              "sd": "--sd",
              "2k": "--hd",
              "4k": "--hd",
              "8k": "--hd",
              "hd": "--hd",
              "high": "--hd"
            }
          },
          "extraFlags": [
            "--raw"
          ]
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [
            "Draft",
            "SD",
            "HD",
            "1K",
            "2K",
            "4K"
          ],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "v9": {
          "name": "Midjourney V9",
          "id": "v9",
          "status": "current",
          "overrides": {}
        }
      }
    },
    "firefly": {
      "label": "Adobe Firefly",
      "currentModel": "Firefly & Partner Models",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "adobe-gen",
          "kind": "prompting",
          "url": "https://helpx.adobe.com/firefly/web/work-with-images/generate-images/enhance-prompts-to-generate-images.html",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "adobe-new",
          "kind": "release",
          "url": "https://helpx.adobe.com/firefly/web/whats-new/new-features/whats-new.html",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "Newest Adobe-native Firefly Image model version number was not confirmed in the fetched help pages; model name kept generic."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Replaced old left-panel Content Type / Style instructions with the current Generative settings panel (Model, Aspect ratio, Resolution).",
          "sources": [
            "adobe-gen",
            "adobe-new"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "firefly-default",
      "rules": {
        "hint": "Paste PROMPT into Adobe Firefly or Photoshop (no 'create/generate' filler). Firefly has no negative prompt box, so exclusions are phrased positively. Set Model (Adobe or partner), Aspect ratio, and Resolution in the Generative settings panel.",
        "note": "Firefly's controls vary by the model chosen in Generative settings, so keeping style and subject clear inside the prompt helps across both Adobe and partner models.",
        "limits": {
          "hardChars": 1000,
          "idealWords": 80,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "flux"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "flux"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Generative settings",
            "value": "Choose Adobe Firefly or a partner model (options vary by model)"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "firefly-default": {
          "name": "Adobe Firefly (Generative settings)",
          "id": null,
          "status": "current",
          "overrides": {}
        }
      }
    },
    "ideogram": {
      "label": "Ideogram",
      "currentModel": "Ideogram 4.6 (Auto default)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "ideo-models",
          "kind": "models",
          "url": "https://docs.ideogram.ai/create/models",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "ideo-prompt",
          "kind": "prompting",
          "url": "https://docs.ideogram.ai/prompting/prompting",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "ideo-json",
          "kind": "prompting",
          "url": "https://docs.ideogram.ai/prompting/json-prompting",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Updated default to Ideogram 4.6 (positive exclusions, style described in prompt, Magic Prompt On/Off); moved separate Negative Prompt and Style Type presets to legacy ideogram-3.0 profile.",
          "sources": [
            "ideo-models",
            "ideo-prompt"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "ideogram-4.6",
      "rules": {
        "hint": "Paste PROMPT into Ideogram 4.6 (style, colors, and positive exclusions live in the prompt; Magic Prompt Off keeps exact details). Only Ideogram 3.0 has separate Negative Prompt and Style Type presets; Auto has no Magic Prompt toggle.",
        "note": "Ideogram 4.6 handles quoted text and design layouts well without special syntax; set Magic Prompt to Off to keep your wording literal.",
        "limits": {
          "hardChars": 10000,
          "idealWords": 200,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": true
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "gpt"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "gpt"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "value": "Ideogram 4.6 (up to 4K; switch to Ideogram 3.0 only if you need Style presets or Negative Prompt)"
          },
          {
            "label": "Magic Prompt",
            "value": "Off (keep exact details) or On"
          },
          {
            "when": "transparent",
            "label": "Background",
            "value": "Transparent"
          }
        ],
        "canvas": {
          "aspectRatios": [
            "1:1",
            "4:3",
            "3:4",
            "3:2",
            "2:3",
            "16:9",
            "9:16"
          ],
          "resolutions": [
            "1K",
            "2K",
            "4K"
          ],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "ideogram-4.6": {
          "name": "Ideogram 4.6",
          "id": "ideogram-4.6",
          "status": "current",
          "overrides": {}
        },
        "ideogram-auto": {
          "name": "Ideogram Auto",
          "id": "auto",
          "status": "current",
          "overrides": {
            "settings": [
              {
                "label": "Model",
                "value": "Auto (no Magic Prompt or Quality toggle)"
              }
            ],
            "canvas": {
              "aspectRatios": [
                "1:1",
                "4:3",
                "3:4",
                "3:2",
                "2:3",
                "16:9",
                "9:16"
              ],
              "resolutions": [],
              "onUnsupported": "warn"
            }
          }
        },
        "ideogram-3.0": {
          "name": "Ideogram 3.0",
          "id": "ideogram-3.0",
          "status": "legacy",
          "overrides": {
            "output": {
              "blocks": [
                "prompt",
                "negative",
                "settings"
              ]
            },
            "negative": {
              "mode": "separate",
              "prefix": "NEGATIVE PROMPT",
              "transform": "lowercase"
            },
            "categories": {
              "$avoid": {
                "to": "negative",
                "mode": "separate",
                "prefix": "NEGATIVE PROMPT",
                "transform": "lowercase"
              }
            },
            "settings": [
              {
                "label": "Model",
                "value": "Ideogram 3.0"
              },
              {
                "label": "Style Type",
                "choose": [
                  {
                    "when": "photo",
                    "value": "Realistic"
                  },
                  {
                    "when": "vector",
                    "value": "Design"
                  },
                  {
                    "when": "anime",
                    "value": "Anime"
                  },
                  {
                    "when": "3d",
                    "value": "3D"
                  },
                  {
                    "when": "always",
                    "value": "General"
                  }
                ]
              },
              {
                "label": "Magic Prompt",
                "value": "Off (keep exact details) or Auto"
              }
            ]
          }
        }
      }
    },
    "recraft": {
      "label": "Recraft",
      "currentModel": "Recraft V4.1",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "recraft-models",
          "kind": "models",
          "url": "https://www.recraft.ai/docs/api-reference/models/overview",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "recraft-v41",
          "kind": "models",
          "url": "https://www.recraft.ai/docs/api-reference/models/recraft-v4-1",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "V4.1 unsupported controls (negative_prompt, curated styles, text_layout, no_text) were verified from API docs; Recraft's web app may label or wrap some controls differently."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Updated default to Recraft V4.1 (positive exclusions in prompt, style in prompt or V4 Style reference, _vector model hint for SVGs); moved V3-only controls to recraft-v3 profile.",
          "sources": [
            "recraft-models",
            "recraft-v41"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "recraft-v4.1",
      "rules": {
        "hint": "Paste PROMPT into Recraft V4.1. V4.1 has no separate negative prompt, curated style preset, or no-text toggle (those are V3 features), so style and exclusions are described in the prompt. Attach a V4 Style reference if matching an existing look.",
        "note": "Recraft V4.1 responds strongly to style descriptions inside the prompt (or an attached V4 Style reference) and supports vector SVG output via its vector model.",
        "limits": {
          "hardChars": 10000,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "art_style",
          "color_palette",
          "mood_lighting",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "gpt"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "gpt"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "choose": [
              {
                "when": "vector",
                "value": "Recraft V4.1 Vector (recraftv4_1_vector)"
              },
              {
                "when": "always",
                "value": "Recraft V4.1 (recraftv4_1)"
              }
            ]
          },
          {
            "label": "Style",
            "value": "Described in prompt (or attach a V4 Style reference)"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "recraft-v4.1": {
          "name": "Recraft V4.1",
          "id": "recraftv4_1",
          "status": "current",
          "overrides": {}
        },
        "recraft-v3": {
          "name": "Recraft V3",
          "id": "recraftv3",
          "status": "legacy",
          "overrides": {
            "limits": {
              "hardChars": 1000,
              "idealWords": 150,
              "hardTokens": null,
              "idealTokens": null,
              "negativeHardChars": null
            },
            "output": {
              "blocks": [
                "prompt",
                "negative",
                "settings"
              ]
            },
            "negative": {
              "mode": "separate",
              "prefix": "NEGATIVE PROMPT",
              "transform": "lowercase"
            },
            "categories": {
              "$avoid": {
                "to": "negative",
                "mode": "separate",
                "prefix": "NEGATIVE PROMPT",
                "transform": "lowercase"
              }
            },
            "settings": [
              {
                "label": "Model",
                "value": "Recraft V3"
              },
              {
                "label": "Style preset",
                "choose": [
                  {
                    "when": "photo",
                    "value": "Photorealism"
                  },
                  {
                    "when": "vector",
                    "value": "Vector Illustration"
                  },
                  {
                    "when": "always",
                    "value": "Digital Illustration"
                  }
                ]
              },
              {
                "label": "Avoid text in image",
                "choose": [
                  {
                    "when": "hasTextOrAnnotations",
                    "value": "Off (text requested)"
                  },
                  {
                    "when": "always",
                    "value": "On"
                  }
                ]
              }
            ]
          }
        }
      }
    },
    "leonardo": {
      "label": "Leonardo.Ai",
      "currentModel": "Phoenix 1.0 / Lucid Realism / Lucid Origin",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "leo-models",
          "kind": "models",
          "url": "https://leonardo.ai/models",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "leo-phoenix",
          "kind": "api",
          "url": "https://docs.leonardo.ai/docs/phoenix",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "leo-lucid",
          "kind": "api",
          "url": "https://docs.leonardo.ai/docs/lucid-origin",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "Lucid Origin API docs omit negative_prompt and a third-party guide claims Lucid models lack negative prompts, but official web-UI support on Lucid Origin/Realism was not confirmed; kept separate NEGATIVE PROMPT on default Phoenix 1.0."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Replaced Kino XL and Anime XL with Lucid Realism / Lucid Origin / Phoenix 1.0; added 2,000-character limit from Phoenix & Lucid Origin API docs.",
          "sources": [
            "leo-models",
            "leo-phoenix",
            "leo-lucid"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "phoenix-1.0",
      "rules": {
        "hint": "Paste PROMPT into Leonardo's prompt bar and NEGATIVE PROMPT into Negative Prompt (confirmed on Phoenix 1.0; Lucid models may not use a separate negative box). Set Model, Aspect Ratio, and Dimensions in the sidebar.",
        "note": "Leonardo tends to vary by model, so picking Phoenix 1.0 (supports Negative Prompt) vs Lucid Realism/Origin and setting Prompt Enhance to Off affects adherence.",
        "limits": {
          "hardChars": 2000,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "negative",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "negative",
            "mode": "separate",
            "prefix": "NEGATIVE PROMPT",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "separate",
          "prefix": "NEGATIVE PROMPT",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Dimensions / Resolution: {value}",
            "fallbackFromAr": "Dimensions: {sdSize}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "choose": [
              {
                "when": "photo",
                "value": "Lucid Realism or Phoenix 1.0 (use Phoenix 1.0 for Negative Prompt)"
              },
              {
                "when": "always",
                "value": "Phoenix 1.0 or Lucid Origin"
              }
            ]
          },
          {
            "label": "Prompt Enhance",
            "value": "Off (prompt is already structured)"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "phoenix-1.0": {
          "name": "Phoenix 1.0",
          "id": "phoenix-1.0",
          "status": "current",
          "overrides": {}
        },
        "lucid-realism": {
          "name": "Lucid Realism",
          "id": "lucid-realism",
          "status": "current",
          "overrides": {}
        },
        "lucid-origin": {
          "name": "Lucid Origin",
          "id": "lucid-origin",
          "status": "current",
          "overrides": {}
        }
      }
    },
    "meta": {
      "label": "Meta AI",
      "currentModel": "Muse Image 2",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "meta-muse2",
          "kind": "release",
          "url": "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "Meta has not published a detailed prompt-syntax specification for Muse Image 2; kept conversational natural-language prose."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Updated model name from Muse Image to Muse Image 2.",
          "sources": [
            "meta-muse2"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "muse-image-2",
      "rules": {
        "hint": "Paste straight into Meta AI (Muse Image 2). Conversational natural language with aspect ratio phrased inline and exclusions expressed positively; Meta AI has no negative prompt box.",
        "note": "Meta AI (Muse Image 2) tends to respond well to conversational descriptions and may add its own interpretation to loosely described details.",
        "limits": {
          "hardChars": null,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt"
          ],
          "opening": "create",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "art_style",
          "mood_lighting",
          "color_palette",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "prompt"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "gpt"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "gpt"
        },
        "parameters": {
          "aspectRatio": {
            "to": "prompt",
            "template": "Compose the image in a {orientation}."
          },
          "resolution": {
            "to": "prompt",
            "template": "{resSentence}"
          },
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "muse-image-2": {
          "name": "Muse Image 2",
          "id": "muse-image-2",
          "status": "current",
          "overrides": {}
        }
      }
    },
    "krea": {
      "label": "Krea",
      "currentModel": "Krea 3",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "krea-3",
          "kind": "models",
          "url": "https://www.krea.ai/docs/user-guide/features/krea-3",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "krea-3-api",
          "kind": "api",
          "url": "https://www.krea.ai/docs/developers/krea-3/overview",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Confirmed Krea 3 negative_prompt (1,024-char limit) and native 1K/2K canvas; added >2K resolution note.",
          "sources": [
            "krea-3",
            "krea-3-api"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "krea-3",
      "rules": {
        "hint": "Paste PROMPT into Krea 3 (native 1K/2K canvas) and NEGATIVE PROMPT into Negative Prompt (up to 1,024 chars; skip it if switching to FLUX). Set Model and Aspect Ratio in Krea's controls.",
        "note": "Krea 3 supports plain-language prompts and a separate negative prompt (up to 1,024 characters) at 1K or 2K; FLUX models inside Krea ignore negative prompts.",
        "limits": {
          "hardChars": null,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": 1024
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "negative",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "art_style",
          "mood_lighting",
          "color_palette",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "negative",
            "mode": "separate",
            "prefix": "NEGATIVE PROMPT",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "separate",
          "prefix": "NEGATIVE PROMPT",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "choose": [
              {
                "when": "hasAnnotations",
                "value": "Krea 3 or Ideogram"
              },
              {
                "when": "always",
                "value": "Krea 3 (supports Negative Prompt, up to 1,024 chars) or FLUX (skip Negative Prompt)"
              }
            ]
          },
          {
            "when": "over2k",
            "label": "Resolution note",
            "value": "Krea 3 outputs natively at 1K or 2K; upscale after generation if >2K is needed"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [
            "1K",
            "2K"
          ],
          "onUnsupported": "warn"
        }
      },
      "models": {
        "krea-3": {
          "name": "Krea 3",
          "id": "krea-3",
          "status": "current",
          "overrides": {}
        },
        "krea-2": {
          "name": "Krea 2",
          "id": "krea-2",
          "status": "current",
          "overrides": {}
        },
        "krea-flux": {
          "name": "FLUX (in Krea)",
          "id": "flux-3.1",
          "status": "current",
          "inherits": "flux/flux-3.1",
          "overrides": {}
        }
      }
    },
    "openart": {
      "label": "OpenArt",
      "currentModel": "Multi-model (GPT Image, Nano Banana, Seedream, Kling, Grok)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "openart-help",
          "kind": "models",
          "url": "https://openart.ai/help",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "OpenArt is a multi-model aggregator; negative-prompt support varies by chosen model. Default uses positive exclusions so prompts work across modern models."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Updated model suggestions from legacy FLUX/SDXL to current OpenArt lineup (GPT Image, Nano Banana, Seedream, Kling Image, Grok Imagine) and switched default exclusions to positive framing.",
          "sources": [
            "openart-help"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "openart-default",
      "rules": {
        "hint": "Paste PROMPT into OpenArt's prompt box. Exclusions are written positively to work cleanly across OpenArt's modern models (GPT Image, Nano Banana, Seedream, Kling Image, Grok Imagine). Set Model, Aspect Ratio, and Resolution in the sidebar.",
        "note": "OpenArt is a multi-model studio, so results depend on the model you pick (GPT Image, Nano Banana, Seedream, Kling Image, or Grok Imagine).",
        "limits": {
          "hardChars": null,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "mood_lighting",
          "art_style",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "gpt"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "gpt"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "value": "GPT Image, Nano Banana, Seedream, Kling Image, or Grok Imagine"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "openart-default": {
          "name": "OpenArt (modern models)",
          "id": null,
          "status": "current",
          "overrides": {}
        },
        "openart-gpt": {
          "name": "GPT Image (in OpenArt)",
          "id": "gpt-image-2.6-sunburst",
          "status": "current",
          "inherits": "gpt/gpt-image-2.6-sunburst",
          "overrides": {}
        },
        "openart-nano-banana": {
          "name": "Nano Banana 3 (in OpenArt)",
          "id": "gemini-nano-banana-3",
          "status": "current",
          "inherits": "gemini/nano-banana-3",
          "overrides": {}
        },
        "openart-sdxl": {
          "name": "SDXL (in OpenArt)",
          "id": "sdxl",
          "status": "legacy",
          "inherits": "sd/sdxl",
          "overrides": {}
        }
      }
    },
    "picsart": {
      "label": "Picsart",
      "currentModel": "AI Image Generator / AI Playground",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "picsart-gen",
          "kind": "prompting",
          "url": "https://support.picsart.com/hc/en-us/articles/9242210898589-How-to-use-the-AI-Image-Generator-in-Picsart",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "picsart-play",
          "kind": "models",
          "url": "https://support.picsart.com/hc/en-us/articles/39757906935581-Get-started-with-AI-Playground",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "picsart-neg",
          "kind": "prompting",
          "url": "https://picsart.com/tutorials/how-to-master-negative-prompts-for-ai-image-generation/",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "Picsart AI Playground hosts 200+ models and per-model negative-prompt support was not verified; kept separate NEGATIVE PROMPT for AI Image Generator and noted model dependence."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Noted AI Playground multi-model support; kept existing AI Image Generator negative prompt and style preset pending per-model verification.",
          "sources": [
            "picsart-gen",
            "picsart-play",
            "picsart-neg"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "ai-image-generator",
      "rules": {
        "hint": "Paste PROMPT into Picsart's AI Image Generator (or AI Playground) and NEGATIVE PROMPT where the selected model supports it. Set Model, Aspect Ratio, and Style preset in Picsart's controls.",
        "note": "Picsart's output depends on the chosen model in AI Playground or the Style preset in AI Image Generator.",
        "limits": {
          "hardChars": null,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "negative",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "art_style",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "negative",
            "mode": "separate",
            "prefix": "NEGATIVE PROMPT",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "separate",
          "prefix": "NEGATIVE PROMPT",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Style preset",
            "choose": [
              {
                "when": "photo",
                "value": "Realistic / Photo"
              },
              {
                "when": "vector",
                "value": "Vector / Design"
              },
              {
                "when": "anime",
                "value": "Anime"
              },
              {
                "when": "3d",
                "value": "3D"
              },
              {
                "when": "always",
                "value": "General / Art"
              }
            ]
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "ai-image-generator": {
          "name": "Picsart AI Image Generator",
          "id": null,
          "status": "current",
          "overrides": {}
        },
        "playground-nano": {
          "name": "Nano Banana 3 (in Picsart Playground)",
          "id": "gemini-nano-banana-3",
          "status": "current",
          "inherits": "gemini/nano-banana-3",
          "overrides": {}
        }
      }
    },
    "flux": {
      "label": "FLUX",
      "currentModel": "FLUX 3.1 Image",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "bfl-31",
          "kind": "release",
          "url": "https://bfl.ai/blog/flux-3-1",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "bfl-guide",
          "kind": "prompting",
          "url": "https://docs.bfl.ai/guides/prompting_summary",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "bfl-tech",
          "kind": "prompting",
          "url": "https://docs.bfl.ai/guides/prompting_unified_technical",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "No official token limit is published for FLUX 3.1 Image (the old 512-token cap was FLUX.1 T5), and BFL's prompting guide is written for FLUX 3 Image."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Updated to FLUX 3.1 Image, moved FLUX.1 512-token cap to flux-1-legacy profile, added explicit aspect ratio reminder (defaults to 1:1).",
          "sources": [
            "bfl-31",
            "bfl-guide",
            "bfl-tech"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "flux-3.1",
      "rules": {
        "hint": "Natural prose for FLUX 3.1 Image. FLUX has no negative prompt field, so exclusions are written as positive visual descriptions. Always set Aspect Ratio explicitly (text-to-image defaults to 1:1) and Resolution in your UI or API settings.",
        "note": "FLUX 3.1 Image follows natural descriptive prose well and has no negative prompt field; set aspect_ratio explicitly when you don't want a 1:1 square.",
        "limits": {
          "hardChars": null,
          "idealWords": 200,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "$subjectSpecific",
          "prompt_desc",
          "composition",
          "art_style",
          "mood_lighting",
          "color_palette",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "positive",
            "positiveStyle": "flux"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "positive",
          "positiveStyle": "flux"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}"
          },
          "settingsWhenEmpty": false,
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "flux-3.1": {
          "name": "FLUX 3.1 Image",
          "id": "flux-3.1",
          "status": "current",
          "overrides": {}
        },
        "flux-1-legacy": {
          "name": "FLUX.1 (legacy T5)",
          "id": "flux-1",
          "status": "legacy",
          "overrides": {
            "limits": {
              "hardChars": null,
              "idealWords": null,
              "hardTokens": 512,
              "idealTokens": 256,
              "negativeHardChars": null
            }
          }
        }
      }
    },
    "sd": {
      "label": "Stable Diffusion",
      "currentModel": "SD 3.5 (plus SDXL)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "sd-35",
          "kind": "models",
          "url": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
          "checked": "2026-12-31",
          "status": "verified"
        },
        {
          "id": "sd-core",
          "kind": "models",
          "url": "https://stability.ai/core-models",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "A third-party report claimed Stability AI closed its hosted image API on Dec 10, 2026; unverified and does not affect open/local SD 3.5 or SDXL workflows."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Split into natural-language SD 3.5 default (multi-encoder, no automatic CLIP weights) and legacy SDXL tag/weight profile.",
          "sources": [
            "sd-35",
            "sd-core"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "sd-3.5",
      "rules": {
        "hint": "Natural descriptive prose for Stable Diffusion 3.5 (uses T5 + CLIP text encoders, no automatic tag weights). Paste NEGATIVE PROMPT into its own box. (Use the SDXL profile for legacy 77-token comma tags and (term:1.2) weights.)",
        "note": "Stable Diffusion 3.5 follows natural sentences well and accepts a separate negative prompt; older SDXL workflows still prefer front-loaded comma tags within 77-token CLIP chunks.",
        "limits": {
          "hardChars": null,
          "idealWords": 150,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt",
            "negative",
            "settings"
          ],
          "opening": "none",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [
          "image_type",
          "camera",
          "art_style",
          "$subjectSpecific",
          "prompt_desc",
          "mood_lighting",
          "color_palette",
          "composition",
          "annotations"
        ],
        "categories": {
          "parameters": {
            "to": "settings"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "negative",
            "mode": "separate",
            "prefix": "NEGATIVE PROMPT",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "separate",
          "prefix": "NEGATIVE PROMPT",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "settings",
            "template": "Aspect ratio: {value}"
          },
          "resolution": {
            "to": "settings",
            "template": "Resolution: {value}",
            "fallbackFromAr": "Resolution: {sdSize}",
            "defaultFallback": "Resolution: 1024 x 1024 (native)"
          },
          "extraFlags": []
        },
        "settings": [
          {
            "label": "Model",
            "value": "Stable Diffusion 3.5 (Large / Medium)"
          }
        ],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "sd-3.5": {
          "name": "Stable Diffusion 3.5",
          "id": "sd-3.5",
          "status": "current",
          "overrides": {}
        },
        "sdxl": {
          "name": "SDXL (legacy CLIP tags)",
          "id": "sdxl",
          "status": "legacy",
          "overrides": {
            "hint": "Comma-separated tags front-loaded for CLIP's 77-token limit with mild (term:1.2) style/palette weights. Paste NEGATIVE PROMPT into its own box and use the recommended native resolution.",
            "limits": {
              "hardChars": null,
              "idealWords": null,
              "hardTokens": 75,
              "idealTokens": 60,
              "negativeHardChars": null
            },
            "output": {
              "renderer": "comma",
              "joiner": ", ",
              "blocks": [
                "prompt",
                "negative",
                "settings"
              ]
            },
            "weights": {
              "mode": "apply",
              "factor": 1.2,
              "categories": [
                "art_style",
                "color_palette"
              ],
              "labels": [
                "Medium",
                "Rendering style",
                "Linework",
                "Dominant"
              ]
            },
            "parameters": {
              "aspectRatio": {
                "to": "none"
              },
              "resolution": {
                "to": "settings",
                "template": "Resolution: {value}",
                "fallbackFromAr": "Resolution: {sdSize}",
                "defaultFallback": "Resolution: 1024 x 1024 (SDXL native)"
              },
              "clipNoteOverWords": 65,
              "extraFlags": []
            },
            "settings": []
          }
        }
      }
    },
    "grok": {
      "label": "Grok (Grok Imagine)",
      "currentModel": "Grok Imagine 2.0 (grok-imagine-image-2.0)",
      "revision": 2,
      "lastChecked": "2026-12-31",
      "sources": [
        {
          "id": "xai-img",
          "kind": "api",
          "url": "https://docs.x.ai/developers/model-capabilities/images/generation",
          "checked": "2026-12-31",
          "status": "verified"
        }
      ],
      "uncertainties": [
        "API supports separate aspect_ratio, resolution, and quality parameters, but consumer Grok chat UI controls were not verified; kept inline aspect ratio and resolution in the prompt."
      ],
      "changelog": [
        {
          "revision": 1,
          "date": "2026-12-31",
          "summary": "Named grok-imagine-image-2.0 and noted separate API parameters while keeping consumer chat prose format.",
          "sources": [
            "xai-img"
          ]
        },
        {
          "revision": 2,
          "date": "2026-12-31",
          "note": "Added dedicated camera category key for the Camera Equipment section."
        }
      ],
      "defaultModel": "grok-imagine-2.0",
      "rules": {
        "hint": "Natural-language description for Grok Imagine 2.0 (grok-imagine-image-2.0) with the avoid list as a closing sentence. Paste straight into Grok Imagine (API users can pass aspect_ratio and resolution as separate parameters).",
        "note": "Grok Imagine 2.0 tends to follow natural-language descriptions and may interpret loosely described details freely.",
        "limits": {
          "hardChars": null,
          "idealWords": 200,
          "hardTokens": null,
          "idealTokens": null,
          "negativeHardChars": null
        },
        "output": {
          "renderer": "prose",
          "joiner": " ",
          "blocks": [
            "prompt"
          ],
          "opening": "create",
          "dedupeSubject": true,
          "labeledSections": false,
          "stripForeignSyntax": false
        },
        "order": [],
        "categories": {
          "parameters": {
            "to": "prompt"
          },
          "image_type": {
            "to": "prompt"
          },
          "camera": {
            "to": "prompt"
          },
          "$subjectSpecific": {
            "to": "prompt",
            "keepBuilderOrder": true
          },
          "prompt_desc": {
            "to": "prompt"
          },
          "art_style": {
            "to": "prompt"
          },
          "color_palette": {
            "to": "prompt"
          },
          "mood_lighting": {
            "to": "prompt"
          },
          "composition": {
            "to": "prompt"
          },
          "annotations": {
            "to": "prompt"
          },
          "$avoid": {
            "to": "prompt",
            "mode": "direct",
            "prefix": "Avoid: ",
            "transform": "lowercase"
          }
        },
        "weights": {
          "mode": "strip"
        },
        "textInImage": {
          "labels": [
            "Text to include",
            "Title",
            "Tagline"
          ],
          "quote": "double",
          "preserveLiteralText": true
        },
        "negative": {
          "mode": "direct",
          "prefix": "Avoid: ",
          "transform": "lowercase"
        },
        "parameters": {
          "aspectRatio": {
            "to": "prompt",
            "template": "Use a {value} aspect ratio."
          },
          "resolution": {
            "to": "prompt",
            "template": "{resSentence}"
          },
          "extraFlags": []
        },
        "settings": [],
        "canvas": {
          "aspectRatios": [],
          "resolutions": [],
          "onUnsupported": "ignore"
        }
      },
      "models": {
        "grok-imagine-2.0": {
          "name": "Grok Imagine 2.0",
          "id": "grok-imagine-image-2.0",
          "status": "current",
          "overrides": {}
        }
      }
    }
  }
};
