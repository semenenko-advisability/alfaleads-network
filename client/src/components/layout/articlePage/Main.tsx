"use client";
import { useParams } from "next/navigation";
import styles from "@/styles/sections/articlePage/main.module.scss";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { useQuery } from "@tanstack/react-query";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { useLocale } from "next-intl";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useDateFormat } from "@/hooks/useDateFormat";
import NotFound from "@/app/[locale]/not-found";
import { SkeletonArticlePage } from "./SkeletonArticlePage";

export const Main = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { id: slug } = useParams();
  const locale = useLocale();

  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", slug, locale],
    queryFn: () => fetchArticleBySlug(slug as string, locale),
    enabled: !!slug,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  const { en, ru } = useDateFormat(article?.createdAt as string);

  if (!slug) {
    return <NotFound />;
  }

  if (isLoading) {
    return <SkeletonArticlePage />;
  }

  if (error) {
    return <SkeletonArticlePage />;
  }

  if (!article) {
    return <NotFound />;
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>{article.title}</h1>
      {!isMobile && (
        <div className={styles.shareContainer}>
          <p className={styles.createdAt}>{locale === "en" ? en : ru}</p>
          <SocialMediaButton variant="share" link="" />
        </div>
      )}
    </main>
  );
};
