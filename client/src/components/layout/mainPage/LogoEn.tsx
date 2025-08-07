import styles from "@/styles/sections/mainPage/logoEn.module.scss";
import { useTranslations } from "next-intl";

export const LogoEn = () => {
  const t = useTranslations("");
  return (
    <h1 className={styles.logosContainer}>
      <div className={styles.relativeContainer}>
        <span className={styles.logo_global}>{t("global")}</span>
        <div className={styles.igamingAffiliateContainer}>
          <span className={styles.logo_igaming}>{t("igaming")}</span>
          <span className={styles.logo_affiliate}>{t("affiliate")}</span>
        </div>
      </div>

      <span className={styles.logo_network}>{t("network")}</span>
    </h1>
  );
};
