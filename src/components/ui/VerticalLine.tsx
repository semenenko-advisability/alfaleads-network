import styles from "@/styles/ui/verticalLine.module.scss";

interface VerticalLineProps {
  height?: number;
}

export const VerticalLine = ({ height }: VerticalLineProps) => {
  return (
    <span className={styles.verticalLine} style={{ height: `${height}px` }} />
  );
};
