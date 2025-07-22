"use client";
import styles from "@/styles/sections/footer.module.scss";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FooterMobile } from "./footer/FooterMobile";
import { FooterDesktop } from "./footer/FooterDesktop";

export const Footer = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  

  return (
    <footer className={styles.footer}>
      {isMobile ? (
        <FooterMobile/>
      ) : (
        <FooterDesktop/>
      )}
    </footer>
  );
};
