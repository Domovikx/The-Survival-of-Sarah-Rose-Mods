/** Ключи localStorage (паттерн из CV-for-alpha). */
export const STORAGE_KEYS = {
  lang: "tssr-lang",
  theme: "tssr-theme",
} as const;

export const LINKS = {
  // Каналы 2026-12-03: лендинг — хаб, скачивание — GitHub Releases, спрос —
  // руководство Steam, поддержка — Boosty (Patreon снят с лендинга 2026-12-16:
  // выплат для Беларуси нет, оставляем ненавязчиво только Boosty).
  // Nexus и Ko-fi депрекейтнуты: ссылок на них в бандле быть не должно.
  github: "https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods",
  issues: "https://github.com/Domovikx/The-Survival-of-Sarah-Rose-Mods/issues",
  steam: "https://store.steampowered.com/app/2166470/The_Survival_of_Sarah_Rose/",
  /** Гайд в Steam: лайки и комментарии — основной канал спроса на озвучку. */
  steamGuide: "https://steamcommunity.com/sharedfiles/filedetails/?id=3851658969",
  /** Обсуждение в хабе игры — работает, пока гайд скрыт модерацией. */
  steamThread: "https://steamcommunity.com/app/2166470/discussions/0/567052848807058683/",
  boosty: "https://boosty.to/domovikx",
  license: "https://creativecommons.org/licenses/by-nc/4.0/",
} as const;
