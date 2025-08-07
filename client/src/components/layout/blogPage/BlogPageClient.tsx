"use client";
import { Blog } from "@/components/layout/blogPage/Blog";
import { Main } from "@/components/layout/shared/Main";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { useTranslations } from "next-intl";
import styles from "@/styles/sections/blogPage/page.module.scss";
import { SectionName } from "@/components/ui/SectionName";

export function BlogPageClient() {
  const t = useTranslations();

  return (
    <>
      <>
        <div className={styles.sectionNameBlogContainer}>
          <SectionName sectionTitle={t("blog_page_section_title")} />
        </div>
        <Main
          title={t("blog_page_title")}
          actionTextHighlight={t("blog_page_action_highlight")}
          actionText={t("blog_page_action_text")}
        />
      </>

      <Blog />
      <GoUpButton />
    </>
  );
}
