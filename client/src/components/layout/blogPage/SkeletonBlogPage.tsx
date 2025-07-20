import styles from "@/styles/sections/blogPage/skeletonBlogPage.module.scss";

export const SkeletonBlogPage = () => {
  return (
    <div className={styles.skeletonBlogPage}>
      <div className={styles.headerContainer}>
        <div className={styles.latestImageContainer}>
          <div className={styles.latestImage} />
          <div className={styles.latestTitle} />
        </div>

        <div className={styles.secondImageContainer}>
          <div className={styles.secondImage} />
          <div className={styles.secondTitle} />
        </div>
      </div>

      <div className={styles.othersContainer}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div className={styles.articleContainer} key={index}>
            <div className={styles.article} />
            <div className={styles.latestTitle} />
          </div>
        ))}
      </div>
    </div>
  );
};
