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
import { useLayoutEffect, useRef } from "react";

export const NavMenu = observer(() => {
  const t = useTranslations("");
  const locale = useLocale();
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  const isNavMenuOpen = navMenuStore.isOpen;

  const scrollYRef = useRef(0);

  useLayoutEffect(() => {
    if (isNavMenuOpen) {
      scrollYRef.current = window.scrollY;

      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.width = "100%";

      return () => {
        const html = document.documentElement;

        // Temporarily disable smooth scrolling so the page jumps instantly back
        const previousScrollBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";

        html.style.overflow = "";
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.width = "";
        document.body.style.top = "";

        // Restore scroll position AFTER resetting styles so that scroll takes effect
        window.scrollTo(0, scrollYRef.current);

        // Restore previous scroll-behavior value (if any)
        html.style.scrollBehavior = previousScrollBehavior;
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

      <motion.nav
        className={styles.navMenuWrapper}
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className={styles.navMenu}>
          <motion.div
            className={styles.mobile_navMenuHeader}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2, ease: "easeInOut", delay: 0.15 }}
          >
            <Image src="/icons/logo.svg" alt="logo" width={100} height={47} />
          </motion.div>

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

          <div className={styles.mobile_burgerContainer}>
            <Burger isActive={isNavMenuOpen} onClick={handleCloseMenu} />
          </div>
        </div>
      </motion.nav>
    </motion.div>,
    modalRoot
  );
});
