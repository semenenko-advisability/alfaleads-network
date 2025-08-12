import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AffiliateApplicationForm/Form";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";


export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;


  return {
    title: t("seo_affiliates_form_title"),
    description: t("seo_affiliates_form_description"),
    keywords: t("seo_affiliates_form_keywords"),
    openGraph: {
      title: t("seo_affiliates_form_og_title"),
      description: t("seo_affiliates_form_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: t("seo_affiliates_form_structured_data_name"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_affiliates_form_og_title"),
      description: t("seo_affiliates_form_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical:
        locale === "en"
          ? `${baseUrl}/affiliates/form`
          : `${baseUrl}/${locale}/affiliates/form`,
      languages: {
        en: `${baseUrl}/affiliates/form`,
        ru: `${baseUrl}/ru/affiliates/form`,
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

export default async function AffiliatesFormPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <div>
      <FormContent
        title={t("form_affiliate_title")}
        description={t("form_affiliate_description")}
      >
        <Form />
      </FormContent>
    </div>
  );
}
