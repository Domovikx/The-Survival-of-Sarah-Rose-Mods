# Гайд TSSR `3851658969` — лист правок на копипаст

**Статус: ПРИМЕНЕНО 2026-12-07, 19:07–19:52.** Все четыре пункта сохранены, гайд
виден (баннер проверки снят). Файл остаётся как запись финальных текстов.

**Порядок:** сначала разделы (1→3), **шапку — последней**. На первом отказе
(`Failure 15`) остановиться и не долбить.

> ⛔ **В шапку («Основную информацию») ссылки не добавляем НИКОГДА.**
> Фильтр срезает ссылку (`{ССЫЛКА УДАЛЕНА}`) → автопроверка → правки блокируются
> на дни. Ссылки живут только в разделах через `[url]`.
>
> ⛔ **Везде в Steam ссылка оформляется тегом** `[url=…]текст[/url]`. Голый URL
> и «домен без `https://`» бот режет так же; после сохранения проверять, что в
> тексте нет `http` без тега и нет `{ССЫЛКА УДАЛЕНА}`.

## 1. Languages — раздел `9558725` ✅ сохранено 19:07

```text
[previewimg=49053985;sizeFull,inline;Full text in 10 languages]Full text in 10 languages[/previewimg]

All ten translations are installed at once and switch inside the game from the mod menu (the badge in the top-right corner) — nothing else to download.

• Chinese (Simplified) — 简体中文
• Russian — Русский
• Spanish — Español
• Portuguese — Português
• German — Deutsch
• Japanese — 日本語
• French — Français
• Polish — Polski
• Korean — 한국어
• Italian — Italiano

English is the original language: remove the patch and the game is back to English.

Voice-over: complete in English; Russian in progress; demo packs for the other 9 languages.
```

Почему: SEO как в TCNN `3849962976` — по строке на язык, Steam индексирует
нативные названия. Порядок — `config/language-priority.json`. Демо-паков девять
(не восемь, как в текущем тексте).

## 2. Install — раздел `9558729` ✅ сохранено 19:11

```text
[b]Download[/b]
[list]
[*][url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]Project page[/url] — voice samples, FAQ and the download buttons.
[*][url=https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods/releases]All releases on GitHub[/url] — direct .7z archives of every version.
[/list]

[b]Steps[/b]
[olist]
[*]Open the project page and pick the way: manager or .7z archive.
[*]Manager: Apply changes → Play. Archive: unpack into the game folder.
[*]In game, the badge in the top-right corner opens the mod menu.
[/olist]
The manager is an unsigned .exe, so Windows may warn: More info → Run anyway. No .exe? Use the archive.
Uninstall: one button in the manager, or delete mods/tssr-ai-voice-pack. Saves are untouched.
Voice packs download separately: text alone is 18 MB, English voice ~833 MB, demo packs 16–22 MB.
```

Что изменилось против живого: добавлена последняя строка про отдельные паки
озвучки. Ссылки уже стоят (сохранены 2026-12-07).

## 3. FAQ — раздел `9558733` ✅ сохранено 19:33

```text
[list]
[*][b]Free?[/b] Yes — no paywall, nothing sold in game.
[*][b]Game updated?[/b] Built for 0.79+. After a major update, grab a fresh build from the project page.
[*][b]Why demo voices in my language?[/b] Voicing every line is a long GPU run: English is done, Russian in progress, the rest are demos. No dates promised.
[*][b]Is it safe?[/b] Text and audio files only, no DLLs. The one unsigned file is the optional manager — that is why SmartScreen warns.
[/list]

[b]Sizes:[/b] core 18 MB · English voice ~833 MB · demo packs 16–22 MB
```

Что изменилось: `16–21` → `16–22 MB` (сверено с `dist/`: 15.6–21.3 MiB).

## 4. Шапка — «Основная информация» (`editguide/?id=3851658969`) ✅ сохранено 19:52

Описание — **чистый текст, без единой ссылки**; убирает остаток
`{ССЫЛКА УДАЛЕНА}`.

```text
Every line of The Survival of Sarah Rose in 10 languages — story, menus and tooltips. The whole game, not a demo slice.

Bonus: a complete English voice-over. Demo voice packs for the other languages; Russian in progress.

Two-click install, clean removal. Your saves and achievements stay untouched.
Voice samples and download below.

Requires the base game. 18+.
```

Заголовок не меняем: `[0.79+] Full fan translation — 10 languages, free`

## Чего в гайде нет

- `Get it` — удалён владельцем (дублировал ссылки из `Install`, DRY). **Не
  восстанавливать.**
- Строка `Unofficial fan work · requires the base game · 18+ · Windows` ушла
  вместе с ним. При желании — одной строкой в конец `Install` (опционально):
  `Unofficial fan work · requires the base game · 18+ · Windows`

## Как применять

- UI: `editguidesubsection/?id=3851658969&sectionid=<id>` → вставить текст →
  «Сохранить».
- Если редактор не грузит JS (jQuery с CDN режется): `POST
/sharedfiles/setguidesubsection` с `id, sectionid, title, description,
sessionid` (`sessionid` — hidden-поле страницы) → JSON `{"success":1}`.
- После каждой правки проверять прямую ссылку: нет баннера «временно скрыта».
