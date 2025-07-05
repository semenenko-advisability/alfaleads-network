import styles from "@/styles/ui/marquee.module.scss";

interface MarqueeProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Marquee = ({ children, style }: MarqueeProps) => {
  return (
    <div className={styles.marquee} style={{ ...style }}>
      <div className={styles.marqueeContent}>{children}</div>
    </div>
  );
};
