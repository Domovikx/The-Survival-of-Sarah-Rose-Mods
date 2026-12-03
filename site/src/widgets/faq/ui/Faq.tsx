import { useTranslation } from "react-i18next";

import { LINKS } from "@/shared/config";
import { cx, Section } from "@/shared/ui";

import { styles } from "./Faq.styles";

export const ROOT = "Faq";

export const Faq = () => {
  const { t } = useTranslation();

  return (
    <Section title={t("FAQ")} testId={ROOT}>
      <div className={cx(styles.panel)} data-testid={`${ROOT}--panel`}>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-1`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-1`}>
            {t("Is this an official mod?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-1`}>
            {t("No — an unofficial fan patch, not affiliated with the developers or publishers.")}
          </p>
        </div>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-2`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-2`}>
            {t("Is there adult content?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-2`}>
            {t("Yes — the game is 18+. Download and play only if you are 18 or older.")}
          </p>
        </div>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-3`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-3`}>
            {t("License?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-3`}>
            {t(
              "The voice pack and translation are CC BY-NC 4.0: free to share and adapt with attribution, non-commercial only.",
            )}{" "}
            <a href={LINKS.license} data-testid={`${ROOT}--license-link`}>
              {"CC BY-NC 4.0"}
            </a>
          </p>
        </div>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-5`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-5`}>
            {t("How do I update or remove the mod?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-5`}>
            {t(
              "Open the mod manager: Apply changes updates the patch, Uninstall mod removes it completely. Manual install: delete mods/tssr-ai-voice-pack (and environment.txt if no other mods are installed).",
            )}
          </p>
        </div>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-6`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-6`}>
            {t("Windows warned about the .exe — is it safe?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-6`}>
            {t(
              "The manager is unsigned, so SmartScreen shows More info → Run anyway. The source code is public; the installer only downloads the archives of this release and unpacks them into the game folder.",
            )}
          </p>
        </div>
        <div className={cx(styles.qa)} data-testid={`${ROOT}--item-4`}>
          <h3 className={cx(styles.q)} data-testid={`${ROOT}--q-4`}>
            {t("How to help?")}
          </h3>
          <p className={cx(styles.a)} data-testid={`${ROOT}--a-4`}>
            {t(
              "Tell other players about it: rate the Steam guide and share the patch page. Bugs and suggestions: open an issue on GitHub.",
            )}{" "}
            <a href={LINKS.issues} data-testid={`${ROOT}--issues-link`}>
              {"GitHub Issues"}
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
};
