"use client";
import Image from "next/image";
import styles from "@/styles/ui/languageSwitcher.module.scss";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Cookies from "js-cookie";
import Link from "next/link";
import { useLocale } from "next-intl";

interface LanguageSwitcherProps {
  nextLocale: string;
}

export const LanguageSwitcher = ({ nextLocale }: LanguageSwitcherProps) => {
  const [hover, setHover] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const currentLocale = useLocale();

  const getLocalizedPath = (locale: string) => {
    return pathname.startsWith(`/${currentLocale}`)
      ? `/${locale}${pathname.substring(`/${currentLocale}`.length)}`
      : `/${locale}${pathname}`;
  };

  const handleLanguageChange = (locale: string) => {
    Cookies.set("NEXT_LOCALE", locale, { path: "/" });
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
          <Link href={getLocalizedPath("en")}>
            <button
              className={`${styles.dropdownButton} ${
                currentLocale === "en" ? styles.active : ""
              }`}
              onClick={() => handleLanguageChange("en")}
            >
              EN
            </button>
          </Link>
          <Link href={getLocalizedPath("ru")}>
            <button
              className={`${styles.dropdownButton} ${
                currentLocale === "ru" ? styles.active : ""
              }`}
              onClick={() => handleLanguageChange("ru")}
            >
              RU
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};
