import ArrowRight from "@/assets/icons/arrow-right.svg";
import ArrowRightSmall from "@/assets/icons/arrow-right-12.5.svg";
import { getLocale, getTranslations } from "next-intl/server";
import { ActionButton } from "@/components/ui/ActionButton";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { StatisticBanner } from "@/components/ui/StatisticBanner";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { VerticalLine } from "@/components/ui/VerticalLine";
import styles from "@/styles/sections/mainPage/main.module.scss";
import { LogoRu } from "./LogoRu";
import { LogoEn } from "./LogoEn";

export const Main = async () => {
  const t = await getTranslations();
  const locale = await getLocale();
  return (
    <section>
      <div className={styles.bgVideoContainer}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className={styles.bgVideo}
          preload="auto"
          poster="/images/mainVideo.png"
        >
          <source src="/videos/waves.webm" type="video/webm" />
          <source src="/videos/waves.mp4" type="video/mp4" />
          {t("video_not_supported")}
        </video>
      </div>

      <div className={styles.callToActionContainer}>
        <div className={styles.readyToJoinContainer}>
          <div className={styles.arrowDesktop}>
            <ArrowRight width={24} height={24} />
          </div>
          <div className={styles.arrowMobile}>
            <ArrowRightSmall width={12.5} height={12.5} />
          </div>

          <p className={styles.readyToJoin}>{t("ready_to_join")}</p>
        </div>
        <h2 className={styles.readyToJoin_subtitle}>
          {t("turn_traffic_into_business")}
        </h2>
      </div>

      <div className={styles.actionButtonsContainer}>
        <ActionButton href="/affiliates" text={t("affiliates")} />
        <ActionButton
          href="/advertisers"
          text={t("advertisers")}
          secondaryColor
        />
      </div>

      {locale === "ru" ? <LogoRu /> : <LogoEn />}

      {/* MOBILE */}
      <div className={styles.mobile_actionButtonsContainer}>
        <ActionButton href="/affiliates" text={t("affiliates")} />
        <ActionButton
          href="/advertisers"
          text={t("advertisers")}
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

        {locale === "ru" && <SocialMediaButton variant="telegram36" />}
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
