import { useState } from "react";
import styles from "@/styles/ui/authButton.module.scss";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface AuthButtonProps {
  text: string;
}

export const AuthButton = ({ text }: AuthButtonProps) => {
  const t = useTranslations("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const route = useRouter();
  return (
    <div
      className={styles.buttonContainer}
      onMouseEnter={() => setIsMenuOpen(true)}
      onMouseLeave={() => setIsMenuOpen(false)}
    >
      <button
        type="button"
        className={`${styles.button} ${
          text === "Register" || text === "Регистрация"
            ? styles.button_primary
            : styles.button_secondary
        }`}
      >
        {text}
      </button>

      {isMenuOpen && (
        <div className={styles.dropdownMenu}>
          <button
            className={styles.dropdownButton}
            onClick={() => route.push("/affiliates/form")}
          >
            {t("nav_menu_affiliates")}
          </button>
          <button
            className={styles.dropdownButton}
            onClick={() => route.push("/advertisers/form")}
          >
            {t("nav_menu_advertisers")}
          </button>
        </div>
      )}
    </div>
  );
};
