import { getTranslations } from "next-intl/server";
import { getCSPNonce } from "@/hooks/useCSPNonce";

interface BreadcrumbItem {
  name: string;
  href: string;
  translationKey?: string;
}

interface BreadcrumbProps {
  locale: string;
  items: BreadcrumbItem[];
}

export async function Breadcrumb({ locale, items }: BreadcrumbProps) {
  const t = await getTranslations({ locale });
  const nonce = await getCSPNonce();

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.translationKey ? t(item.translationKey) : item.name,
      item: `https://alfaleads.network${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbData),
      }}
    />
  );
}
