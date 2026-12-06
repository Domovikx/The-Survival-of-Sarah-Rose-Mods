# Гайд (черновик v2 — после трёх ревью)

## Роли

- **Маркетолог:** 5 сек, «одна дверь», убрать `[0.79+]` из первого токена, ссылка в первом экране, SmartScreen — после шагов, `[olist]` вместо `[list=1]`.
- **Пользователь:** «не сломает сейвы/не забанят» в первых строках, размер загрузки, сэмплы до установки, меньше «no paywall», «demo» с цифрой.
- **Дизайнер:** 5 заголовков `[h2]` вместо 6 `[b]`, Remove влить в Install, ссылка дважды (вверху и в блоке Get it), без квадратной иконки 512 в теле, без кадра, где «Voice: demo» противоречит «complete».

## Решения по спорным пунктам

| Спор                | Решение                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Версия в заголовке  | Оставляем `[0.79+]` **в начале** — требование владельца («версия игры в шапке»); хвост «free»                                 |
| Озвучка в заголовке | **Нет** — бонус, не оффер (владелец 2026-12-05)                                                                               |
| Картинки в теле     | **0 в v2**: единственный кадр меню показывает «Voice: demo» и содержит фон 18+; после фикса BUG-0001 и нового кадра — добавим |
| Счётчики строк      | Ни одного в тексте; вместо них «вся игра, не демо-нарезка»                                                                    |
| Размер              | Одна строка: EN-пак ~833 МБ, демо 16–21 МБ, ядро 18 МБ                                                                        |

## TITLE (49)

````text
[0.79+] Full fan translation — 10 languages, free
```text
## SHORT (≈470)

```text
Every line of The Survival of Sarah Rose in 10 languages — story, menus and tooltips. The whole game, not a demo slice.

Bonus: a complete English voice-over. Demo voice packs for the other languages; Russian in progress.

Two-click install, clean removal. Your saves and achievements stay untouched.
Voice samples and download below.

Requires the base game. 18+.
```text
## Тело

```text
Every line of The Survival of Sarah Rose in 10 languages. Complete English voice-over. Free.

Listen before you install — [url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]voice samples and download[/url]

[h2]What you get[/h2]
[list]
[*][b]All 69,120 lines[/b] — story, menus, tooltips. A full translation, not a demo slice.
[*][b]Nothing breaks.[/b] Saves, achievements and Steam files stay as they are. Remove it — back to English.
[*][b]English is fully voiced.[/b] Russian is in progress, the other languages have demo packs.
[/list]

[h2]Languages[/h2]
[b]Text — complete in 10:[/b] Русский · 简体中文 · Español · Português · Deutsch · 日本語 · Français · Polski · 한국어 · Italiano
[b]Voice:[/b] English complete · Russian in progress · 8 demo packs

[h2]Install[/h2]
[olist]
[*]Open the project page and pick the way: manager or .7z archive.
[*]Manager: Apply changes → Play. Archive: unpack into the game folder.
[*]In game, the badge in the top-right corner opens the mod menu.
[/olist]
The manager is an unsigned .exe, so Windows may warn: More info → Run anyway. No .exe? Use the archive.
Uninstall: one button in the manager, or delete mods/tssr-ai-voice-pack. Saves are untouched.

[h2]FAQ[/h2]
[list]
[*][b]Free?[/b] Yes — no paywall, nothing sold in game.
[*][b]Game updated?[/b] Built for 0.79+. After a major update, grab a fresh build from the project page.
[*][b]Why demo voices in my language?[/b] Voicing every line is a long GPU run: English is done, Russian in progress, the rest are demos. No dates promised.
[*][b]Is it safe?[/b] Text and audio files only, no DLLs. The one unsigned file is the optional manager — that is why SmartScreen warns.
[/list]

[b]Sizes:[/b] core 18 MB · English voice ~833 MB · demo packs 16–21 MB

[h2]Get it[/h2]
[url=https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/]Project page — voice samples, download, FAQ[/url]
[url=https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods/releases]All releases on GitHub[/url]

Unofficial fan work · requires the base game · 18+ · Windows
```text
## Что дальше

1. После ответа Support (HT-5BMN-8YNG-TPQG) — создать новую страницу с этими текстами.
2. Иконка: `2026-12-05--steam-guide-refresh.icon.png` (с фоном, F1).
3. Когда BUG-0001 починим (счётчик «Voice: full») — снять кроп меню и добавить как единственную картинку.
````
