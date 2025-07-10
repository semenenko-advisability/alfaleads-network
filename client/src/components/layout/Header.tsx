"use client";
import styles from "@/styles/sections/header.module.scss";
import { AuthButton } from "../ui/AuthButton";
import { Burger } from "../ui/Burger";
import Image from "next/image";
import { useState } from "react";
import { NavMenu } from "./NavMenu";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";


export const Header = () => {
  const [hover, setHover] = useState(false);
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Extract current locale from pathname
  const currentLocale = pathname.split("/")[1];
  const nextLocale = currentLocale === "en" ? "ru" : "en";

  const handleLanguageSwitch = () => {
    // Set cookie for middleware
    Cookies.set("NEXT_LOCALE", nextLocale, { path: "/" });
    // Replace locale in path
    const newPath = pathname.replace(/^\/(en|ru)/, `/${nextLocale}`);
    router.push(newPath);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Image
          src="/icons/logo.svg"
          alt="logo"
          fill
          className={styles.logoContainer_logo}
        />
      </div>

      <div className={styles.buttonsContainer}>
        <div className={styles.authContainer}>
          <AuthButton text="Login" />
          <AuthButton text="Register" />
        </div>

        <div className={styles.actionButtonsContainer}>
          <button
            className={styles.languageButton}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={handleLanguageSwitch}
          >
            <div className={styles.languageIcon}>
              <Image
                src="/icons/globe-icon.svg"
                alt="globe"
                width={24}
                height={24}
                priority
                className={`${styles.icon} ${
                  !hover ? styles.visible : styles.hidden
                }`}
              />
              <Image
                src="/icons/globe-icon-hover.svg"
                alt="globe"
                width={24}
                height={24}
                priority
                className={`${styles.icon} ${
                  hover ? styles.visible : styles.hidden
                }`}
              />
            </div>
          </button>

          <Burger isActive={false} onClick={() => setNavMenuOpen(true)} />
        </div>
      </div>

      {navMenuOpen && <NavMenu closeMenu={() => setNavMenuOpen(false)} />}
    </header>
  );
};
