"use client";
import { useTranslations } from "next-intl";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { motion } from "framer-motion";
import styles from "@/styles/sections/mainPage/logoRu.module.scss";

export const LogoRu = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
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
      {isMobile ? (
        <>
          <span className={styles.logo_global_ru}>
            {t("global_ru_first_part_mobile")}
          </span>
          <span className={styles.logo_global_ru}>
            {t("global_ru_second_part_mobile")}
          </span>
        </>
      ) : (
        <span className={styles.logo_global_ru}>{t("global")}</span>
      )}

      <span className={styles.logo_igaming_ru}>{t("igaming")}</span>

      <div className={styles.affiliateAndNetworkContainer}>
        <span className={styles.logo_affiliate_ru}>{t("affiliate")}</span>
        <span className={styles.logo_network_ru}>{t("network")}</span>
      </div>
    </motion.h1>
  );
};
