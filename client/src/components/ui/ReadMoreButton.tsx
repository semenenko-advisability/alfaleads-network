"use client";
import ArrowUpRight from "@/assets/icons/arrow-up-right.svg";
import styles from "@/styles/ui/readMoreButton.module.scss";
import { useRouter } from "next/navigation";

interface ReadMoreButtonProps {
  text: string
  
}

export const ReadMoreButton = ({ text }: ReadMoreButtonProps) => {
  const router = useRouter();

  const handleButton = () => {
    router.push("/blog");
  };

  return (
    <button className={styles.readMoreButton} onClick={handleButton}>
      {text}
      <ArrowUpRight className={styles.arrowupright} />
    </button>
  );
};
