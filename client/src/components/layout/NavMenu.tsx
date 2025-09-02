"use client";
import { createPortal } from "react-dom";
import { NavButton } from "../ui/NavButton";
import { RegisterNavButton } from "../ui/RegisterNavButton";
import { SocialMediaButton } from "../ui/SocialMediaButton";
import Image from "next/image";
import styles from "@/styles/navMenu.module.scss";
import { Burger } from "../ui/Burger";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useLayoutEffect } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const NavMenu = observer(() => {
  const t = useTranslations("");
  const isMobile = useMediaQuery("(max-width: 576px)");
  const locale = useLocale();
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  const isNavMenuOpen = navMenuStore.isOpen;

  useLayoutEffect(() => {
    if (isNavMenuOpen) {
      // Only prevent scrolling without fixing body position
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";

      return () => {
        // Restore scrolling when menu closes
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      };
    }
  }, [isNavMenuOpen]);

  const handleCloseMenu = () => {
    navMenuStore.toggleMenu(false);
  };

  return createPortal(
    <motion.div
      key="nav-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 9999,
      }}
    >
      <div className={styles.overlay} onClick={handleCloseMenu} />

      <nav className={styles.navMenuWrapper}>
        <div className={styles.navMenu}>
          <div className={styles.mobile_navMenuHeader}>
            {!isMobile && (
              <Image src="/icons/logo.svg" alt="logo" width={100} height={50} />
            )}
          </div>

          <div className={styles.navButtons}>
            <NavButton
              text={t("nav_menu_affiliates")}
              position="navMenu"
              link="/affiliates"
            />
            <NavButton
              text={t("nav_menu_advertisers")}
              position="navMenu"
              link="/advertisers"
            />
            <NavButton
              text={t("nav_menu_faq")}
              position="navMenu"
              link="/faq"
            />
            <NavButton
              text={t("nav_menu_blog")}
              position="navMenu"
              link="/blog"
            />
            <NavButton
              text={t("nav_menu_careers")}
              position="navMenu"
              link="https://alfaleadsgroup.com/career/"
            />
          </div>

          <div className={styles.mobile_navButtonsContainer}>
            <NavButton
              text={t("nav_menu_login")}
              position="footer"
              link="https://my.alfaleads.net/signin"
            />

            <RegisterNavButton
              text={t("nav_menu_register")}
              position="footer"
            />

            <NavButton
              text={`[ ${t("nav_menu_general_inquiries")} ]`}
              position="footer"
              link="#"
              dark
            />
            <NavButton
              text="support@alfaleads.net"
              position="footer"
              link="mailto:support@alfaleads.net"
            />
          </div>

          <div className={styles.socialButtonsContainer}>
            <SocialMediaButton variant="instagram" opacity="100%" />
            <SocialMediaButton variant="linkedIn" opacity="100%" />
            {locale === "ru" && (
              <SocialMediaButton variant="telegram36" opacity="100%" />
            )}
          </div>
          {!isMobile && (
            <div className={styles.mobile_burgerContainer}>
              <Burger isActive={isNavMenuOpen} onClick={handleCloseMenu} />
            </div>
          )}
        </div>
      </nav>
    </motion.div>,
    modalRoot
  );
});
