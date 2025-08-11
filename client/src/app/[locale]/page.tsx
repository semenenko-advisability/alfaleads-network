import { GoUpButton } from "@/components/ui/GoUpButton";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { About } from "@/components/layout/mainPage/About";
import { WhatWeOffer } from "@/components/layout/mainPage/WhatWeOffer";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { WordFromCEO } from "@/components/layout/mainPage/WordFromCEO";
import { SEO } from "@/components/layout/mainPage/SEO";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { OurAwards } from "@/components/layout/mainPage/OurAwards/OurAwards";
import { Testimonials } from "@/components/layout/mainPage/Testimonials/Testimonials";
import { Partners } from "@/components/layout/mainPage/Partners/Partners";
import { MeetConnectBuild } from "@/components/layout/mainPage/MeetConnectBuild";
import { MediaPartners } from "@/components/layout/mainPage/MediaPartners/MediaPartners";
import { Main } from "@/components/layout/mainPage/Main";
import { FutureEvents } from "@/components/layout/mainPage/FutureEvents/FutureEvents";
import styles from "@/styles/page.module.scss";
import { WhatsNew } from "@/components/layout/mainPage/WhatsNew/WhatsNew";
import { SectionName } from "@/components/ui/SectionName";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  return {
    title: t("seo_home_title"),
    description: t("seo_home_description"),
    keywords: t("seo_home_keywords"),
    openGraph: {
      title: t("seo_home_og_title"),
      description: t("seo_home_og_description"),
      type: "website",
      locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: t("seo_home_structured_data_name"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_home_og_title"),
      description: t("seo_home_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical: locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/`,
        ru: `${baseUrl}/ru`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return (
    <>
      <OrganizationStructuredData
        locale={locale}
        pageUrl={`/${locale}`}
        nameKey="seo_home_structured_data_name"
        descriptionKey="seo_home_structured_data_description"
      />
      <main>
        <Main />

        <>
          <div className={styles.sectionNameAboutContainer}>
            <SectionName sectionTitle={t("about_section_title")} />
          </div>
          <LayoutWrapper>
            <About />
            <div
              className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
            >
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
            </div>
          </LayoutWrapper>
        </>

        <>
          <div className={styles.sectionNameWhatWeOfferContainer}>
            <SectionName sectionTitle={t("what_we_offer_section_title")} />
          </div>
          <HorizontalLine />
          <LayoutWrapper>
            <WhatWeOffer />
          </LayoutWrapper>
        </>

        <div className={styles.mobileDisabled}>
          <HorizontalLine />
        </div>

        <div
          className={`${styles.verticalLinesContainerCEOHeader} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>

        <>
          <div className={styles.sectionNameCEOContainer}>
            <SectionName sectionTitle={t("ceo_section_title")} />
          </div>
          <LayoutWrapper>
            <WordFromCEO />

            <div
              className={`${styles.verticalLinesContainerCEOFooter} ${styles.mobileDisabled}`}
            >
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
            </div>
          </LayoutWrapper>
        </>

        <>
          <div className={styles.sectionNameSEOContainer}>
            <SectionName sectionTitle={t("seo_section_title")} />
          </div>
          <LayoutWrapper>
            <SEO />
            <div
              className={`${styles.verticalLinesContainerSEO} ${styles.mobileDisabled}`}
            >
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
              <VerticalLine height={122} />
            </div>
          </LayoutWrapper>
        </>

        <>
          <div className={styles.sectionNameAwardsContainer}>
            <SectionName sectionTitle={t("awards_section_title")} />
          </div>
          <div className={styles.mobileDisabled}>
            <HorizontalLine />
          </div>
          <OurAwards />
        </>

        <>
          <div className={styles.sectionNameTestimonialsContainer}>
            <SectionName sectionTitle={t("testimonials_section_title")} />
          </div>
          <LayoutWrapper>
            <Testimonials />
          </LayoutWrapper>
        </>

        <>
          <div className={styles.sectionNamePartnersContainer}>
            <SectionName sectionTitle={t("partners_section_title")} />
          </div>
          <Partners />
        </>

        <>
          <div className={styles.sectionNameMeetConnectBuildContainer}>
            <SectionName sectionTitle={t("meet_connect_build_section_title")} />
          </div>
          <MeetConnectBuild />
        </>

        <>
          <div className={styles.sectionNameFutureEventsContainer}>
            <SectionName sectionTitle={t("future_events_section_title")} />
          </div>
          <FutureEvents />
        </>

        <>
          <div className={styles.sectionNameMediaPartnersContainer}>
            <SectionName sectionTitle={t("media_partners_section_title")} />
          </div>
          <MediaPartners />
        </>

        <>
          <div className={styles.sectionNameWhatsNewContainer}>
            <SectionName sectionTitle={t("whats_new_section_title")} />
          </div>
          <WhatsNew />
        </>

        <GoUpButton />
      </main>
    </>
  );
}
