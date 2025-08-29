import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import { fetchArticles } from "@/lib/fetchArticles";
import Link from "next/link";
import styles from "@/styles/sections/articlePage/suggestions.module.scss";
import { formatDate } from "@/lib/formatDate";

interface SuggestionsServerProps {
  currentSlug: string;
  locale: string;
}

export async function SuggestionsServer({
  currentSlug,
  locale,
}: SuggestionsServerProps) {
  try {
    const articles = await fetchArticles(locale);

    if (!articles || articles.length === 0) {
      return null;
    }

    const suggestions = articles
      .filter((a) => a.slug !== currentSlug)
      .slice(0, 3);

    if (suggestions.length === 0) {
      return null;
    }

    return (
      <section
        className={`${styles.suggestions} ${
          suggestions.length < 3 ? styles.lessThanThree : styles.moreThanThree
        }`}
      >
        {suggestions.map((article) => (
          <Link
            key={article.slug}
            href={`/${locale}/blog/${article.slug}`}
            className={styles.articleLink}
          >
            <ArticleSmallImage src={article.imageUrl} />

            <p className={styles.articleDate}>
              {locale === "en"
                ? formatDate(article.createdAt).en
                : formatDate(article.createdAt).ru}
            </p>

            <h2 className={styles.articleTitle}>{article.title}</h2>
          </Link>
        ))}
      </section>
    );
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    return null;
  }
}
