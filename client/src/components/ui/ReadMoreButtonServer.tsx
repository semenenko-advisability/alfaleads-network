import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import styles from "@/styles/ui/readMoreButton.module.scss";
import Link from "next/link";

interface ReadMoreButtonServerProps {
  text: string;
  locale: string;
}

export const ReadMoreButtonServer = ({
  text,
  locale,
}: ReadMoreButtonServerProps) => {
  return (
    <Link href={`/${locale}/blog`} className={styles.readMoreButton}>
      {text}
      <ArrowUpRight className={styles.arrowupright} />
    </Link>
  );
};
