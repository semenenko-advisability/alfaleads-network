import { fetchArticles } from "@/lib/fetchArticles";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import Link from "next/link";
import { ArticlesHeaderServer } from "@/components/ui/ArticlesHeaderServer";
import { formatDate } from "@/lib/formatDate";
import styles from "@/styles/sections/blogPage/blog.module.scss";

interface BlogServerProps {
  locale: string;
}

export async function BlogServer({ locale }: BlogServerProps) {
  try {
    const articles = await fetchArticles(locale);

    if (!articles || articles.length === 0) {
      return null;
    }

    const latest = articles[0];
    const second = articles[1];
    const others = articles.slice(2);

    return (
      <section className={styles.blog}>
        <div className={styles.articlesHeaderContainer}>
          <ArticlesHeaderServer
            locale={locale}
            latest={latest}
            second={second}
          />
        </div>
        <div
          className={`${styles.othersContainer} ${
            others.length < 3 ? styles.lessThanThree : styles.moreThanThree
          }`}
        >
          {others.map((article) => (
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

              <h3 className={styles.secondTitle}>{article.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching articles:", error);
    return null;
  }
}
