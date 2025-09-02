"use client";
import { createPortal } from "react-dom";
import { NavButton } from "../ui/NavButton";
import { RegisterNavButton } from "../ui/RegisterNavButton";
import { SocialMediaButton } from "../ui/SocialMediaButton";
import styles from "@/styles/navMenu.module.scss";
import { observer } from "mobx-react-lite";
import { navMenuStore } from "@/store/navMenuStore";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useLayoutEffect } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const NavMenu = observer(() => {
  const t = useTranslations("");
  const isMobile = useMediaQuery("(max-width: 992px)");
  const locale = useLocale();
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  const isNavMenuOpen = navMenuStore.isOpen;

  useLayoutEffect(() => {
    if (isNavMenuOpen) {
      // Only prevent scrolling without fixing body position
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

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
      <motion.div
        className={styles.overlay}
        onClick={handleCloseMenu}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      />

      <motion.nav
        className={styles.navMenuWrapper}
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{
          type: "spring",
          damping: 28,
          stiffness: 200,
          mass: 0.8,
          restDelta: 0.01,
          restSpeed: 0.01,
        }}
      >
        <motion.div
          className={styles.navMenu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.08, duration: 0.25, ease: "easeOut" }}
        >
          <motion.div
            className={styles.navButtons}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.25, ease: "easeOut" }}
            >
              <NavButton
                text={t("nav_menu_affiliates")}
                position="navMenu"
                link="/affiliates"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.25, ease: "easeOut" }}
            >
              <NavButton
                text={t("nav_menu_advertisers")}
                position="navMenu"
                link="/advertisers"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.25, ease: "easeOut" }}
            >
              <NavButton
                text={t("nav_menu_faq")}
                position="navMenu"
                link="/faq"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.25, ease: "easeOut" }}
            >
              <NavButton
                text={t("nav_menu_blog")}
                position="navMenu"
                link="/blog"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.25, ease: "easeOut" }}
            >
              <NavButton
                text={t("nav_menu_careers")}
                position="navMenu"
                link="https://alfaleadsgroup.com/career/"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.mobile_navButtonsContainer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.3, ease: "easeOut" }}
          >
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
          </motion.div>

          <motion.div
            className={styles.socialButtonsContainer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.3, ease: "easeOut" }}
          >
            <SocialMediaButton variant="instagram" opacity="100%" />
            <SocialMediaButton variant="linkedIn" opacity="100%" />
            {locale === "ru" && (
              <SocialMediaButton variant="telegram36" opacity="100%" />
            )}
          </motion.div>

          {!isMobile && (
            <motion.div
              className={styles.columnContent}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.3, ease: "easeOut" }}
            >
              <p className={styles.columnTitle}>
                [ {t("footer_general_inquiries")} ]
              </p>
              <NavButton
                text="support@alfaleads.net"
                position="footer"
                link="mailto:support@alfaleads.net"
              />
            </motion.div>
          )}
        </motion.div>
      </motion.nav>
    </motion.div>,
    modalRoot
  );
});
