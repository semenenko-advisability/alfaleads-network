import { useState } from "react";
import styles from "@/styles/ui/authButton.module.scss";
import { useTranslations } from "next-intl";
import Link from "next/link";

interface AuthButtonProps {
  text: string;
}

export const AuthButton = ({ text }: AuthButtonProps) => {
  const t = useTranslations("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
          <Link href="/affiliates/form">
            <button className={styles.dropdownButton}>
              {t("nav_menu_affiliates")}
            </button>
          </Link>

          <Link href="/advertisers/form">
            <button className={styles.dropdownButton}>
              {t("nav_menu_advertisers")}
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};
