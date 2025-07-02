import styles from "@/styles/ui/actionButton.module.scss";
import clsx from "clsx";

interface ActionButtonProps {
  text: string;
  onClick?: () => void;
  secondaryColor?: boolean;
}

export const ActionButton = ({
  text,
  onClick,
  secondaryColor,
}: ActionButtonProps) => {
  return (
    <button
      className={clsx(
        styles.actionButton,
        secondaryColor && styles.actionButton_secondaryColor
      )}
      onClick={onClick}
    >
      {text}
    </button>
  );
};
