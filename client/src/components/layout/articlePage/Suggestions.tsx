"use client";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import { fetchArticles } from "@/lib/fetchArticles";
import styles from "@/styles/sections/articlePage/suggestions.module.scss";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useLocale } from "next-intl";
import { useState } from "react";

export const Suggestions = () => {
  const [hover, setHover] = useState<string | null>(null);
  const { id: slug } = useParams();

  const locale = useLocale();

  const {
    data: articles,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["suggestions", slug, locale],
    queryFn: () => fetchArticles(locale),
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!articles || articles.length === 0) {
    return null;
  }

  const suggestions = articles.filter((a) => a.slug !== slug).slice(0, 3);

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <section className={styles.suggestions}>
      {suggestions.map((article) => (
        <Link
          key={article.slug}
          href={`/${locale}/blog/${article.slug}`}
          className={`${styles.articleLink} ${
            hover === article.documentId ? styles.hovered : ""
          }`}
          onMouseEnter={() => setHover(article.documentId)}
          onMouseLeave={() => setHover(null)}
        >
          <ArticleSmallImage src={article.imageUrl} />
          <h2 className={styles.articleTitle}>{article.title}</h2>
        </Link>
      ))}
    </section>
  );
};
