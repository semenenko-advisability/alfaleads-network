import Image from "next/image";
import styles from "@/styles/ui/ceoCard.module.scss";
import React from "react";

interface CEOCardProps {
  imagePath: string;
  text: React.ReactNode;
  who: string;
}

export const CEOCard = ({ imagePath, text, who }: CEOCardProps) => {
  return (
    <div className={styles.ceoCard}>
      <div className={styles.imageContainer}>
        <Image src={imagePath} alt="CEO" priority width={315} height={378} />
      </div>

      <div className={styles.textContainer}>
        <h3 className={styles.text}>{text}</h3>

        <div className={styles.whoContainer}>
          <p className={styles.who}>{who}</p>
          <p className={styles.position}>CEO Alfaleads Network</p>
        </div>
      </div>
    </div>
  );
};

export const CEOCardImage = ({ imagePath }: { imagePath: string }) => {
  return (
    <div className={styles.imageContainer}>
      <Image src={imagePath} alt="CEO" priority width={328} height={394} />
    </div>
  );
};

export const CEOCardName = ({ text }: { text: React.ReactNode }) => {
  return (
    <div className={styles.whoContainer}>
      <p className={styles.who}>{text}</p>
      <p className={styles.position}>CEO Alfaleads Network</p>
    </div>
  );
};

export const CEOCardText = ({ text }: { text: React.ReactNode }) => {
  return (
    <div className={styles.textContainer}>
      <h3 className={styles.text}>{text}</h3>
    </div>
  );
};
