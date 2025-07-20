import styles from "@/styles/sections/articlePage/skeletonArticlePage.module.scss";

export const SkeletonArticlePage = () => {
  return (
    <div className={styles.skeletonArticlePage}>
      <div className={styles.headerContainer}>
        <div className={styles.text} />
        <div className={styles.text} />
        <div className={styles.text} />
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.image} />
        <div className={styles.textContainer}>
          <div className={styles.text} />
          <div className={styles.text} />
          <div className={styles.text} />
          <div className={styles.text} />
          <div className={styles.text} />
          <div className={styles.text} />
        </div>
        <div className={styles.image} />
        <div className={styles.textContainer}>
          <div className={styles.text} />
          <div className={styles.text} />
          <div className={styles.text} />
        </div>
      </div>
    </div>
  );
};
