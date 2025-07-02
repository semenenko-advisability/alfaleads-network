import styles from "@/styles/ui/AuthButton.module.scss";

interface AuthButtonProps {
  text: string;
}

export const AuthButton = ({ text }: AuthButtonProps) => {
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
