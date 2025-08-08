import { fetchArticles } from "@/lib/fetchArticles";
import { ArticleSmallImage } from "@/components/ui/ArticleSmallImage";
import Link from "next/link";
import styles from "@/styles/sections/blogPage/blog.module.scss";
import { ArticlesHeaderServer } from "@/components/ui/ArticlesHeaderServer";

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
        <h2 className="sr-only">Blog Articles</h2>
        <ArticlesHeaderServer latest={latest} second={second} />

        <div className={styles.othersContainer}>
          {others.map((article) => (
            <Link
              key={article.slug}
              href={`/${locale}/blog/${article.slug}`}
              className={styles.articleLink}
            >
              <ArticleSmallImage src={article.imageUrl} />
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
