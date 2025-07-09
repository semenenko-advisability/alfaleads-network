import styles from "@/styles/ui/actionButton.module.scss";
import clsx from "clsx";

interface ActionButtonProps {
  text: string;
  onClick?: () => void;
  secondaryColor?: boolean;
  width?: string;
}

export const ActionButton = ({
  text,
  onClick,
  secondaryColor,
  width,
}: ActionButtonProps) => {
  return (
    <button
      className={clsx(
        styles.actionButton,
        secondaryColor && styles.actionButton_secondaryColor
      )}
      onClick={onClick}
      style={{ width: `${width}` }}
    >
      {text}
    </button>
  );
};
