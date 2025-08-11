import { Main } from "@/components/layout/shared/Main";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { WorkWithUs } from "@/components/layout/shared/WorkWithUs";
import { WhatWeOffer } from "@/components/layout/affiliatesPage/WhatWeOffer";
import { Registration } from "@/components/layout/affiliatesPage/Registration";
import { FAQ } from "@/components/layout/affiliatesPage/FAQ";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { SectionName } from "@/components/ui/SectionName";
import styles from "@/styles/sections/affiliatesPage/page.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  return {
    title: t("seo_affiliates_title"),
    description: t("seo_affiliates_description"),
    keywords: t("seo_affiliates_keywords"),
    openGraph: {
      title: t("seo_affiliates_og_title"),
      description: t("seo_affiliates_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: t("seo_affiliates_structured_data_name"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_affiliates_og_title"),
      description: t("seo_affiliates_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical:
        locale === "en"
          ? `${baseUrl}/affiliates`
          : `${baseUrl}/${locale}/affiliates`,
      languages: {
        en: `${baseUrl}/affiliates`,
        ru: `${baseUrl}/ru/affiliates`,
      },
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

function AffiliatesPageContent() {
  const t = useTranslations();

  return (
    <article itemScope itemType="https://schema.org/WebPage">
      <header>
        <>
          <div className={styles.sectionNameAffiliatesContainer}>
            <SectionName sectionTitle={t("affiliates_section_title")} />
          </div>
          <Main
            title={t("affiliates_main_title")}
            actionTextHighlight={t("affiliates_main_highlight")}
            actionText={t("affiliates_main_text")}
            readyText={t("affiliates_main_ready")}
          />
        </>

        <div
          className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
          aria-hidden="true"
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </header>

      <>
        <div className={styles.sectionNameWorkWithUsContainer}>
          <SectionName sectionTitle={t("work_with_us_section_title")} />
        </div>
        <WorkWithUs />
      </>

      <>
        <div className={styles.sectionNameWhatWeOfferContainer}>
          <SectionName sectionTitle={t("what_we_offer_section_title")} />
        </div>
        <WhatWeOffer />
      </>

      <>
        <div className={styles.sectionNameRegistrationContainer}>
          <SectionName sectionTitle={t("registration_section_title")} />
        </div>
        <Registration />
      </>

      <>
        <div className={styles.sectionNameFAQContainer}>
          <SectionName sectionTitle={t("faq_section_title")} />
        </div>
        <FAQ />
      </>

      <GoUpButton />
    </article>
  );
}

export default async function AffiliatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const breadcrumbItems = [
    {
      name: "Home",
      href: locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}`,
    },
    {
      name: "Affiliates",
      href:
        locale === "en"
          ? `${baseUrl}/affiliates`
          : `${baseUrl}/${locale}/affiliates`,
      translationKey: "affiliates",
    },
  ];

  return (
    <>
      <Breadcrumb locale={locale} items={breadcrumbItems} />
      <OrganizationStructuredData
        locale={locale}
        pageUrl={
          locale === "en"
            ? `${baseUrl}/affiliates`
            : `${baseUrl}/${locale}/affiliates`
        }
        nameKey="seo_affiliates_structured_data_name"
        descriptionKey="seo_affiliates_structured_data_description"
        aggregateRating={{
          ratingValue: "4.8",
          ratingCount: "72834",
        }}
      />
      <AffiliatesPageContent />
    </>
  );
}
