import { ActionButton } from "@/components/ui/ActionButton";
import { LazyVideo } from "@/components/ui/LazyVideo";
import styles from "@/styles/sections/mainPage/seo.module.scss";
import { getTranslations } from "next-intl/server";

export const SEO = async () => {
  const t = await getTranslations();

  return (
    <section className={styles.seo}>
      <div className={`${styles.seoTitleContainer} ${styles.mobileDisabled}`}>
        <h2 className={`${styles.seoTitle}`}>
          <span>{t("seo_title_2")}</span>
          <span style={{ display: "block" }}>{t("seo_title_3")}</span>
        </h2>

        <div className={styles.actionButton}>
          <ActionButton
            href="/affiliates"
            text={t("affiliates")}
            width="142px"
          />
        </div>
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.cardsContainer}>
          <div className={styles.seoCard}>
            <span className={styles.dot} />

            <h3 className={styles.text}>{t("seo_text")}</h3>
          </div>

          <div className={styles.seoCard}>
            <span className={styles.dot} />

            <h3 className={styles.text}>{t("seo_text_2")}</h3>
          </div>

          <div className={styles.seoCard}>
            <span className={styles.dot} />

            <h3 className={styles.text}>{t("seo_text_3")}</h3>
          </div>

          <div className={styles.seoCard}>
            <span className={styles.dot} />

            <h3 className={styles.text}>{t("seo_text_4")}</h3>
          </div>
        </div>

        <div
          className={`${styles.seoTitleContainer} ${styles.desktopDisabled}`}
        >
          <h2 className={`${styles.seoTitle}`}>{t("seo_title")}</h2>

          <div className={styles.topActionButton}>
            <ActionButton
              href="/affiliates"
              text={t("affiliates")}
              width="142px"
            />
          </div>
        </div>

        <div className={styles.videoContainer}>
          <LazyVideo
            src="/videos/loop.webm"
            className={styles.video}
            poster="/images/stubChain.png"
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          >
            {t("video_not_supported")}
          </LazyVideo>
        </div>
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
