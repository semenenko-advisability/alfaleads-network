import Image from "next/image";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { marked } from "marked";
import { formatDate } from "@/lib/formatDate";
import styles from "@/styles/sections/articlePage/article.module.scss";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import { ReadMoreButton } from "@/components/ui/ReadMoreButton";
import { ArticleSlider } from "./ArticleSlider";
import { getTranslations } from "next-intl/server";

interface ArticleServerProps {
  slug: string;
  locale: string;
}

export async function ArticleServer({ slug, locale }: ArticleServerProps) {
  try {
    const article = await fetchArticleBySlug(slug, locale);
    const t = await getTranslations({ locale });
    if (!article) {
      return null;
    }

    const { en, ru } = formatDate(article.createdAt as string);

    return (
      <section className={styles.article}>
        <div className={styles.shareContainer}>
          <p className={styles.createdAt}>{locale === "en" ? en : ru}</p>
          <SocialMediaButton variant="share" />
        </div>

        <div className={styles.onlyDesktopReadMoreButton}>
          <ReadMoreButton text={t("more_news")} />
        </div>

        <div className={styles.marginSidesWrapper}>
          <div className={styles.imageContainer}>
            <Image
              src={article.imageUrl}
              alt="article image"
              fill
              className={styles.articleImage}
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
        </div>

        {article.sliderImages!.length > 0 && (
          <div className={styles.articleSliderContainer}>
            <ArticleSlider slug={slug} locale={locale} />
          </div>
        )}

        <div className={styles.marginSidesWrapper}>
          <div className={styles.moreNewsbuttonContainer}>
            <ReadMoreButton text={t("more_news")} />
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching article:", error);
    return null;
  }
}
