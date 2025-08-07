"use client";
import Image from "next/image";
import styles from "@/styles/ui/articleBigImage.module.scss";

interface ArticleBigImageProps {
  src: string;
}

export const ArticleBigImage = ({ src }: ArticleBigImageProps) => {
  return (
    <div
      className={styles.articleBigImage}
    >
      <Image src={src} alt="article image" fill className={styles.image} />
    </div>
  );
};
