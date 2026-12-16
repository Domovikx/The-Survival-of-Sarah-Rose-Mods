# Nexus — changelog 1.0.3 и правки страницы мода

Страница: `https://www.nexusmods.com/games/11043/mods/1/edit`
(мод «AI Voice Pack and Localization», game_id 11043, modId 1).

Правила: без донат-блоков; описание — только реальный ввод в SCEditor
(программная установка `textarea.value` не сохраняется); версия файла
заливается **один раз** (повтор создаёт дубль); файлы — без `.exe/.cmd/.ps1`
внутри архивов.

## Что меняется в версии

- Содержимое: русский голосовой пак из демо стал полным (68 357 реплик);
  в `main` обновился `catalog/progress.json` (счётчики языков).
- EN-пак и девять демо-паков не менялись.
- План файлов: `Main pack` и `Voice RU` → версия `1.0.3`,
  `archive_existing_file: true`, `update_mod_version` — у Main.
  Если сборка задела другие паки, заливать все 12 одной версией.

## Changelog (EN)

```text
1.0.3 — Russian voice-over is complete.

Russian is now voiced end to end: 68,357 of 68,357 lines, the same coverage as English, with the same cast of 77 voices. The Russian voice pack grows from a demo to the full story; the previous file stays in the archive.

English stays fully voiced (68,357 lines). Text has been complete in 10 languages since 1.0.2. The other nine languages keep demo voice packs (1,171–1,284 lines each).

No changes to the mod folder layout, saves or requirements. Update by replacing Main and Voice RU; nothing else needs to be re-downloaded.
```

Отправка: `POST /v3/mods/1/changelogs` (append) — либо поле Changelog в UI.

## Name (поле страницы)

```text
AI Voice Pack and Localization - 11 languages (EN + RU full voice)
```

## Summary (short description, обычный textarea)

```text
Unofficial fan patch: full AI voice-over in English and Russian (68,357 lines each) and translations into 10 languages. Demo voice packs for the other nine. Free. Requires the purchased game.
```

## Full description (BBCode, SCEditor)

```text
[size=4][b]Voice-over[/b][/size]
[b]Complete in English and Russian:[/b] 68,357 lines each — the whole story, start to finish, with 77 cloned voices and emotion matched to the scene. Demo voice packs for the other nine languages (1,171–1,284 lines each) let you hear the cast before a full run.

[size=4][b]Description[/b][/size]
Unofficial fan patch for [b]The Survival of Sarah Rose[/b]: an AI voice-over plus translations into [b]10 languages[/b]. English is the original.

[list]
[*][b]Text[/b] — complete in 10 languages: Russian, Chinese (Simplified), Spanish, Portuguese, German, Japanese, French, Polish, Korean, Italian. 69,120 lines each: story, menus and tooltips.
[*][b]Voice[/b] — complete in English and Russian; demo packs for the other nine languages.
[*][b]Nothing breaks[/b] — the patch adds files under mods/ only; game files, saves and achievements are untouched.
[/list]

[i]AI disclosure: all voices in this pack are AI-generated (voice cloning). Translations are machine-aided and human-reviewed.[/i]

[size=4][b]Installation[/b][/size]
The archives carry a FOMOD installer: install with Vortex, or unpack them into the game folder (the one with TheSurvivalofSarahRose.exe). Install the core pack first, then the voice pack for your language. Close the game before installing — it locks mod files.
[b]Update[/b] — install the new files over the old ones; the mod folder is replaced atomically.
[b]Uninstall[/b] — delete mods/tssr-ai-voice-pack and environment.txt. Saves stay as they are.

[size=4][b]Features[/b][/size]
[list]
[*]77 cloned voices for characters and narration
[*]Per-line emotions: the voice matches the scene
[*]Opus 24 kbps mono — demo packs 16–22 MB, full voice packs around 800 MB
[*]Language switcher in the in-game mod menu (badge in the top-right corner)
[*]A line without voice plays silently — no crashes
[*]Atomic mod folder — no game files modified
[/list]

[size=4][b]Requirements[/b][/size]
[list]
[*]The Survival of Sarah Rose 0.79+ (purchased game, Steam)
[*]Windows; no mod manager required (Vortex supported)
[*]18+
[/list]

[size=4][b]Links[/b][/size]
[url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]Project page — voice samples, FAQ and downloads[/url]

[size=4][b]Credits[/b][/size]
Game by HappyDaedalus. This patch is an unofficial fan work (CC BY-NC 4.0), not affiliated with the developers. Text and audio files only — no DLLs.
```

## Проверить после сохранения

- Чистый reload страницы: name, summary и описание — новые, BBCode отрендерился,
  ссылка обёрнута в linkfilter Nexus.
- `GET /api/flamework/mods/files` — `Main` и `Voice RU` версии `1.0.3`,
  статус скана `VERIFIED` (не `QUARANTINED`), `update_mod_version` сработал
  один раз.
- Скачивание обоих файлов открывается; страница не «Awaiting approval»-скрыта
  от публики (если игра ещё в ревью — публикация ждёт апрува, файлы при этом
  заливаются).
- В описании нет донат-ссылок и упоминаний `install.cmd` (в текущем тексте
  страницы они ещё есть — устарели с переходом на FOMOD).

## Открытые вопросы

1. Версия `1.0.3` — подтвердить (текущая на Nexus — `1.0.2`).
2. Заливать только `Main` + `Voice RU` или все 12 файлов одной версии.
3. Nexus разрешает внешние донат-ссылки, но в этом тексте их нет — оставляем
   так (решение владельца при публикации).
