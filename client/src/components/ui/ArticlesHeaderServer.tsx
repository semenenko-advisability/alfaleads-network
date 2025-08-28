import styles from "@/styles/ui/articlesHeader.module.scss";
import { ArticleBigImage } from "./ArticleBigImage";
import { ArticleSmallImage } from "./ArticleSmallImage";
import Link from "next/link";
import { formatDate } from "@/lib/formatDate";

interface ArticlesHeaderServerProps {
  locale: string;
  latest: {
    slug: string;
    documentId: string;
    title: string;
    imageUrl: string;
    createdAt: string;
  };
  second?: {
    slug: string;
    documentId: string;
    title: string;
    imageUrl: string;
    createdAt: string;
  };
}

export const ArticlesHeaderServer = ({
  locale,
  latest,
  second,
}: ArticlesHeaderServerProps) => {
  const latestDate = formatDate(latest.createdAt);
  const secondDate = second ? formatDate(second.createdAt) : null;

  return (
    <div className={styles.articlesHeader}>
      {/* latest article */}
      <Link href={`/blog/${latest.slug}`} className={styles.link}>
        <ArticleBigImage src={latest.imageUrl} />
      </Link>
      <p className={styles.latestArticleDate}>
        {locale === "en" ? latestDate.en : latestDate.ru}
      </p>
      <Link href={`/blog/${latest.slug}`} className={styles.latestTitle}>
        {latest.title}
      </Link>

      {/* second article | Main Page */}
      {second && secondDate && (
        <div className={styles.secondArticleContainer}>
          <Link href={`/blog/${second.slug}`} className={`${styles.link} `}>
            <ArticleSmallImage src={second.imageUrl} />
          </Link>
          <p className={styles.secondArticleDate}>
            {locale === "en" ? secondDate.en : secondDate.ru}
          </p>
          <Link href={`/blog/${second.slug}`} className={styles.secondTitle}>
            {second.title}
          </Link>
        </div>
      )}
    </div>
  );
};
