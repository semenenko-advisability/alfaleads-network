import styles from "@/styles/ui/souceWeWorkWith.module.scss";

interface SouceWeWorkWithProps {
  source: string;
}

export const SouceWeWorkWith = ({ source }: SouceWeWorkWithProps) => {
  return <p className={styles.source}>{source}</p>;
};
