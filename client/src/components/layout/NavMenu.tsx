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
  const isClosing = navMenuStore.isClosing;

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

  // Don't render if menu is not open and not closing
  if (!isNavMenuOpen && !isClosing) {
    return null;
  }

  const handleCloseMenu = () => {
    navMenuStore.toggleMenu(false);
  };

  // Animation variants for opening and closing
  const getAnimationProps = (
    openInitial: Record<string, number | string>,
    openAnimate: Record<string, number | string>,
    openTransition: Record<string, number | string | boolean>,
    closeDelay: number = 0
  ) => {
    if (isClosing) {
      return {
        initial: openAnimate, // Start from the open state
        animate: openInitial, // Go back to initial state
        transition: {
          ...openTransition,
          delay: closeDelay,
        },
      };
    }
    return {
      initial: openInitial,
      animate: openAnimate,
      transition: openTransition,
    };
  };

  return createPortal(
    <motion.div
      key="nav-menu"
      {...getAnimationProps(
        { opacity: 0 },
        { opacity: 1 },
        { duration: 0.3, ease: "easeOut" },
        0.5 // Close after other elements
      )}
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
        {...getAnimationProps(
          { opacity: 0 },
          { opacity: 1 },
          { duration: 0.2, ease: "easeOut" },
          0.4 // Close slightly before main container
        )}
      />

      <motion.nav
        className={styles.navMenuWrapper}
        {...getAnimationProps(
          { y: "-100%" },
          { y: 0 },
          {
            type: "spring",
            damping: 28,
            stiffness: 200,
            mass: 0.8,
            restDelta: 0.01,
            restSpeed: 0.01,
          },
          0.3 // Start closing earlier
        )}
      >
        <motion.div
          className={styles.navMenu}
          {...getAnimationProps(
            { opacity: 0 },
            { opacity: 1 },
            { delay: 0.08, duration: 0.25, ease: "easeOut" },
            0.25 // Close earlier than nav wrapper
          )}
        >
          <motion.div
            className={styles.navButtons}
            {...getAnimationProps(
              { opacity: 0, y: -20 },
              { opacity: 1, y: 0 },
              { delay: 0.15, duration: 0.3, ease: "easeOut" },
              0.2 // Close before nav menu content
            )}
          >
            <motion.div
              {...getAnimationProps(
                { opacity: 0, y: -15 },
                { opacity: 1, y: 0 },
                { delay: 0.2, duration: 0.25, ease: "easeOut" },
                0.15 // Close first (reverse order)
              )}
            >
              <NavButton
                text={t("nav_menu_affiliates")}
                position="navMenu"
                link="/affiliates"
              />
            </motion.div>
            <motion.div
              {...getAnimationProps(
                { opacity: 0, y: -15 },
                { opacity: 1, y: 0 },
                { delay: 0.25, duration: 0.25, ease: "easeOut" },
                0.12 // Close second
              )}
            >
              <NavButton
                text={t("nav_menu_advertisers")}
                position="navMenu"
                link="/advertisers"
              />
            </motion.div>
            <motion.div
              {...getAnimationProps(
                { opacity: 0, y: -15 },
                { opacity: 1, y: 0 },
                { delay: 0.3, duration: 0.25, ease: "easeOut" },
                0.09 // Close third
              )}
            >
              <NavButton
                text={t("nav_menu_faq")}
                position="navMenu"
                link="/faq"
              />
            </motion.div>
            <motion.div
              {...getAnimationProps(
                { opacity: 0, y: -15 },
                { opacity: 1, y: 0 },
                { delay: 0.35, duration: 0.25, ease: "easeOut" },
                0.06 // Close fourth
              )}
            >
              <NavButton
                text={t("nav_menu_blog")}
                position="navMenu"
                link="/blog"
              />
            </motion.div>
            <motion.div
              {...getAnimationProps(
                { opacity: 0, y: -15 },
                { opacity: 1, y: 0 },
                { delay: 0.4, duration: 0.25, ease: "easeOut" },
                0.03 // Close fifth (last button)
              )}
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
            {...getAnimationProps(
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0 },
              { delay: 0.45, duration: 0.3, ease: "easeOut" },
              0.18 // Close after nav buttons container
            )}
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
            {...getAnimationProps(
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0 },
              { delay: 0.5, duration: 0.3, ease: "easeOut" },
              0.15 // Close after mobile buttons
            )}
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
              {...getAnimationProps(
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0 },
                { delay: 0.55, duration: 0.3, ease: "easeOut" },
                0.1 // Close last element first
              )}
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
