"use client";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import styles from "@/styles/ui/readMoreButton.module.scss";
import Link from "next/link";
import { useLocale } from "next-intl";

interface ReadMoreButtonProps {
  text: string;
}

export const ReadMoreButton = ({ text }: ReadMoreButtonProps) => {
  const locale = useLocale();
  return (
    <div className={styles.readMoreButtonContainer}>
      <Link href={`/${locale}/blog`} className={styles.readMoreButton}>
        {text}
      </Link>
      <ArrowUpRight className={styles.arrowupright} />
    </div>
  );
};
