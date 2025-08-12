import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AdvertiserApplicationForm/Form";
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
    title: t("seo_advertisers_form_title"),
    description: t("seo_advertisers_form_description"),
    keywords: t("seo_advertisers_form_keywords"),
    openGraph: {
      title: t("seo_advertisers_form_og_title"),
      description: t("seo_advertisers_form_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: `${baseUrl}/an_preview.png`,
          width: 1200,
          height: 630,
          alt: t("seo_advertisers_form_structured_data_name"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_advertisers_form_og_title"),
      description: t("seo_advertisers_form_og_description"),
      images: [`${baseUrl}/an_preview.png`],
    },
    alternates: {
      canonical:
        locale === "en"
          ? `${baseUrl}/advertisers/form`
          : `${baseUrl}/${locale}/advertisers/form`,
      languages: {
        en: `${baseUrl}/advertisers/form`,
        ru: `${baseUrl}/ru/advertisers/form`,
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

export default async function AdvertisersFormPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return (
    <div>
      <FormContent
        title={t("advertiser_form_title")}
        description={t("advertiser_form_description")}
      >
        <Form />
      </FormContent>
    </div>
  );
}
