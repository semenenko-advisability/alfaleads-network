"use client";
import { useState } from "react";
import styles from "@/styles/ui/registerNavButton.module.scss";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";

interface RegisterNavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
}

export const RegisterNavButton = observer(
  ({ text, position, dark }: RegisterNavButtonProps) => {
    const t = useTranslations("");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const router = useRouter();

    const isNavMenuOpen = navMenuStore.isOpen;

    const handleAffiliatesForm = () => {
      router.push("/affiliates/form");
      navMenuStore.toggleMenu(!isNavMenuOpen);
    };

    const handleAdvertisersForm = () => {
      router.push("/advertisers/form");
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
            <button
              className={styles.dropdownButton}
              onClick={handleAffiliatesForm}
            >
              {t("nav_menu_affiliates")}
            </button>
            <button
              className={styles.dropdownButton}
              onClick={handleAdvertisersForm}
            >
              {t("nav_menu_advertisers")}
            </button>
          </div>
        )}
      </div>
    );
  }
);
