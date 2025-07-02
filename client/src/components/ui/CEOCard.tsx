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
        <Image src={imagePath} alt="CEO" fill priority />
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
