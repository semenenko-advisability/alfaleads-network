import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { OrganizationStructuredData } from "@/components/seo/OrganizationStructuredData";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import removeMarkdown from "remove-markdown";
import { ArticleServer } from "@/components/layout/articlePage/ArticleServer";
import { SuggestionsServer } from "@/components/layout/articlePage/SuggestionsServer";
import { ArticlePageServer } from "@/components/layout/articlePage/ArticlePageServer";
import styles from "@/styles/sections/articlePage/page.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id: slug } = await params;

  const article = await fetchArticleBySlug(slug, locale);

  const titleSuffix = "Alfaleads Network";
  const defaultImage = "https://alfaleads.net/an_preview.png";
  const rawDescription =
    article?.contentDescription ||
    "Latest article from Alfaleads Network Blog.";
  const description = removeMarkdown(rawDescription)
    .replace(/\n+/g, " ")
    .trim()
    .slice(0, 160);

  return {
    title: article ? `${article.title} | ${titleSuffix}` : titleSuffix,
    description,
    keywords: [
      "iGaming",
      "affiliate marketing",
      "Alfaleads Network",
      "gambling",
      "casino",
      "betting",
    ],
    openGraph: {
      title: article ? `${article.title} | ${titleSuffix}` : titleSuffix,
      description,
      type: "article",
      locale,
      siteName: titleSuffix,
      images: [
        {
          url: article?.imageUrl || defaultImage,
          width: 1200,
          height: 630,
          alt: article?.title || titleSuffix,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article ? `${article.title} | ${titleSuffix}` : titleSuffix,
      description,
      images: [article?.imageUrl || defaultImage],
    },
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: {
        en: `/en/blog/${slug}`,
        ru: `/ru/blog/${slug}`,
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

  const article = await fetchArticleBySlug(slug, locale);

  const breadcrumbItems = [
    {
      name: t("seo_blog_breadcrumb_home"),
      href: `/${locale}`,
    },
    {
      name: t("seo_blog_breadcrumb_current"),
      href: `/${locale}/blog`,
    },
    {
      name: article?.title || slug,
      href: `/${locale}/blog/${slug}`,
    },
  ];

  return (
    <article itemScope itemType="https://schema.org/Article">
      <OrganizationStructuredData
        locale={locale}
        pageUrl={`/${locale}/blog/${slug}`}
        nameKey="seo_blog_structured_data_name"
        descriptionKey="seo_blog_structured_data_description"
      />

      <Breadcrumb locale={locale} items={breadcrumbItems} />
      {/* <ArticleClient /> */}
      <ArticlePageServer locale={locale} slug={slug} />
      <div className={styles.articlePage}>
        <ArticleServer slug={slug} locale={locale} />
      </div>
      <div className={styles.suggestionsContainer}>
        <SuggestionsServer currentSlug={slug} locale={locale} />
      </div>
    </article>
  );
}
