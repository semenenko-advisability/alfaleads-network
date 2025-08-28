"use client";
import { useQuery } from "@tanstack/react-query";
import { ActionButton } from "@/components/ui/ActionButton";
import { ReadMoreButton } from "@/components/ui/ReadMoreButton";
import { useLocale, useTranslations } from "next-intl";
import { ArticleTypes } from "@/types/ArticleTypes";
import { fetchTwoLatestArticles } from "@/lib/fetchArticles";
import { SkeletonBlogPage } from "@/components/layout/blogPage/SkeletonBlogPage";
import styles from "@/styles/sections/mainPage/whatsNew.module.scss";
import { ArticlesHeaderServer } from "@/components/ui/ArticlesHeaderServer";

interface WhatsNewClientProps {
  initialArticles: ArticleTypes[];
}

export const WhatsNewClient = ({ initialArticles }: WhatsNewClientProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const {
    data: articles,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["whatsNew", locale],
    queryFn: () => fetchTwoLatestArticles(locale),
    initialData: initialArticles,
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return <SkeletonBlogPage />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!articles || articles.length === 0) {
    return <div>You dont have articles to show</div>;
  }

  const latest = articles[0];
  const second = articles[1];

  return (
    <section className={styles.whatsNew}>
      <ArticlesHeaderServer locale={locale} latest={latest} second={second} />

      <div className={styles.readMoreButtonContainer}>
        <ReadMoreButton text={t("whats_new_read_more")} />
      </div>

      <div className={styles.actionSectionContainer}>
        <h3 className={styles.actionSectionTitle}>
          {t("whats_new_start_earning")} {t("whats_new_today")}
        </h3>
        <div className={styles.actionButtonsContainer}>
          <ActionButton href="/affiliates" text={t("affiliates")} />
          <ActionButton
            href="/advertisers"
            text={t("advertisers")}
            secondaryColor
          />
        </div>
      </div>
    </section>
  );
};
