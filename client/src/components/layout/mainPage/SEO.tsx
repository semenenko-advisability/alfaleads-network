import { ActionButton } from "@/components/ui/ActionButton";
import { SEOCard } from "@/components/ui/SEOCard";
import styles from "@/styles/sections/mainPage/seo.module.scss";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export const SEO = () => {
  const t = useTranslations();
  const router = useRouter();

  return (
    <section className={styles.seo}>
      <h2 className={`${styles.seoTitle} ${styles.mobileDisabled}`}>
        {t("seo_title")}
      </h2>

      <div className={styles.contentContainer}>
        <div className={styles.cardsContainer}>
          <SEOCard text={t("seo_text")} />

          <SEOCard text={t("seo_text_2")} />

          <SEOCard text={t("seo_text_3")} />

          <SEOCard text={t("seo_text_4")} />
        </div>

        <h2 className={`${styles.seoTitle} ${styles.desktopDisabled}`}>
          {t("seo_title")}
        </h2>

        <>
          <div className={styles.videoContainer}>
            <video autoPlay muted loop playsInline className={styles.video}>
              <source src="/videos/loop.webm" type="video/webm" />
              <source src="/videos/loop.mp4" type="video/mp4" />
              {t("video_not_supported")}
            </video>
          </div>
        </>
      </div>

      <div className={styles.actionContainer}>
        <h3 className={styles.actionText}>{t("seo_action_text")}</h3>
        <div className={styles.actionButtonContainer}>
          <ActionButton
            text={t("affiliates")}
            onClick={() => {
              router.push("/affiliates");
            }}
            width="100%"
          />
        </div>
      </div>
    </section>
  );
};
