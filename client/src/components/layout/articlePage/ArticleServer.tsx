import Image from "next/image";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { ReadMoreButtonServer } from "@/components/ui/ReadMoreButtonServer";
import { marked } from "marked";
import { formatDate } from "@/lib/formatDate";
import styles from "@/styles/sections/articlePage/article.module.scss";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";

interface ArticleServerProps {
  slug: string;
  locale: string;
}

export async function ArticleServer({ slug, locale }: ArticleServerProps) {
  try {
    const article = await fetchArticleBySlug(slug, locale);

    if (!article) {
      return null;
    }

    const { en, ru } = formatDate(article.createdAt as string);

    return (
      <section className={styles.article}>
        <div className={styles.imageContainer}>
          <Image
            src={article.imageUrl}
            alt="article image"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
            priority
          />
        </div>

        <div className={styles.shareContainer_mobile}>
          <p className={styles.createdAt}>{locale === "en" ? en : ru}</p>
          <SocialMediaButton variant="share" />
        </div>

        <div className={styles.contentContainer}>
          <div
            className={styles.contentDescription}
            dangerouslySetInnerHTML={{
              __html: marked(article.contentDescription),
            }}
          />
        </div>

        <div className={styles.moreNewsbuttonContainer}>
          <ReadMoreButtonServer text="More news" locale={locale} />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}
