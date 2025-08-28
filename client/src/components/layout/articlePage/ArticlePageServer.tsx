import { MainServer } from "@/components/layout/articlePage/MainServer";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { SectionName } from "@/components/ui/SectionName";
import styles from "@/styles/sections/articlePage/page.module.scss";

interface ArticlePageServerProps {
  locale: string;
  slug: string;
}

export async function ArticlePageServer({
  locale,
  slug,
}: ArticlePageServerProps) {
  const t = await import("next-intl/server").then(({ getTranslations }) =>
    getTranslations({ locale })
  );

  return (
    <>
      <div className={styles.sectionNameArticleContainer}>
        <SectionName sectionTitle={t("article_page_section_title")} />
      </div>
      <LayoutWrapper>
        <MainServer slug={slug} locale={locale} />
      </LayoutWrapper>
    </>
  );
}
