import styles from "@/styles/ui/progressBar.module.scss";

export const ProgressBar = ({ progress }: { progress: number }) => (
  <div className={styles.progressBar}>
    <div
      className={styles.progressBarFill}
      style={{
        width: `${progress}%`,
      }}
    />
  </div>
);
