import ArrowBackIcon from "@/assets/icons/arrow-back.svg";
import styles from "@/styles/ui/goBackButton.module.scss";

interface GoBackButtonProps {
  onClick: () => void;
}

export const GoBackButton = ({ onClick }: GoBackButtonProps) => {
  return (
    <button className={styles.goBackButton} onClick={onClick}>
      <ArrowBackIcon />
      <span>Back</span>
    </button>
  );
};
