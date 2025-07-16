import { getTranslations } from "next-intl/server";

interface OrganizationStructuredDataProps {
  locale: string;
  pageUrl: string;
  nameKey: string;
  descriptionKey: string;
  aggregateRating?: {
    ratingValue: string;
    ratingCount: string;
  };
}

export async function OrganizationStructuredData({
  locale,
  pageUrl,
  nameKey,
  descriptionKey,
  aggregateRating,
}: OrganizationStructuredDataProps) {
  const t = await getTranslations({ locale });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t(nameKey),
    description: t(descriptionKey),
    url: `https://alfaleads.network${pageUrl}`,
    logo: {
      "@type": "ImageObject",
      url: "https://alfaleads.network/images/logo.png",
      width: 1200,
      height: 630,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "support@alfaleads.info",
      availableLanguage: ["English", "Russian"],
    },
    sameAs: ["https://t.me/alfaleads", "https://www.instagram.com/alfaleads"],
    foundingDate: "2016",
    numberOfEmployees: "50-200",
    industry: "iGaming Affiliate Marketing",
    serviceArea: {
      "@type": "Place",
      name: "Worldwide",
    },
    ...(aggregateRating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: aggregateRating.ratingValue,
        ratingCount: aggregateRating.ratingCount,
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
