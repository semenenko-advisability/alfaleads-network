"use client";
import { useState } from "react";
import styles from "@/styles/ui/registerNavButton.module.scss";
import { useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";
import { Link } from "@/i18n/navigation";

interface RegisterNavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
}

export const RegisterNavButton = observer(
  ({ text, position, dark }: RegisterNavButtonProps) => {
    const t = useTranslations("");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isNavMenuOpen = navMenuStore.isOpen;

    const handleLinkClick = () => {
      navMenuStore.toggleMenu(!isNavMenuOpen);
    };

    return (
      <div
        className={styles.buttonContainer}
        onMouseEnter={() => setIsMenuOpen(true)}
        onMouseLeave={() => setIsMenuOpen(false)}
      >
        <button
          className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
            dark ? styles.DarkButton : ""
          }`}
        >
          {text}
        </button>

        {isMenuOpen && (
          <div className={styles.dropdownMenu}>
            <Link href="/affiliates/form">
              <button
                className={styles.dropdownButton}
                onClick={handleLinkClick}
              >
                {t("nav_menu_affiliates")}
              </button>
            </Link>
            <Link href="/advertisers/form">
              <button
                className={styles.dropdownButton}
                onClick={handleLinkClick}
              >
                {t("nav_menu_advertisers")}
              </button>
            </Link>
          </div>
        )}
      </div>
    );
  }
);
