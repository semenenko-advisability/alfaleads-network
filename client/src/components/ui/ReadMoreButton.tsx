"use client";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import styles from "@/styles/ui/readMoreButton.module.scss";
import { Link } from "@/i18n/navigation";

interface ReadMoreButtonProps {
  text: string;
}

export const ReadMoreButton = ({ text }: ReadMoreButtonProps) => {
  return (
    <div className={styles.readMoreButtonContainer}>
      <Link href="/blog" className={styles.readMoreButton}>
        {text}
      </Link>
      <ArrowUpRight className={styles.arrowupright} />
    </div>
  );
};
