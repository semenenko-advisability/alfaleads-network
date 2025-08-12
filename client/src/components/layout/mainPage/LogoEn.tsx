"use client";
import { motion } from "framer-motion";
import styles from "@/styles/sections/mainPage/logoEn.module.scss";
import { useTranslations } from "next-intl";

export const LogoEn = () => {
  const t = useTranslations("");

  return (
    <motion.h1
      className={styles.logosContainer}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.3,
        ease: "easeOut",
      }}
    >
      <div className={styles.relativeContainer}>
        <span className={styles.logo_global}>{t("global")}</span>
        <div className={styles.igamingAffiliateContainer}>
          <span className={styles.logo_igaming}>{t("igaming")}</span>
          <span className={styles.logo_affiliate}>{t("affiliate")}</span>
        </div>
      </div>

      <span className={styles.logo_network}>{t("network")}</span>
    </motion.h1>
  );
};
