import styles from "@/styles/ui/sectionName.module.scss";

interface SectionNameProps {
  sectionTitle: string;
}

export const SectionName = ({ sectionTitle }: SectionNameProps) => {
  return <h3 className={styles.sectionName}>[ {sectionTitle} ]</h3>;
};
