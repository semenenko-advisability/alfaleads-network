import styles from "@/styles/ui/progressDots.module.scss";

interface ProgressDotsProps {
  length: number;
  active: number;
  onDotClick?: (index: number) => void;
}

export const ProgressDots = ({
  length,
  active,
  onDotClick,
}: ProgressDotsProps) => {
  return (
    <div className={styles.progressDots}>
      {[...Array(length)].map((_, idx) => (
        <div
          key={idx}
          className={`${styles.dot} ${idx === active && styles.active}  `}
          onClick={() => onDotClick?.(idx)}
          style={{ cursor: onDotClick ? "pointer" : "default" }}
        />
      ))}
    </div>
  );
};
