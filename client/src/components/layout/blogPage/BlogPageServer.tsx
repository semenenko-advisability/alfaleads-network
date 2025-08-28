import { Main } from "@/components/layout/shared/Main";
import styles from "@/styles/sections/blogPage/page.module.scss";
import { SectionName } from "@/components/ui/SectionName";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";

interface BlogPageServerProps {
  locale: string;
}

export async function BlogPageServer({ locale }: BlogPageServerProps) {
  const t = await import("next-intl/server").then(({ getTranslations }) =>
    getTranslations({ locale })
  );

  return (
    <>
      <div className={styles.sectionNameBlogContainer}>
        <SectionName sectionTitle={t("blog_page_section_title")} />
      </div>
      <LayoutWrapper>
        <Main
          title={t("blog_page_title")}
          actionTextHighlight={t("blog_page_action_highlight")}
          actionText={t("blog_page_action_text")}
        />
      </LayoutWrapper>
    </>
  );
}
