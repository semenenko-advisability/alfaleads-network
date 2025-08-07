"use client";
import { ArticlesHeader } from "@/components/ui/ArticlesHeader";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import { fetchArticles } from "@/lib/fetchArticles";
import styles from "@/styles/sections/blogPage/blog.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import Link from "next/link";
import { SkeletonBlogPage } from "./SkeletonBlogPage";
import { useState } from "react";

export const Blog = () => {
  const [hover, setHover] = useState<string | null>(null);
  const locale = useLocale();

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
    return <SkeletonBlogPage />;
  }

  if (error) {
    return <SkeletonBlogPage />;
  }

  if (!articles || articles.length === 0) {
    return <SkeletonBlogPage />;
  }

  const latest = articles[0];
  const second = articles[1];
  const others = articles.slice(2);

  return (
    <section className={styles.blog}>
      <h2 className="sr-only">Blog Articles</h2>
      <ArticlesHeader latest={latest} second={second} />

      <div className={styles.othersContainer}>
        {others.map((article) => (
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
            <h3 className={styles.secondTitle}>{article.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
};
