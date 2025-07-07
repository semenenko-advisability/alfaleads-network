"use client";
import styles from "@/styles/page.module.scss";
import ArrowRight from "@/assets/icons/arrow-right.svg";
import { ActionButton } from "@/components/ui/ActionButton";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { StatisticBanner } from "@/components/ui/StatisticBanner";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { About } from "@/components/layout/mainPage/About";
import { WhatWeOffer } from "@/components/layout/mainPage/WhatWeOffer";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { WordFromCEO } from "@/components/layout/mainPage/WordFromCEO";
import { SEO } from "@/components/layout/mainPage/SEO";
import { OurAwards } from "@/components/layout/mainPage/OurAwards";
import { Testimonials } from "@/components/layout/mainPage/Testimonials";
import { Partners } from "@/components/layout/mainPage/Partners";
import { MeetConnectBuild } from "@/components/layout/mainPage/MeetConnectBuild";
import { FutureEvents } from "@/components/layout/mainPage/FutureEvents";
import { MediaPartners } from "@/components/layout/mainPage/MediaPartners";
import { WhatsNew } from "@/components/layout/mainPage/WhatsNew";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations();
  return (
    <>
      <main>
        <div className={styles.bgVideoContainer}>
          <video autoPlay muted loop playsInline className={styles.bgVideo}>
            <source src="/videos/waves.mp4" type="video/mp4" />
            {t("video_not_supported")}
          </video>
        </div>

        <div className={styles.callToActionContainer}>
          <div className={styles.readyToJoinContainer}>
            <ArrowRight width={24} height={24} />
            <h2 className={styles.readyToJoin}>{t("ready_to_join")}</h2>
          </div>
          <h2 className={styles.readyToJoin_subtitle}>
            {t("turn_traffic_into_business")}
          </h2>
        </div>

        <div className={styles.actionButtonsContainer}>
          <ActionButton text={t("affiliates")} onClick={() => {}} />
          <ActionButton
            text={t("advertisers")}
            onClick={() => {}}
            secondaryColor
          />
        </div>

        <div className={styles.logosContainer}>
          <h1 className={styles.logo_global}>{t("global")}</h1>
          <div className={styles.igamingAffiliateContainer}>
            <h1 className={styles.logo_igaming}>{t("igaming")}</h1>
            <h1 className={styles.logo_affiliate}>{t("affiliate")}</h1>
          </div>
          <h1 className={styles.logo_network}>{t("network")}</h1>
        </div>

        <div className={styles.followUsContainer}>
          <p className={styles.followUsText}>
            {t("follow_us")}
            <br />
            {t("on_social_media")}
          </p>

          <SocialMediaButton variant="instagram" link="" opacity="20%" />

          <SocialMediaButton variant="linkedIn" link="" opacity="20%" />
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

            <StatisticBanner count="220%" text={t("average_growth")} />

            <StatisticBanner count="60%" text={t("traffic_from_seo")} />
          </div>

          <div className={styles.verticalLinesContainer}>
            <VerticalLine height={60} />
            <VerticalLine height={60} />
            <VerticalLine height={60} />
            <VerticalLine height={60} />
            <VerticalLine height={60} />
          </div>
        </LayoutWrapper>
      </main>

      <LayoutWrapper>
        <About />
        <div className={styles.verticalLinesContainer}>
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <HorizontalLine />

      <LayoutWrapper>
        <WhatWeOffer />
      </LayoutWrapper>

      <HorizontalLine />

      <LayoutWrapper>
        <div className={styles.verticalLinesContainerCEOHeader}>
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>

        <WordFromCEO />

        <div className={styles.verticalLinesContainerCEOFooter}>
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <LayoutWrapper>
        <SEO />
        <div className={styles.verticalLinesContainerSEO}>
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <HorizontalLine />

      <>
        <OurAwards />
      </>

      <LayoutWrapper>
        <Testimonials />
      </LayoutWrapper>

      <>
        <Partners />
      </>

      <>
        <MeetConnectBuild />
      </>

      <>
        <FutureEvents />
      </>

      <>
        <MediaPartners />
      </>

      <>
        <WhatsNew />
      </>

      <GoUpButton />
    </>
  );
}
