import styles from "@/styles/ui/statisticBanner.module.scss";
import React from "react";

interface StatisticBannerProps {
  count: string;
  text: string;
  percentage?: boolean;
}

export const StatisticBanner = ({
  count,
  text,
  percentage,
}: StatisticBannerProps) => {
  return (
    <div className={styles.statisticBanner}>
      <h2 className={styles.statisticCount}>
        {count}
        {percentage && <span className={styles.percentage}>%</span>}{" "}
      </h2>
      <p className={styles.statisticText}>
        {text.split("\n").map((line, idx) => (
          <React.Fragment key={idx}>
            {line}
            <br />
          </React.Fragment>
        ))}
      </p>
    </div>
  );
};
