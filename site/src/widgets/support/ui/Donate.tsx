import { useTranslation } from "react-i18next";

import { LINKS } from "@/shared/config";
import { BoostyIcon, cx, PatreonIcon, Section } from "@/shared/ui";

import { styles } from "./Support.styles";

/**
 * Донат — отдельный блок ПОСЛЕ скачивания (решение 2026-11-15 по данным
 * исследований конверсии): бесплатные действия (endorse, оценка гайда) стоят
 * сразу после демо, а просьба о деньгах — там, где файл уже получен. Порядок
 * «сначала бесплатно, потом деньги» даёт лучший отклик, чем один смешанный блок.
 *
 * Стили общие с Support — это один слайс (`widgets/support`), поэтому
 * `Support.styles.ts` здесь не дублируется.
 */
export const ROOT = "Donate";

export const Donate = () => {
  const { t } = useTranslation();

  return (
    <Section id="donate" title={t("Donation")} testId={ROOT}>
      <div className={cx(styles.panel)} data-testid={`${ROOT}--panel`}>
        <p className={cx(styles.lead)}>
          {t("A donation on Boosty or Patreon pays for the AI and the hours behind the voice")}
        </p>

        <div className={cx(styles.row)}>
          <a className={cx(styles.btn)} href={LINKS.boosty} data-testid={`${ROOT}--boosty`} rel="noopener">
            <BoostyIcon size={16} />
            {"Boosty"}
          </a>
          <a className={cx(styles.btn)} href={LINKS.patreon} data-testid={`${ROOT}--patreon`} rel="noopener">
            <PatreonIcon size={16} />
            {"Patreon"}
          </a>
        </div>

        <p className={cx(styles.thanks)}>
          {t("Thank you. Every star and every donation is visible — a donation is literally the next language's voice acting.")}
        </p>
      </div>
    </Section>
  );
};
