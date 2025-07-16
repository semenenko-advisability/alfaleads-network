"use client";
import { ArticlesHeader } from "@/components/ui/ArticlesHeader";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import { fetchArticles } from "@/lib/fetchArticles";
import styles from "@/styles/sections/blogPage/blog.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";

export const Blog = () => {
  const locale = useLocale();
  const t = useTranslations();

  const {
    data: articles,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["blog", locale],
    queryFn: () => fetchArticles(locale),
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  if (isLoading) {
    return <div>{t("blog_loading")}</div>;
  }

  if (error) {
    return <div>{t("blog_error").replace("{message}", error.message)}</div>;
  }

  if (!articles || articles.length === 0) {
    return <div>{t("blog_no_articles")}</div>;
  }

  const latest = articles[0];
  const second = articles[1];
  const others = articles.slice(2);

  return (
    <section className={styles.blog}>
      <h2 className="sr-only">Blog Articles</h2>
      <ArticlesHeader latest={latest} second={second} secondPositionUp />

      <div className={styles.othersContainer}>
        {others.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className={styles.articleLink}
          >
            <ArticleSmallImage src={article.imageUrl} />
            <h3 className={styles.secondTitle}>{article.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};
