import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { AdvertisersPageClient } from "@/components/layout/advertisersPage/AdvertisersPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  return {
    title: t("seo_advertisers_title"),
    description: t("seo_advertisers_description"),
    keywords: t("seo_advertisers_keywords"),
    openGraph: {
      title: t("seo_advertisers_og_title"),
      description: t("seo_advertisers_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: "Alfaleads Network Advertisers",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_advertisers_og_title"),
      description: t("seo_advertisers_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical:
        locale === "en"
          ? `${baseUrl}/advertisers`
          : `${baseUrl}/${locale}/advertisers`,
      languages: {
        en: `${baseUrl}/advertisers`,
        ru: `${baseUrl}/ru/advertisers`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function AdvertisersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const breadcrumbItems = [
    {
      name: t("seo_advertisers_breadcrumb_home"),
      href: locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}`,
    },
    {
      name: t("seo_advertisers_breadcrumb_current"),
      href:
        locale === "en"
          ? `${baseUrl}/advertisers`
          : `${baseUrl}/${locale}/advertisers`,
    },
  ];

  return (
    <article itemScope itemType="https://schema.org/WebPage">
      <OrganizationStructuredData
        locale={locale}
        pageUrl={
          locale === "en"
            ? `${baseUrl}/advertisers`
            : `${baseUrl}/${locale}/advertisers`
        }
        nameKey="seo_advertisers_structured_data_name"
        descriptionKey="seo_advertisers_structured_data_description"
      />

      <Breadcrumb locale={locale} items={breadcrumbItems} />

      <header>
        <AdvertisersPageClient />
      </header>
    </article>
  );
}
