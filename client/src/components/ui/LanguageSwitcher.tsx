"use client";
import Image from "next/image";
import styles from "@/styles/ui/languageSwitcher.module.scss";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface LanguageSwitcherProps {
  nextLocale: string;
}

export const LanguageSwitcher = ({ nextLocale }: LanguageSwitcherProps) => {
  const [hover, setHover] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Определяем текущий locale
  const currentLocale = pathname.split("/")[1] || "en";

  const switchToLanguage = (locale: string) => {
    // Устанавливаем cookie для middleware
    Cookies.set("NEXT_LOCALE", locale, { path: "/" });
    // Заменяем locale в пути
    const newPath = pathname.replace(/^\/(en|ru)/, `/${locale}`);
    router.push(newPath);
    // Закрываем меню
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
            onClick={() => switchToLanguage("en")}
          >
            EN
          </button>
          <button
            className={`${styles.dropdownButton} ${
              currentLocale === "ru" ? styles.active : ""
            }`}
            onClick={() => switchToLanguage("ru")}
          >
            RU
          </button>
        </div>
      )}
    </div>
  );
};
