"use client";
import { useState } from "react";
import styles from "@/styles/ui/authButton.module.scss";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useLocale } from "next-intl";
import { stepStore } from "@/store/stepStore";
import { observer } from "mobx-react-lite";

interface AuthButtonProps {
  text: string;
}

export const AuthButton = observer(({ text }: AuthButtonProps) => {
  const t = useTranslations("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const locale = useLocale();

  const getHref = (path: string) => `/${locale}${path}`;

  const handleClickAffiliatesForm = () => {
    stepStore.setCurrentStep(1);
    return getHref("/affiliates/form");
  };

  const handleClickAdvertisersForm = () => {
    stepStore.setCurrentStep(1);
    return getHref("/advertisers/form");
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
            href={handleClickAffiliatesForm()}
            className={styles.dropdownButton}
          >
            {t("nav_menu_affiliates")}
          </Link>

          <Link
            href={handleClickAdvertisersForm()}
            className={styles.dropdownButton}
          >
            {t("nav_menu_advertisers")}
          </Link>
        </div>
      )}
    </div>
  );
});
