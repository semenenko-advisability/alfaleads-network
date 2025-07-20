import ArrowRight from "@/assets/icons/arrow-right.svg";
import { useLocale, useTranslations } from "next-intl";
import { ActionButton } from "@/components/ui/ActionButton";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { StatisticBanner } from "@/components/ui/StatisticBanner";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { useRouter } from "next/navigation";
import styles from "@/styles/sections/mainPage/main.module.scss";

export const Main = () => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  return (
    <section>
      <div className={styles.bgVideoContainer}>
        <video autoPlay muted loop playsInline className={styles.bgVideo}>
          <source src="/videos/waves.webm" type="video/webm" />
          <source src="/videos/waves.mp4" type="video/mp4" />
          {t("video_not_supported")}
        </video>
      </div>

      <div className={styles.callToActionContainer}>
        <div className={styles.readyToJoinContainer}>
          <ArrowRight width={24} height={24} />
          <p className={styles.readyToJoin}>{t("ready_to_join")}</p>
        </div>
        <h2 className={styles.readyToJoin_subtitle}>
          {t("turn_traffic_into_business")}
        </h2>
      </div>

      <div className={styles.actionButtonsContainer}>
        <ActionButton
          text={t("affiliates")}
          onClick={() => router.push("/affiliates")}
        />
        <ActionButton
          text={t("advertisers")}
          onClick={() => router.push("/advertisers")}
          secondaryColor
        />
      </div>

      <h1 className={styles.logosContainer}>
        <span
          className={`${styles.logo_global} ${
            locale === "ru" && styles.logo_global_ru
          }`}
        >
          {t("global")}
        </span>
        <div
          className={`${styles.igamingAffiliateContainer} ${
            locale === "ru" && styles.igamingAffiliateContainer_ru
          }`}
        >
          <span
            className={`${styles.logo_igaming} ${
              locale === "ru" && styles.logo_igaming_ru
            }`}
          >
            {t("igaming")}
          </span>
          <span
            className={`${styles.logo_affiliate} ${
              locale === "ru" && styles.logo_affiliate_ru
            }`}
          >
            {t("affiliate")}
          </span>
        </div>
        <span
          className={`${styles.logo_network} ${
            locale === "ru" && styles.logo_network_ru
          }`}
        >
          {t("network")}
        </span>
      </h1>

      {/* MOBILE */}
      <div className={styles.mobile_actionButtonsContainer}>
        <ActionButton
          text={t("affiliates")}
          onClick={() => router.push("/affiliates")}
        />
        <ActionButton
          text={t("advertisers")}
          onClick={() => router.push("/advertisers")}
          secondaryColor
        />
      </div>

      <div className={styles.followUsContainer}>
        <p className={styles.followUsText}>
          {t("follow_us")}
          <br />
          {t("on_social_media")}
        </p>

        <SocialMediaButton variant="instagram" />

        <SocialMediaButton variant="linkedIn" />
      </div>

      <LayoutWrapper>
        <div className={styles.verticalLinesContainer}>
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
        </div>

        <div className={styles.statisticsBannersContainer}>
          <StatisticBanner count="1000+" text={t("direct_advertisers")} />

          <StatisticBanner count="5000+" text={t("offers_worldwide")} />

          <StatisticBanner count="220" text={t("average_growth")} percentage />

          <StatisticBanner count="60" text={t("traffic_from_seo")} percentage />
        </div>

        <div
          className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
          <VerticalLine height={60} />
        </div>
      </LayoutWrapper>
    </section>
  );
};
