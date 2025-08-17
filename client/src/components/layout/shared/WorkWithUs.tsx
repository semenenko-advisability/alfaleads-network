import { TermsCard } from "@/components/ui/TermsCard";
import styles from "@/styles/sections/shared/workWithUs.module.scss";
import { useTranslations } from "next-intl";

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
          title={t("work_with_us_geo")}
          text={t("work_with_us_geo_value")}
        />
        <TermsCard
          title={t("work_with_us_payment_methods")}
          text={t("work_with_us_payment_methods_value")}
        />
        <TermsCard
          title={t("work_with_us_traffic_sources")}
          text={t("work_with_us_traffic_sources_value")}
        />
      </div>

      <div className={styles.videoContainer}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className={styles.video}
          preload="metadata"
          poster="/images/mainVideo.png"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
        >
          <source src="/videos/waves.webm" type="video/webm" />
          <source src="/videos/waves.mp4" type="video/mp4" />
          {t("video_not_supported")}
        </video>
      </div>
    </section>
  );
};
