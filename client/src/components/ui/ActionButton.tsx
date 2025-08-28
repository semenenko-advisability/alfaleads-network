"use client";
import styles from "@/styles/ui/actionButton.module.scss";
import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { stepStore } from "@/store/stepStore";
import { observer } from "mobx-react-lite";

interface ActionButtonProps {
  text: string;
  secondaryColor?: boolean;
  width?: string;
  href: string;
}

export const ActionButton = observer(
  ({ text, secondaryColor, width, href }: ActionButtonProps) => {
    const handleClick = () => {
      stepStore.setCurrentStep(1);
      return href;
    };

    return (
      <Link
        href={handleClick()}
        className={clsx(
          styles.actionButton,
          secondaryColor && styles.actionButton_secondaryColor
        )}
        style={{ width: `${width}` }}
      >
        {text}
      </Link>
    );
  }
);
