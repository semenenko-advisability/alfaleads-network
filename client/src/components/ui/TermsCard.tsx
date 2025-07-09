import styles from "@/styles/ui/termsCard.module.scss";

interface TermsCardProps {
  title: string;
  text: string;
}

export const TermsCard = ({ title, text }: TermsCardProps) => {
  return (
    <div className={styles.card}>
      <div className={styles.dotContainer}>
        <span className={styles.dot} />
      </div>
      <div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardText}>{text}</p>
      </div>
    </div>
  );
};
