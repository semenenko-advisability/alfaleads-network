import styles from "@/styles/ui/articlesHeader.module.scss";
import { ArticleBigImage } from "./ArticleBigImage";
import { ArticleSmallImage } from "./ArticleSmallImage";
import Link from "next/link";

interface ArticlesHeaderProps {
  latest: {
    slug: string;
    documentId: string;
    title: string;
    imageUrl: string;
  };
  second?: {
    slug: string;
    documentId: string;
    title: string;
    imageUrl: string;
  };
  secondPositionUp?: boolean;
}

export const ArticlesHeader = ({
  latest,
  second,
  secondPositionUp,
}: ArticlesHeaderProps) => {
  return (
    <div className={styles.articlesHeader}>
      {/* latest article */}
      <Link href={`/blog/${latest.slug}`} className={styles.link}>
        <ArticleBigImage src={latest.imageUrl} />
        <h2 className={styles.latestTitle}>{latest.title}</h2>
      </Link>

      {/* second article | Blog Page */}
      {second && secondPositionUp && (
        <Link href={`/blog/${second.slug}`} className={styles.link}>
          <div className={styles.secondToTop}>
            <ArticleSmallImage src={second.imageUrl} />
            <h2 className={styles.secondTitle}>{second.title}</h2>
          </div>
        </Link>
      )}

      {/* second article | Main Page */}
      {second && !secondPositionUp && (
        <Link href={`/blog/${second.slug}`} className={styles.link}>
          <div className={styles.secondToBottom}>
            <ArticleSmallImage src={second.imageUrl} />
          </div>
          <h2 className={styles.secondTitle}>{second.title}</h2>
        </Link>
      )}
    </div>
  );
};
