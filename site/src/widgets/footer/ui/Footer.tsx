import { useTranslation } from "react-i18next";

import { FEATURES, LINKS } from "@/shared/config";
import { BoostyIcon, Container, cx, GitHubIcon, PatreonIcon, SteamIcon } from "@/shared/ui";

import { styles } from "./Footer.styles";

export const ROOT = "Footer";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className={cx(styles.footer)} data-testid={ROOT}>
      <Container>
        <p data-testid={`${ROOT}--disclaimer`}>
          {t(
            "Unofficial fan work. All rights to the original game belong to its rights holders. Use at your own risk.",
          )}
        </p>
        <ul className={cx(styles.links)} aria-label={t("Links")} data-testid={`${ROOT}--links`}>
          <li>
            <a href="#support" data-testid={`${ROOT}--link-support`}>
              {t("Support the project")}
            </a>
          </li>
          <li>
            <a
              className={cx(styles.link)}
              href={LINKS.boosty}
              data-testid={`${ROOT}--link-boosty`}
              rel="noopener"
            >
              <BoostyIcon size={15} />
              {"Boosty"}
            </a>
          </li>
          <li>
            <a
              className={cx(styles.link)}
              href={LINKS.patreon}
              data-testid={`${ROOT}--link-patreon`}
              rel="noopener"
            >
              <PatreonIcon size={15} />
              {"Patreon"}
            </a>
          </li>
          <li>
            <a
              className={cx(styles.link)}
              href={LINKS.github}
              data-testid={`${ROOT}--link-github`}
              rel="noopener"
            >
              <GitHubIcon size={15} />
              {"GitHub"}
            </a>
          </li>
          {FEATURES.steamGuide ? (
            <li>
              <a
                className={cx(styles.link)}
                href={LINKS.steamGuide}
                data-testid={`${ROOT}--link-guide`}
                rel="noopener"
              >
                <SteamIcon size={15} />
                {t("Steam guide")}
              </a>
            </li>
          ) : null}
          <li>
            <a className={cx(styles.link)} href={LINKS.steam} data-testid={`${ROOT}--link-steam`}>
              {"Steam"}
            </a>
          </li>
          <li>
            <a href={LINKS.license} data-testid={`${ROOT}--link-license`}>
              {"CC BY-NC 4.0"}
            </a>
          </li>
          <li>
            <b data-testid={`${ROOT}--age`}>{"18+"}</b>
          </li>
        </ul>
      </Container>
    </footer>
  );
};
