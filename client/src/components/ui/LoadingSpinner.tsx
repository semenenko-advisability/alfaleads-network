import styles from "@/styles/ui/loadingSpinner.module.scss";

interface LoadingSpinnerProps {
  size?: "small" | "medium" | "large";
  color?: string;
}

export const LoadingSpinner = ({
  size = "medium",
  color = "#f5f5f5",
}: LoadingSpinnerProps) => {
  return (
    <div className={`${styles.spinner} ${styles[size]}`}>
      <div className={styles.spinnerInner} style={{ borderTopColor: color }} />
    </div>
  );
};
