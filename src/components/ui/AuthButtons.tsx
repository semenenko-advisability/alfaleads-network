import styles from "@/styles/ui/AuthButtons.module.scss";

interface AuthButtonsProps {
  text: string;
}

export const AuthButtons = ({ text }: AuthButtonsProps) => {
  return (
    <button
      type="button"
      className={`${styles.button} ${
        text === "Register" ? styles.button_primary : styles.button_secondary
      }`}
    >
      {text}
    </button>
  );
};
