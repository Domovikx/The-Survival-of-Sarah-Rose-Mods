# The Survival of Sarah Rose — AI Voice Pack & Localization (unofficial patch)

Fan-made **localization into 11 languages** and an **AI voice-over** (full English,
demo scope for the other 10 languages) for
**The Survival of Sarah Rose** (Ren'Py, Steam). The patch adds only its own folder to
the game — no game files are touched or redistributed.

|                            |                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------ |
| **Landing (presentation)** | <https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/>                        |
| **Downloads (only here)**  | <https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods/releases/latest>        |
| **Steam guide**            | <https://steamcommunity.com/sharedfiles/filedetails/?id=3733106761>                  |
| **Support**                | [Boosty](https://boosty.to/domovikx) · [Patreon](https://www.patreon.com/c/domovikx) |
| **License**                | [CC BY-NC 4.0](LICENSE) — non-commercial, attribution, 18+                           |

## What you get

- **Text** — 10 languages fully translated: `ru zh es pt de ja fr pl ko it` (69,120 lines each, the whole story). English is the original.
- **Voice** — AI voice acting (synthetic, cloned voices): **full English — 68 357 lines, the whole story**; demo scope in the other 10 languages (1 171–1 397 lines each). 77 distinct voices, emotion matched to the scene.
- **Fonts** — Literata + Noto CJK subsets (SIL OFL), shipped with the core pack so the translated text renders correctly.
- **Format** — Opus 24 kbps mono — the English pack is ~795 MB, demo packs are 15.6–21.3 MB per language.

Everything lives in `mods/tssr-ai-voice-pack/` plus one service file
`environment.txt` in the game root (the engine's search-path contract), so other
mods keep working. Uninstall = delete that folder and the file.

## Install

Downloads are on **GitHub Releases** — start with `main` (required), then add the
voice pack for your language. The one-click manager does both for you.

### Manager (recommended)

1. Download `Sarah-Rose-Mod-Manager-<version>.exe` from the latest release and run
   it (Windows SmartScreen: **More info → Run anyway** — the binary is unsigned).
2. Pick your languages and press **Install**: the manager downloads `main` and the
   voice packs, and shows a **Play** button when done.

### Manual (no manager)

1. Unpack `TSSR-AI-Voice-Pack-main.7z` into the game folder (the one with
   `TheSurvivalofSarahRose.exe`). You should get `mods/tssr-ai-voice-pack/` and
   `environment.txt`.
2. Unpack the voice packs the same way (each adds `ai_voice/<lang>/`).
3. Launch the game → main menu → **Sarah Rose — AI voice & localization** → choose
   the language, toggle the voice.

Close the game before installing — it locks mod files.

## Requirements

- A **purchased copy** of The Survival of Sarah Rose (Steam, Ren'Py 7.4.11).
- Windows (the patch targets the Steam build).
- **Back up your saves** — the game has no Steam Cloud for this title.

## Legal notice

- **Unofficial fan work.** Not affiliated with, endorsed by, or connected to the
  developers or publishers. All rights to the game and its assets belong to their
  holders.
- **AI-generated content.** Every voice line is synthetic; quality and emotional
  accuracy may vary, any resemblance to real voices is coincidental. Translations are
  machine-aided and human-reviewed.
- **Adult content (18+).** The game and the patch contain explicit adult material.
- **"As is", no warranty.** Use at your own risk.
- **Free mods.** The patch is and stays free; donations never gate access to files or
  updates.

Full text, the 18+ notice and disclaimers (English + Русский) — in [`LICENSE`](LICENSE).

## For developers

This repository is the source of truth for the patch; the landing is the hub and
releases are the download channel.

- **patches/ai-voice-pack/** — The patch itself (mirror of the installed folder): mod menu, fonts, translations.
- **patches/ai-voice-pack/po/** — Translation sources: `template.pot` (extracted from the game) + one `.po` per language.
- **patches/ai-voice-pack/audio/** — Generated voice lines per language (`<uid>__<voice>.opus`).
- **patches/ai-voice-pack/casts/** — Voice contracts (character descriptions) and reference clips.
- **patches/ai-voice-pack/tools/** — Pipeline: extract → generate → build → deploy (TypeScript).
- **patches/ai-voice-pack/vortex-extension/** — Vortex game extension sources (game detection, FOMOD deployment).
- **site/** — Landing (Vite + React), deployed to GitHub Pages.
- **.opencode/skills/** — Project tooling: translation, CDP browser automation, release packaging.
- **docs/** — Distribution ledger, naming rules, decisions.

Pipeline in short: text is extracted from the game into `template.pot`, translated
into `po/<lang>.po`, voiced per line (uid = md5 of the English line) by VoxCPM2, then
packed into `.7z` with a FOMOD installer (`npm run build:pack`). Everything is
TypeScript except the model inference itself.

```bash
npm run build:pack        # build dist/*.7z (main + voice packs)
npm run potgen            # regenerate po/template.pot from the game
npm run po:update         # sync po/<lang>.po with the new template
npm run po:check          # integrity check of the po files
npm run typecheck         # TypeScript across the repo and the site
node --test $(find .opencode/skills patches/ai-voice-pack/tools -name "*.test.mts")
```

Contributor/maintainer notes: [`AGENTS.md`](AGENTS.md).

---

# Русская версия (кратко)

Фанатский патч: **перевод на 10 языков** и **полная AI-озвучка на английском**
для **The Survival of Sarah Rose**. Остальные 10 языков озвучены демо-паками.

|           |                                                                                      |
| --------- | ------------------------------------------------------------------------------------ |
| Лендинг   | <https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/>                        |
| Скачать   | <https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods/releases/latest>        |
| Гайд      | <https://steamcommunity.com/sharedfiles/filedetails/?id=3733106761>                  |
| Поддержка | [Boosty](https://boosty.to/domovikx) · [Patreon](https://www.patreon.com/c/domovikx) |

- **Текст:** все 10 языков — полностью, по 69 120 строк (английский — оригинал).
- **Озвучка:** английский — полностью, 68 357 реплик; остальные 10 языков — демо,
  1 171–1 397 реплик. 77 голосов, эмоция под сцену, Opus 24 кбит/с.
- **Установка:** скачать менеджер (`Sarah-Rose-Mod-Manager-*.exe`) из последнего
  релиза и нажать «Install» — он поставит ядро и выбранные языки. Вручную:
  распаковать `TSSR-AI-Voice-Pack-main.7z` (7-Zip) в папку игры (где
  `TheSurvivalofSarahRose.exe`), затем нужные голосовые пакеты; в игре открыть
  меню мода (бейдж справа сверху) и выбрать язык.
- **Нужна купленная игра.** Патч добавляет только `mods/tssr-ai-voice-pack/` и
  `environment.txt`; удаление = удалить их. Сделайте резервную копию сохранений.
- **18+**, неофициальная работа, «как есть», бесплатно (CC BY-NC 4.0).
