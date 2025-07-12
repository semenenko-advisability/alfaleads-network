import Image from "next/image";
import styles from "@/styles/ui/articleSmallImage.module.scss";

interface ArticleSmallImageProps {
  src: string;
}

export const ArticleSmallImage = ({ src }: ArticleSmallImageProps) => {
  return (
    <div className={styles.articleSmallImage}>
      <Image src={src} alt="article image" fill className={styles.image} />
    </div>
  );
};
