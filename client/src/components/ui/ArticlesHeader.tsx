"use client";
import styles from "@/styles/ui/articlesHeader.module.scss";
import { ArticleBigImage } from "./ArticleBigImage";
import { ArticleSmallImage } from "./ArticleSmallImage";
import Link from "next/link";
import { useState } from "react";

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
}

export const ArticlesHeader = ({
  latest,
  second,
}: ArticlesHeaderProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className={styles.articlesHeader}>
      {/* latest article */}
      <div>
        <Link
          href={`/blog/${latest.slug}`}
          className={`${styles.link} ${
            hoveredId === latest.documentId ? styles.hovered : ""
          }`}
          onMouseEnter={() => setHoveredId(latest.documentId)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <ArticleBigImage src={latest.imageUrl} />
        </Link>
      </div>
      <h3 className={styles.latestTitle}>{latest.title}</h3>

      {/* second article | Main Page */}
      {second && (
        <>
          <Link
            href={`/blog/${second.slug}`}
            className={`${styles.link} ${styles.secondToBottom} ${
              hoveredId === second.documentId ? styles.hovered : ""
            }`}
            onMouseEnter={() => setHoveredId(second.documentId)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <ArticleSmallImage src={second.imageUrl} />
          </Link>
          <h3 className={styles.secondTitle}>{second.title}</h3>
        </>
      )}
    </div>
  );
};
