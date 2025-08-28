import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { ArticleServer } from "@/components/layout/articlePage/ArticleServer";
import { SuggestionsServer } from "@/components/layout/articlePage/SuggestionsServer";
import { ArticlePageServer } from "@/components/layout/articlePage/ArticlePageServer";
import styles from "@/styles/sections/articlePage/page.module.scss";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id: slug } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const article = await fetchArticleBySlug(slug, locale);

  const t = await getTranslations({ locale });
  const titleSuffix = "Alfaleads Network";
  const defaultImage = `${baseUrl}/an_preview.png`;
  return {
    title: article?.seoTitle || article?.title,
    description: article?.seoDescription || t("read_the_article"),
    keywords: article?.seoTags?.split(",") || [
      "iGaming",
      "affiliate marketing",
      "Alfaleads Network",
      "gambling",
      "casino",
      "betting",
    ],
    openGraph: {
      title: article?.seoTitle || article?.title,
      description: article?.seoDescription || t("read_the_article"),
      type: "article",
      locale,
      siteName: titleSuffix,
      images: [
        {
          url: article?.imageUrl?.startsWith("http")
            ? article.imageUrl
            : `${baseUrl}${article?.imageUrl || "/an_preview.png"}`,
          width: 1200,
          height: 630,
          alt: article?.title || titleSuffix,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article?.seoTitle,
      description: article?.seoDescription,
      images: [article?.imageUrl || defaultImage],
    },
    alternates: {
      canonical:
        locale === "en"
          ? `${baseUrl}/blog/${slug}`
          : `${baseUrl}/${locale}/blog/${slug}`,
      languages: {
        en: `${baseUrl}/blog/${slug}`,
        ru: `${baseUrl}/ru/blog/${slug}`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id: slug } = await params;
  const t = await getTranslations({ locale });
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const article = await fetchArticleBySlug(slug, locale);

  const breadcrumbItems = [
    {
      name: t("seo_blog_breadcrumb_home"),
      href: locale === "en" ? `${baseUrl}/` : `${baseUrl}/${locale}`,
    },
    {
      name: t("seo_blog_breadcrumb_current"),
      href: locale === "en" ? `${baseUrl}/blog` : `${baseUrl}/${locale}/blog`,
    },
    {
      name: article?.title || slug,
      href:
        locale === "en"
          ? `${baseUrl}/blog/${slug}`
          : `${baseUrl}/${locale}/blog/${slug}`,
    },
  ];

  return (
    <article itemScope itemType="https://schema.org/Article">
      <OrganizationStructuredData
        locale={locale}
        pageUrl={locale === "en" ? `/blog/${slug}` : `/${locale}/blog/${slug}`}
        nameKey="seo_blog_structured_data_name"
        descriptionKey="seo_blog_structured_data_description"
      />

      <Breadcrumb locale={locale} items={breadcrumbItems} />

      <ArticlePageServer locale={locale} slug={slug} />
      <LayoutWrapper>
        <ArticleServer slug={slug} locale={locale} />
      </LayoutWrapper>
      <LayoutWrapper>
        <div className={styles.suggestionsContainer}>
          <SuggestionsServer currentSlug={slug} locale={locale} />
        </div>
      </LayoutWrapper>
    </article>
  );
}
