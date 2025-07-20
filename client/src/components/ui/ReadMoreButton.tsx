"use client";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import styles from "@/styles/ui/readMoreButton.module.scss";
import Link from "next/link";

interface ReadMoreButtonProps {
  text: string;
}

export const ReadMoreButton = ({ text }: ReadMoreButtonProps) => {
  return (
    <Link href="/blog" className={styles.readMoreButton}>
      {text}
      <ArrowUpRight className={styles.arrowupright} />
    </Link>
  );
};
