"use client";
import { useState } from "react";
import styles from "@/styles/ui/authButton.module.scss";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { stepStore } from "@/store/stepStore";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";

interface AuthButtonProps {
  text: string;
}

export const AuthButton = observer(({ text }: AuthButtonProps) => {
  const t = useTranslations("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isNavMenuOpen = navMenuStore.isOpen;

  const handleLinkClick = () => {
    stepStore.setCurrentStep(1);

    if (isNavMenuOpen) {
      navMenuStore.toggleMenu(false);
    }
  };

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
          <Link
            href={"/affiliates/form"}
            className={styles.dropdownButton}
            onClick={handleLinkClick}
          >
            {t("nav_menu_affiliates")}
          </Link>

          <Link
            href={"/advertisers/form"}
            className={styles.dropdownButton}
            onClick={handleLinkClick}
          >
            {t("nav_menu_advertisers")}
          </Link>
        </div>
      )}
    </div>
  );
});
