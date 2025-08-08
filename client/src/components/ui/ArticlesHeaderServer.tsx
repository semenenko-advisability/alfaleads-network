import styles from "@/styles/ui/articlesHeader.module.scss";
import { ArticleBigImage } from "./ArticleBigImage";
import { ArticleSmallImage } from "./ArticleSmallImage";
import Link from "next/link";

interface ArticlesHeaderServerProps {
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
}

export const ArticlesHeaderServer = ({
  latest,
  second,
}: ArticlesHeaderServerProps) => {
  return (
    <div className={styles.articlesHeader}>
      {/* latest article */}
      <Link href={`/blog/${latest.slug}`} className={styles.link}>
        <ArticleBigImage src={latest.imageUrl} />
      </Link>
      <Link href={`/blog/${latest.slug}`} className={styles.latestTitle}>
        {latest.title}
      </Link>

      {/* second article | Main Page */}
      {second && (
        <>
          <Link
            href={`/blog/${second.slug}`}
            className={`${styles.link} ${styles.secondToBottom}`}
          >
            <ArticleSmallImage src={second.imageUrl} />
          </Link>
          <Link href={`/blog/${second.slug}`} className={styles.secondTitle}>
            {second.title}
          </Link>
        </>
      )}
    </div>
  );
};
