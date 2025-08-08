import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { BlogServer } from "@/components/layout/blogPage/BlogServer";
import { BlogPageServer } from "@/components/layout/blogPage/BlogPageServer";
import { GoUpButton } from "@/components/ui/GoUpButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return {
    title: t("seo_blog_title"),
    description: t("seo_blog_description"),
    keywords: t("seo_blog_keywords"),
    openGraph: {
      title: t("seo_blog_og_title"),
      description: t("seo_blog_og_description"),
      type: "website",
      locale: locale,
      siteName: "Alfaleads Network",
      images: [
        {
          url: "https://alfaleads.net/an_preview.png",
          width: 1200,
          height: 630,
          alt: "Alfaleads Network Blog",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("seo_blog_og_title"),
      description: t("seo_blog_og_description"),
      images: ["https://alfaleads.net/an_preview.png"],
    },
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        en: "/en/blog",
        ru: "/ru/blog",
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  const breadcrumbItems = [
    {
      name: t("seo_blog_breadcrumb_home"),
      href: `/${locale}`,
    },
    {
      name: t("seo_blog_breadcrumb_current"),
      href: `/${locale}/blog`,
    },
  ];

  return (
    <article itemScope itemType="https://schema.org/Blog">
      <OrganizationStructuredData
        locale={locale}
        pageUrl={`/${locale}/blog`}
        nameKey="seo_blog_structured_data_name"
        descriptionKey="seo_blog_structured_data_description"
      />

      <Breadcrumb locale={locale} items={breadcrumbItems} />

      <main>
        <BlogPageServer locale={locale} />
        <BlogServer locale={locale} />
        <GoUpButton />
      </main>
    </article>
  );
}
