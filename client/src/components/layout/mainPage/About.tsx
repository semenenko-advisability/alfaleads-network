import ZAP from "@/assets/icons/zap.svg";
import { ActionButton } from "@/components/ui/ActionButton";
import styles from "@/styles/sections/mainPage/about.module.scss";
import { useTranslations } from "next-intl";
import Link from "next/link";
import React from "react";

export const About = () => {
  const t = useTranslations();
  return (
    <section className={styles.about}>
      <button
        className={styles.poweredByButton}
        onClick={() => {
          window.open("https://alfaleadsgroup.com", "_blank");
        }}
      >
        <ZAP />
        {t("about_powered_by")}
      </button>

      <h2 className={styles.aboutText}>
        <span className={styles.translatedText}>{t("about_title")}</span>{" "}
        {t("about_description_1")}
      </h2>

      <div className={styles.aboutContainer}>
        <div className={styles.actionButtonsContainer}>
          <Link href="/affiliates" passHref>
            <ActionButton text={t("affiliates")} />
          </Link>
          <Link href="/advertisers" passHref>
            <ActionButton text={t("advertisers")} secondaryColor />
          </Link>
        </div>

        <span className={styles.aboutSourcesContainer}>
          <p className={styles.sourcesTitle}>{t("about_sources_title")}</p>
          <h3 className={styles.sources}>{t("about_sources")}</h3>
        </span>

        <div className={styles.mobile_actionButtonsContainer}>
          <Link href="/affiliates" passHref>
            <ActionButton text={t("affiliates")} />
          </Link>
          <Link href="/advertisers" passHref>
            <ActionButton text={t("advertisers")} secondaryColor />
          </Link>
        </div>
      </div>
    </section>
  );
};
