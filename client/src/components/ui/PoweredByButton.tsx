"use client";

import ZAP from "@/assets/icons/zap.svg";
import styles from "@/styles/sections/mainPage/about.module.scss";
import { useTranslations } from "next-intl";

export const PoweredByButton = () => {
  const t = useTranslations();

  return (
    <button
      className={styles.poweredByButton}
      onClick={() => {
        window.open("https://alfaleadsgroup.com", "_blank");
      }}
    >
      <ZAP />
      {t("about_powered_by")}
    </button>
  );
};
