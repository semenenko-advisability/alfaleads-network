import { ActionButton } from "@/components/ui/ActionButton";
import React from "react";
import { PoweredByButton } from "../../ui/PoweredByButton";
import { getTranslations } from "next-intl/server";
import styles from "@/styles/sections/mainPage/about.module.scss";

export const About = async () => {
  const t = await getTranslations();
  return (
    <section className={styles.about}>
      <PoweredByButton />

      <h2 className={styles.aboutText}>
        <span className={styles.translatedText}>{t("about_title")}</span>{" "}
        {t("about_description_1")}
      </h2>

      <div className={styles.aboutContainer}>
        <div className={styles.actionButtonsContainer}>
          <ActionButton href="/affiliates" text={t("affiliates")} />
          <ActionButton
            href="/advertisers"
            text={t("advertisers")}
            secondaryColor
          />
        </div>

        <span className={styles.aboutSourcesContainer}>
          <p className={styles.sourcesTitle}>{t("about_sources_title")}</p>
          <h3 className={styles.sources}>{t("about_sources")}</h3>
        </span>

        <div className={styles.mobile_actionButtonsContainer}>
          <ActionButton href="/affiliates" text={t("affiliates")} />
          <ActionButton
            href="/advertisers"
            text={t("advertisers")}
            secondaryColor
          />
        </div>
      </div>
    </section>
  );
};
