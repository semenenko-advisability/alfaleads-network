import { getTranslations } from "next-intl/server";
import { getCSPNonce } from "@/hooks/useCSPNonce";
import Script from "next/script";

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
  const nonce = await getCSPNonce();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t(nameKey),
    description: t(descriptionKey),
    url: `${baseUrl}${pageUrl}`,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/icons/logo.svg`,
      width: 120,
      height: 120,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "support@alfaleads.net",
      availableLanguage: ["English", "Russian"],
    },
    sameAs: [
      "https://t.me/alfaleads_updates",
      "https://www.instagram.com/alfaleads_ww?igsh=Y3VmbW4ycXdseWZz",
      "https://www.instagram.com/alfaleads_cis?igsh=MXg4emNyMzVlazN5dA==",
      "https://www.linkedin.com/company/alfaleads",
      "https://alfaleadsgroup.com/career",
      "https://alfaleadsgroup.com",
    ],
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
    <Script
      id="organization-structured-data"
      type="application/ld+json"
      nonce={nonce}
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
