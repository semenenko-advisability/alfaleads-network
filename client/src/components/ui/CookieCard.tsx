"use client";
import { useState, useEffect } from "react";
import styles from "@/styles/ui/cookieCard.module.scss";
import { useTranslations, useLocale } from "next-intl";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCookieConsent } from "@/hooks/useCookieConsent";
import { cookiesModalStore } from "@/store/cookiesModal";
import { observer } from "mobx-react-lite";

export const CookieCard = observer(() => {
  const t = useTranslations("");
  const locale = useLocale();
  const { isOpen, toggleModal } = cookiesModalStore;
  const [mounted, setMounted] = useState(false);
  const { hasChoice, acceptCookies, declineCookies, isLoading } =
    useCookieConsent();

  useEffect(() => {
    setMounted(true);

    if (!isLoading && !hasChoice) {
      setTimeout(() => {
        toggleModal(true);
      }, 1000);
    }
  }, [isLoading, hasChoice]);

  const handleAccept = () => {
    acceptCookies();
    toggleModal(false);

    // enable analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
      });
    }
    console.log("Cookies accepted - analytics enabled");
  };

  const handleDecline = () => {
    declineCookies();
    toggleModal(false);

    // disable analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
      });
    }
    console.log("Cookies declined - analytics disabled");
  };

  const getCookiePolicyLink = () => {
    const isEn = locale === "en";
    const language = isEn ? "en" : "ru";
    const filename = isEn
      ? "en-COOKIE-POLICY-ALFALEADS-NETWORK.docx.pdf"
      : "ru-COOKIE-POLICY-ALFALEADS-NETWORK.pdf";

    return `/documents/${language}/${filename}`;
  };

  if (!mounted) return null;

  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.cookieCard}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className={styles.cookieCard_title}>{t("cookieCard_title")}</h2>
          <p className={styles.cookieCard_description}>
            {t("cookieCard_description")}{" "}
            <a
              href={getCookiePolicyLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cookieCard_policy}
            >
              {t("cookieCard_policy")}
            </a>
          </p>
          <div className={styles.cookieCard_buttonsContainer}>
            <button className={styles.cookieCard_button} onClick={handleAccept}>
              {t("cookieCard_accept_button")}
            </button>
            <button
              className={styles.cookieCard_button}
              onClick={handleDecline}
            >
              {t("cookieCard_decline_button")}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    modalRoot
  );
});
