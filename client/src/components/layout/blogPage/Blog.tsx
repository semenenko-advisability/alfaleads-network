"use client";
import { ArticlesHeader } from "@/components/ui/ArticlesHeader";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import { fetchArticles } from "@/lib/fetchArticles";
import styles from "@/styles/sections/blogPage/blog.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import Link from "next/link";
export const Blog = () => {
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
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!articles || articles.length === 0) {
    return <div>You dont have articles to show</div>;
  }

  const latest = articles[0];
  const second = articles[1];
  const others = articles.slice(2);

  return (
    <section className={styles.blog}>
      <ArticlesHeader latest={latest} second={second} secondPositionUp />

      <div className={styles.othersContainer}>
        {others.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className={styles.articleLink}
          >
            <ArticleSmallImage src={article.imageUrl} />
            <h2 className={styles.secondTitle}>{article.title}</h2>
          </Link>
        ))}
      </div>
    </section>
  );
};
