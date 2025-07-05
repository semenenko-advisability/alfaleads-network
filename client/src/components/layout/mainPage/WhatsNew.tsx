import { fetchTwoLatestArticles } from "@/lib/fetchArticles";
import styles from "@/styles/sections/mainPage/whatsNew.module.scss";
import { useQuery } from "@tanstack/react-query";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import Image from "next/image";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { ActionButton } from "@/components/ui/ActionButton";

export const WhatsNew = () => {
  const {
    data: articles,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["whatsNew"],
    queryFn: fetchTwoLatestArticles,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!articles || articles.length === 0) {
    return <div>You dont have articles to show</div>;
  }

  const latest = articles[0];
  const second = articles[1];

  return (
    <section className={styles.whatsNew}>
      <div className={styles.articlesContainer}>
        <div className={styles.bigImageContainer}>
          <Image
            src={latest.imageUrl}
            alt="article image"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <h2 className={styles.latestTitle}>{latest.title}</h2>

        <div className={styles.smallImageContainer}>
          <Image
            src={second.imageUrl}
            alt="article image"
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </div>

        <h2 className={styles.secondTitle}>{second.title}</h2>
      </div>

      <button className={styles.readMoreButton}>
        Read more
        <ArrowUpRight className={styles.arrowupright} />
      </button>

      <LayoutWrapper>
        <div className={styles.actionSectionContainer}>
          <h3 className={styles.actionSectionTitle}>
            Start earning <span className={styles.newLine}>today</span>
          </h3>
          <div className={styles.actionButtonsContainer}>
            <ActionButton text="Affiliates" onClick={() => {}} />
            <ActionButton
              text="Advertisers"
              onClick={() => {}}
              secondaryColor
            />
          </div>
        </div>
      </LayoutWrapper>
    </section>
  );
};
