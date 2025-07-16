import { getTranslations } from "next-intl/server";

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
    <>
      <nav
        aria-label="Breadcrumb"
        style={{ padding: "0 20px", marginTop: "10px" }}
      >
        <ol
          style={{
            display: "flex",
            listStyle: "none",
            padding: 0,
            margin: 0,
            fontSize: "14px",
            color: "#666",
          }}
        >
          {items.map((item, index) => (
            <li key={index}>
              {index < items.length - 1 ? (
                <>
                  <a
                    href={item.href}
                    style={{ color: "#666", textDecoration: "none" }}
                  >
                    {item.translationKey ? t(item.translationKey) : item.name}
                  </a>
                  <span style={{ margin: "0 8px" }}>/</span>
                </>
              ) : (
                <span style={{ color: "#333" }}>
                  {item.translationKey ? t(item.translationKey) : item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />
    </>
  );
}
