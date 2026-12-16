# Steam-гайд `3851658969` — правки под «RU полный» + пост в хаб

Черновик на копипаст. Применять по одному сохранению на цикл автопроверки
(5–15 мин), на первом `Failure code: 15` остановиться. Шапка — последней.

> Правила (2026-12-07): в «Основной информации» ссылок нет вообще; в разделах
> ссылки только `[url=…]текст[/url]`; голый URL и «домен без https» бот режет.
> После каждого сохранения проверять прямую ссылку: нет баннера «временно
> скрыта», нет `{ССЫЛКА УДАЛЕНА}`.

Живые разделы: `What you get` (`9558721`), `Languages` (`9558725`), `Install`
(`9558729`), `FAQ` (`9558733`). Все четыре существуют — новых не создаём.

## 1. What you get — раздел `9558721`

Меняем формулировки про озвучку (EN + RU полные). Картинку и ссылку на лендинг
оставляем как есть.

```text
[previewimg=49053981;sizeFull,inline;Full fan translation — 10 languages]Full fan translation — 10 languages[/previewimg]

Every line of The Survival of Sarah Rose in 10 languages. Complete voice-over in English and Russian. Free.

Listen before you install — [url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]voice samples and download[/url]

[list]
[*][b]All 69,120 lines[/b] — story, menus, tooltips. A full translation, not a demo slice.
[*][b]Nothing breaks.[/b] Saves, achievements and Steam files stay as they are. Remove it — back to English.
[*][b]English and Russian are fully voiced.[/b] The other nine languages have demo packs.
[/list]
```

## 2. Languages — раздел `9558725`

Изменилась только последняя строка про озвучку. Первую строку с
`[previewimg=49053985;…]` не трогать — это картинка раздела.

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

Voice-over: complete in English and Russian; demo packs for the other nine languages.
```

## 3. FAQ — раздел `9558733`

```text
[list]
[*][b]Free?[/b] Yes — no paywall, nothing sold in game.
[*][b]Game updated?[/b] Built for 0.79+. After a major update, grab a fresh build from the project page.
[*][b]Why demo voices in my language?[/b] A full voice-over is a long run per language: English and Russian are complete, the other nine are demos. The next language follows the vote in the Steam discussion — no dates promised.
[*][b]Is it safe?[/b] Text and audio files only, no DLLs. The one unsigned file is the optional manager — that is why SmartScreen warns.
[/list]

[b]Sizes:[/b] core 18 MB · English voice ~833 MB · Russian voice ~917 MB · demo packs 16–22 MB
```

Цифру `<size>` заменить на размер `dist/TSSR-AI-Voice-Pack-voice-ru.7z` из
новой сборки. Если RU-пак выйдет за 1000 MB, писать `~<size> GB` (одна цифра
после запятой).

## 4. Шапка — «Основная информация» (`editguide/?id=3851658969`), ПОСЛЕДНЕЙ

Описание — чистый текст, **без единой ссылки**.

```text
Every line of The Survival of Sarah Rose in 10 languages — story, menus and tooltips. The whole game, not a demo slice.

Bonus: complete voice-over in English and Russian. Demo voice packs for the other nine languages.

Two-click install, clean removal. Your saves and achievements stay untouched.
Voice samples and download below.

Requires the base game. 18+.
```

Заголовок не меняем: `[0.79+] Full fan translation — 10 languages, free`.

## 5. Пост в обсуждение хаба

Заголовок (≤128 символов):

```text
Russian voice-over is complete — full voice in English and Russian
```

Текст (BBCode; лендинг-фёрст, донатов нет):

```text
[b]The Russian voice-over is complete.[/b]

All 68,357 lines of The Survival of Sarah Rose are now voiced in Russian — the whole story, start to finish, with the same cast of 77 voices as the English track. The text was already fully translated into 10 languages; now two of them are voiced end to end. The other nine languages keep demo packs (1,171–1,284 lines) so you can hear the cast before a full run.

Download the fresh build and the Russian voice pack from the project page — [url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]voice samples, FAQ and downloads[/url]. Saves and achievements are untouched; uninstall deletes one folder.

Free, no paywall. Requires the base game, 18+.
```

Публикация: UI-форма темы сломана (jQuery с заблокированного CDN), путь —
`POST https://steamcommunity.com/forum/<forumOwnerId>/General/createtopic/0/`
с `sessionid`, `appid=2166470`, `topic`, `text`, `subforum=General_0`.
`forumOwnerId` взять из `InitializeForum("General_<id>", …)` на странице
обсуждений TSSR (число TCNN `45567870` не подходит). `/0/` в URL обязателен.
