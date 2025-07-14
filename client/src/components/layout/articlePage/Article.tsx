"use client";
import Image from "next/image";
import styles from "@/styles/sections/articlePage/article.module.scss";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ReadMoreButton } from "@/components/ui/ReadMoreButton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useDateFormat } from "@/hooks/useDateFormat";
import { useLocale } from "next-intl";
import { SocialMediaButton } from "@/components/ui/SocialMediaButton";
import NotFound from "@/app/[locale]/not-found";

export const Article = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { id: slug } = useParams();

  const locale = useLocale();

  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", slug, locale],
    queryFn: () => fetchArticleBySlug(slug as string, locale),
    enabled: !!slug,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  const { en, ru } = useDateFormat(article?.createdAt as string);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!article) {
    return <NotFound />;
  }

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

      {isMobile && (
        <div className={styles.shareContainer}>
          <p className={styles.createdAt}>{locale === "en" ? en : ru}</p>
          <SocialMediaButton variant="share" link="" />
        </div>
      )}

      <div className={styles.contentContainer}>
        {article.contentBlocks.map((block) => (
          <div key={block.id}>
            <h2 className={styles.contentTitle}>{block.title}</h2>
            <p className={styles.contentDescription}>{block.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.moreNewsbuttonContainer}>
        <ReadMoreButton text="More news" />
      </div>
    </section>
  );
};
