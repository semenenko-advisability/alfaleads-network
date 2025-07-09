import styles from "@/styles/ui/progressDots.module.scss";

interface ProgressDotsProps {
  length: number;
  active: number;
}

export const ProgressDots = ({ length, active }: ProgressDotsProps) => {
  return (
    <div className={styles.progressDots}>
      {[...Array(length)].map((_, idx) => (
        <div
          key={idx}
          className={`${styles.dot} ${idx === active && styles.active}  `}
        />
      ))}
    </div>
  );
};
