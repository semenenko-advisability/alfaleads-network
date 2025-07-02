import styles from "@/styles/ui/seoCard.module.scss";
import React from "react";

interface SEOCardProps {
  text: string;
}

export const SEOCard = ({ text }: SEOCardProps) => {
  return (
    <div className={styles.seoCard}>
      <span className={styles.dot} />

      <h3 className={styles.text}>
        {text.split("\n").map((line, idx) => (
          <React.Fragment key={idx}>
            {line}
            <br />
          </React.Fragment>
        ))}
      </h3>
    </div>
  );
};
