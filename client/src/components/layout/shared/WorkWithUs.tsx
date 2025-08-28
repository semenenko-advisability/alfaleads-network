import { TermsCard } from "@/components/ui/TermsCard";
import { useTranslations } from "next-intl";
import styles from "@/styles/sections/shared/workWithUs.module.scss";

export const WorkWithUs = () => {
  const t = useTranslations();

  return (
    <section className={styles.workWithUs}>
      <h2 className={styles.title}>{t("work_with_us_title")}</h2>

      <div className={styles.cardsContainer}>
        <TermsCard
          title={t("work_with_us_vertical")}
          text={t("work_with_us_vertical_value")}
        />
        <TermsCard
          title={t("work_with_us_payment_models")}
          text={t("work_with_us_payment_models_value")}
        />

        <TermsCard
          title={t("work_with_us_traffic_sources")}
          text={t("work_with_us_traffic_sources_value")}
        />

        <TermsCard
          title={t("work_with_us_geo")}
          text={t("work_with_us_geo_value")}
        />

        <TermsCard
          title={t("work_with_us_payment_methods")}
          text={t("work_with_us_payment_methods_value")}
        />
      </div>
    </section>
  );
};
