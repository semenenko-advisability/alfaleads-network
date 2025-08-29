import React from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { PoweredByButton } from "../../ui/PoweredByButton";
import { getLocale, getTranslations } from "next-intl/server";
import { SOURCES_WE_WORK_WITH } from "@/constants/sourcesWeWorkWith";
import Marquee from "react-fast-marquee";
import { SouceWeWorkWith } from "@/components/ui/SouceWeWorkWith";
import styles from "@/styles/sections/mainPage/about.module.scss";

export const About = async () => {
  const t = await getTranslations();
  const locale = await getLocale();

  const repeat = 3;
  const sources = Array.from(
    { length: repeat },
    () => SOURCES_WE_WORK_WITH
  ).flat();

  return (
    <section className={styles.about}>
      <div className={styles.aboutButtonsContainer}>
        <PoweredByButton />
        <div
          className={`${styles.actionButtonsContainer} ${
            locale === "ru" ? styles.RUtranslatedText : styles.ENtranslatedText
          }`}
        >
          <ActionButton href="/affiliates" text={t("affiliates")} />
          <ActionButton
            href="/advertisers"
            text={t("advertisers")}
            secondaryColor
          />
        </div>
      </div>

      <h2 className={styles.aboutText}>
        <span className={styles.translatedText}>{t("about_title")}</span>{" "}
        {t("about_description_1")}
      </h2>

      <h3 className={styles.sourcesTitle}>{t("about_sources_title")}</h3>

      <div className={styles.sourcesContainer}>
        <Marquee
          speed={60}
          gradient={false}
          pauseOnHover={false}
          className={styles.sourcesMarquee}
        >
          {sources.map((source, index) => (
            <SouceWeWorkWith source={source.title} key={index} />
          ))}
        </Marquee>
      </div>

      <div className={styles.mobile_actionButtonsContainer}>
        <ActionButton href="/affiliates" text={t("affiliates")} />
        <ActionButton
          href="/advertisers"
          text={t("advertisers")}
          secondaryColor
        />
      </div>
    </section>
  );
};
