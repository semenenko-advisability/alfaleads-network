import ArrowBackIcon from "@/assets/icons/arrow-back.svg";
import styles from "@/styles/ui/goBackButton.module.scss";
import { useTranslations } from "next-intl";

interface GoBackButtonProps {
  onClick: () => void;
}

export const GoBackButton = ({ onClick }: GoBackButtonProps) => {
  const t = useTranslations();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onClick();
  };

  return (
    <button className={styles.goBackButton} onClick={handleClick}>
      <ArrowBackIcon />
      <span>{t("back_button")}</span>
    </button>
  );
};
