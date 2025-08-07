"use client";
import { Article } from "@/components/layout/articlePage/Article";
import { Main } from "@/components/layout/articlePage/Main";
import { Suggestions } from "@/components/layout/articlePage/Suggestions";
import { SectionName } from "@/components/ui/SectionName";
import { useTranslations } from "next-intl";
import styles from "@/styles/sections/articlePage/page.module.scss";

export const ArticleClient = () => {
  const t = useTranslations();

  return (
    <>
      <div className={styles.sectionNameArticleContainer}>
        <SectionName sectionTitle={t("article_page_section_title")} />
      </div>
      <div className={styles.articlePage}>
        <Main />
        <Article />
      </div>

      <div className={styles.suggestionsContainer}>
        <Suggestions />
      </div>
    </>
  );
};
