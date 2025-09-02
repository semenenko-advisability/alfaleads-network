"use client";
import Image from "next/image";
import styles from "@/styles/ui/languageSwitcher.module.scss";
import { useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { navMenuStore } from "@/store/navMenuStore";
import { observer } from "mobx-react-lite";

interface LanguageSwitcherProps {
  nextLocale: string;
}

export const LanguageSwitcher = observer(
  ({ nextLocale }: LanguageSwitcherProps) => {
    const [hover, setHover] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const currentLocale = useLocale();
    const router = useRouter();

    const isNavMenuOpen = navMenuStore.isOpen;

    const handleLanguageChange = (locale: "en" | "ru") => {
      router.replace(pathname, { locale });
      if (isNavMenuOpen) {
        navMenuStore.toggleMenu(false);
      }
      setIsMenuOpen(false);
      setHover(false);
    };

    return (
      <div
        className={styles.buttonContainer}
        onMouseEnter={() => {
          setIsMenuOpen(true);
          setHover(true);
        }}
        onMouseLeave={() => {
          setIsMenuOpen(false);
          setHover(false);
        }}
      >
        <button
          className={styles.languageButton}
          aria-label={`Switch to ${nextLocale} language`}
        >
          <div className={styles.languageIcon}>
            <Image
              src="/icons/globe-icon.svg"
              alt=""
              width={24}
              height={24}
              priority
              className={`${styles.icon} ${
                !hover ? styles.visible : styles.hidden
              }`}
            />
            <Image
              src="/icons/globe-icon-hover.svg"
              alt=""
              width={24}
              height={24}
              priority
              className={`${styles.icon} ${
                hover ? styles.visible : styles.hidden
              }`}
            />
          </div>
        </button>
        {isMenuOpen && (
          <div className={styles.dropdownMenu}>
            <button
              className={`${styles.dropdownButton} ${
                currentLocale === "en" ? styles.active : ""
              }`}
              onClick={() => handleLanguageChange("en")}
            >
              EN
            </button>
            <button
              className={`${styles.dropdownButton} ${
                currentLocale === "ru" ? styles.active : ""
              }`}
              onClick={() => handleLanguageChange("ru")}
            >
              RU
            </button>
          </div>
        )}
      </div>
    );
  }
);
