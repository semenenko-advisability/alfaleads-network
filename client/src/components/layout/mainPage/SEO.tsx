import { ActionButton } from "@/components/ui/ActionButton";
import { SEOCard } from "@/components/ui/SEOCard";
import styles from "@/styles/sections/mainPage/seo.module.scss";
import { getTranslations } from "next-intl/server";

export const SEO = async () => {
  const t = await getTranslations();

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
            <video
              autoPlay
              muted
              loop
              playsInline
              className={styles.video}
              preload="metadata"
              poster="/images/stubChain.png"
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
            >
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
            href="/affiliates"
            text={t("affiliates")}
            width="100%"
          />
        </div>
      </div>
    </section>
  );
};
