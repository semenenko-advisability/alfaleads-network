import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { FAQPageClient } from "@/components/layout/faqPage/FAQPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  return {
    title: t("seo_faq_title"),
    description: t("seo_faq_description"),
    keywords: t("seo_faq_keywords"),
    openGraph: {
      title: t("seo_faq_og_title"),
      description: t("seo_faq_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: "Alfaleads Network FAQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_faq_og_title"),
      description: t("seo_faq_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical:
        locale === "en" ? `${baseUrl}/faq` : `${baseUrl}/${locale}/faq`,
      languages: {
        en: `${baseUrl}/faq`,
        ru: `${baseUrl}/ru/faq`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function FAQPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const breadcrumbItems = [
    {
      name: t("seo_faq_breadcrumb_home"),
      href: locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}`,
    },
    {
      name: t("seo_faq_breadcrumb_current"),
      href: locale === "en" ? `${baseUrl}/faq` : `${baseUrl}/${locale}/faq`,
    },
  ];

  return (
    <article itemScope itemType="https://schema.org/FAQPage">
      <OrganizationStructuredData
        locale={locale}
        pageUrl={
          locale === "en" ? `${baseUrl}/faq` : `${baseUrl}/${locale}/faq`
        }
        nameKey="seo_faq_structured_data_name"
        descriptionKey="seo_faq_structured_data_description"
      />

      <Breadcrumb locale={locale} items={breadcrumbItems} />

      <main>
        <FAQPageClient />
      </main>
    </article>
  );
}
