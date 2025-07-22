"use client";
import { Blog } from "@/components/layout/blogPage/Blog";
import { Main } from "@/components/layout/shared/Main";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { useTranslations } from "next-intl";

export function BlogPageClient() {
  const t = useTranslations();

  return (
    <>
      <Main
        title={t("blog_page_title")}
        actionTextHighlight={t("blog_page_action_highlight")}
        actionText={t("blog_page_action_text")}
      />
      <Blog />
      <GoUpButton />
    </>
  );
}
