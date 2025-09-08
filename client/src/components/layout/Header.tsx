"use client";
import { useState, useEffect, useCallback } from "react";
import styles from "@/styles/sections/header.module.scss";
import { AuthButton } from "../ui/AuthButton";
import { Burger } from "../ui/Burger";
import Image from "next/image";
import { NavMenu } from "./NavMenu";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence } from "framer-motion";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";

export const Header = observer(() => {
  const t = useTranslations("");
  const pathname = usePathname();
  const currentLocale = useLocale();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hasScrolledPastThreshold, setHasScrolledPastThreshold] =
    useState(false);

  const isNavMenuOpen = navMenuStore.isOpen;

  const nextLocale = currentLocale === "en" ? "ru" : "en";
  const isFormPage = pathname.includes("/form");
  const welcomePage = "/";
  const windowHeight = typeof window !== "undefined" ? window.innerHeight : 0;

  //update hasScrolledPastThreshold when the pathname changes
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    const scrollThreshold = isMobile ? windowHeight : windowHeight;
    setHasScrolledPastThreshold(window.scrollY > scrollThreshold);
  }, [pathname]);

  const handleScroll = useCallback(() => {
    if (isNavMenuOpen) {
      setIsVisible(true);
      return;
    }
    const currentScrollY = window.scrollY;
    const isMobile = window.innerWidth <= 768;
    const scrollThreshold = isMobile ? windowHeight : windowHeight;

    // Update the flag indicating whether the scroll position passed the threshold
    setHasScrolledPastThreshold(currentScrollY > scrollThreshold);

    if (currentScrollY < 10) {
      setIsVisible(true);
    } else if (
      currentScrollY > lastScrollY &&
      currentScrollY > scrollThreshold
    ) {
      setIsVisible(false);
    } else if (currentScrollY < lastScrollY) {
      setIsVisible(true);
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY, isNavMenuOpen]);

  useEffect(() => {
    if (isNavMenuOpen) {
      setIsVisible(true);
    }
  }, [isNavMenuOpen]);

  useEffect(() => {
    let ticking = false;

    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", throttledHandleScroll);
    };
  }, [handleScroll]);

  const handleClickLogoIcon = () => {
    navMenuStore.toggleMenu(false);
  };

  return (
    <header
      className={`${styles.header} ${
        isVisible ? styles.visible : styles.hidden
      } ${
        hasScrolledPastThreshold
          ? styles.filledBackground
          : styles.transparentBackground
      }`}
    >
      <Link
        href={welcomePage}
        className={styles.logoContainer}
        onClick={handleClickLogoIcon}
      >
        <Image
          src="/icons/logo.svg"
          alt="Alfaleads Network"
          fill
          className={styles.logoContainer_logo}
        />
      </Link>

      <nav className={styles.buttonsContainer}>
        {!pathname.includes("/form") && (
          <div className={styles.authContainer}>
            <Link
              href="https://my.alfaleads.net/signin"
              target="_blank"
              className={styles.loginButton}
            >
              {t("nav_menu_login")}
            </Link>
            <AuthButton text={t("nav_menu_register")} />
          </div>
        )}

        <div className={styles.actionButtonsContainer}>
          <div
            style={{
              opacity: isFormPage ? "0" : "1",
              transition: "opacity 0.3s ease-in-out",
            }}
          >
            <LanguageSwitcher nextLocale={nextLocale} />
          </div>

          <Burger
            isActive={isNavMenuOpen}
            onClick={() => navMenuStore.toggleMenu(!isNavMenuOpen)}
          />
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {isNavMenuOpen && <NavMenu />}
      </AnimatePresence>
    </header>
  );
});
