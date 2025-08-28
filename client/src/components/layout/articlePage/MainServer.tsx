import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { formatDate } from "@/lib/formatDate";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import NotFound from "@/app/[locale]/not-found";
import styles from "@/styles/sections/articlePage/main.module.scss";

interface MainServerProps {
  slug: string;
  locale: string;
}

export async function MainServer({ slug, locale }: MainServerProps) {
  try {
    const article = await fetchArticleBySlug(slug, locale);

    if (!article) {
      return <NotFound />;
    }

    const { en, ru } = formatDate(article.createdAt as string);

    return (
      <main className={styles.main}>
        <h1 className={styles.title}>{article.title}</h1>
        <div className={styles.shareContainer}>
          <p className={styles.createdAt}>{locale === "en" ? en : ru}</p>
          <SocialMediaButton variant="share" />
        </div>
      </main>
    );
  } catch (error) {
    console.error("Error fetching article for main:", error);
    return null;
  }
}
