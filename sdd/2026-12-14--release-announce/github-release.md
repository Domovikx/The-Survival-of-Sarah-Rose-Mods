# Full Russian voice-over — English and Russian voiced end to end

Fan patch for **The Survival of Sarah Rose**: localization into 10 languages and
an AI voice-over. This release brings the Russian voice-over to full coverage,
matching English.

## What's new

- **Russian voice-over is complete: 68,357 of 68,357 lines** — the whole story,
  start to finish, with no demo slice. Same cast of 77 cloned voices as the
  English track.
- **English voice-over stays complete: 68,357 of 68,357 lines.**
- **Text is complete in 10 languages** — 69,120 lines each: Russian, Chinese
  (Simplified), Spanish, Portuguese, German, Japanese, French, Polish, Korean,
  Italian. English is the original.
- **Demo voice packs for the other nine languages** (1,171–1,284 lines each) let
  you hear the cast before a full run.
- No layout changes: same mod folder, same saves, no new dependencies.

## Downloads

Start with `main`, then add the voice pack for your language. The optional
manager does both in one click.

| Asset                                         | What it is                                                  | Size     |
| --------------------------------------------- | ----------------------------------------------------------- | -------- |
| `TSSR-AI-Voice-Pack-main.7z`                  | Core: 10 translations, fonts, mod menu. No audio.           | 18 MB    |
| `TSSR-AI-Voice-Pack-voice-ru.7z`              | Russian voice-over, complete — 68,357 lines                 | ~917 MB  |
| `TSSR-AI-Voice-Pack-voice-en.7z`              | English voice-over, complete — 68,357 lines                 | ~833 MB  |
| `TSSR-AI-Voice-Pack-voice-<lang>.7z` (×9)     | Demo voices: zh, es, pt, de, ja, fr, pl, ko, it             | 16–22 MB |
| `Sarah-Rose-Mod-Manager-v2026.12.14-0913.exe` | Optional one-click manager (unsigned, outside the archives) | ~5.5 MB  |

Audio is Opus 24 kbps mono.

## Requirements

- A purchased copy of **The Survival of Sarah Rose**, version **0.79+**
  (Windows, Steam build).
- **18+** — the game and the patch contain explicit adult material.
- Back up your saves: the game has no Steam Cloud.

## Install

Close the game first — it locks mod files.

- **Manager:** download `Sarah-Rose-Mod-Manager-v2026.12.14-0913.exe`, pick your languages,
  press Install. Windows SmartScreen warns about the unsigned binary:
  More info → Run anyway.
- **Archive:** unpack `TSSR-AI-Voice-Pack-main.7z` into the game folder (the one
  with `TheSurvivalofSarahRose.exe`), then unpack the voice packs the same way.
  You should get `mods/tssr-ai-voice-pack/` and `environment.txt` in the game
  root.
- **Vortex:** install the archives from file; they carry a FOMOD installer.

In game, the badge in the top-right corner opens the mod menu: choose the
language, toggle the voice.

## Update

Install the new files over the old ones — the mod folder is replaced atomically.
Saves are not touched. If you only need the new Russian voice, replacing
`voice-ru` is enough.

## Uninstall

Delete `mods/tssr-ai-voice-pack` (and `environment.txt` if no other mod uses it),
or press Uninstall in the manager. Saves and achievements stay as they are.

## Safety

The `.7z` archives contain text, audio and config files only (`.rpy`, `.opus`,
`.json`, FOMOD `.xml`) — **no executables, no DLLs, no loaders**. The single
binary in the release is the optional manager `.exe`, published outside the
archives. The patch adds files under `mods/` only and does not modify game
files.

Unofficial fan work, not affiliated with the developers. Free, no paywall;
donations never gate files or updates.

## SHA-256

```text
367aeed9fcb469abd3f81ed1f7751fced7a5826c66d961e2ddee0ef99e95a740  TSSR-AI-Voice-Pack-main.7z
d35a893f2cd9707ee871c140c76fcfdec86259b58c072ec4f778ad4e0b5f75d4  TSSR-AI-Voice-Pack-voice-ru.7z
5e0f1308544649174c32ea8c1701574506fe0a1fa6cb9913a496a4f55f4aab85  TSSR-AI-Voice-Pack-voice-en.7z
429607e9038273b3d6983972d05ec03da178822a1e057f68187cb43dd0543ff8  TSSR-AI-Voice-Pack-voice-zh.7z
1fd36dd467108e2b958ba5f318f098b2ceb1129b13ee6c67f68e0aeb7ee38431  TSSR-AI-Voice-Pack-voice-es.7z
149c8804228a07503badc66a8ca47f6ef3f086cb5a5fdd8fb2b902fc308fe670  TSSR-AI-Voice-Pack-voice-pt.7z
a1cb84e506f090615ae848405b2a62ac2d66fed8414a5e75c19d334ad1955fd1  TSSR-AI-Voice-Pack-voice-de.7z
3a0bffbe2dc03f8a32567cc0905507f2a186737a44675cc4d30af400dacb25c2  TSSR-AI-Voice-Pack-voice-ja.7z
50fa4eb91e865ffee717cc35580e64dc1f22cccec6a407e0e5ec95355e93734a  TSSR-AI-Voice-Pack-voice-fr.7z
5016187b34a53b49b49ffce941b1a70cde6029de8cbd5ff3c7cc75d458c5fbb4  TSSR-AI-Voice-Pack-voice-pl.7z
b4f98c0d3da776cd2d3b988df14ccb2b219ad991d3b84fc7746596b28662dbde  TSSR-AI-Voice-Pack-voice-ko.7z
8d00592052cc7853bf35d04706282f0a817f69aa1ae22d9363bf363a4810db63  TSSR-AI-Voice-Pack-voice-it.7z
3ccd39c210f5de5537d9c85bfeb119db68f5aa3eb36c1d80eacda8bead2aa461  Sarah-Rose-Mod-Manager-v2026.12.14-0913.exe
```

Project page with voice samples, FAQ and download buttons:
<https://domovikx.github.io/The-Survival-of-Sarah-Rose-Mods/>
