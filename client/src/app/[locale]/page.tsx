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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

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
          url: "https://alfaleads.net/an_preview.png",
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
      images: ["https://alfaleads.net/an_preview.png"],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ru: "/ru",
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

        <HorizontalLine />

        <LayoutWrapper>
          <WhatWeOffer />
        </LayoutWrapper>

        <div className={styles.mobileDisabled}>
          <HorizontalLine />
        </div>

        <LayoutWrapper>
          <div
            className={`${styles.verticalLinesContainerCEOHeader} ${styles.mobileDisabled}`}
          >
            <VerticalLine height={122} />
            <VerticalLine height={122} />
            <VerticalLine height={122} />
            <VerticalLine height={122} />
            <VerticalLine height={122} />
          </div>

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

        <div className={styles.mobileDisabled}>
          <HorizontalLine />
        </div>

        <OurAwards />

        <LayoutWrapper>
          <Testimonials />
        </LayoutWrapper>

        <Partners />

        <MeetConnectBuild />

        <FutureEvents />

        <MediaPartners />

        <WhatsNew />

        <GoUpButton />
      </main>
    </>
  );
}
