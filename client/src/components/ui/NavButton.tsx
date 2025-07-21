"use client";
import { cookiesModalStore } from "@/store/cookiesModal";
import { navMenuStore } from "@/store/navMenuStore";
import styles from "@/styles/ui/navButton.module.scss";
import { observer } from "mobx-react-lite";
import Link from "next/link";
import React from "react";

interface NavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
  link: string;
  manageCookies?: boolean;
}

export const NavButton = observer(
  ({ text, position, dark, link, manageCookies }: NavButtonProps) => {
    const isNavMenuOpen = navMenuStore.isOpen;

    const handleLinkClick = () => {
      if (isNavMenuOpen) {
        navMenuStore.toggleMenu(false);
      }
    };

    const handleExternalLink = (
      e: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
      e.preventDefault();
      if (manageCookies) {
        cookiesModalStore.toggleModal(true);
      } else {
        window.open(link, "_blank");
      }
      handleLinkClick();
    };

    if (
      manageCookies ||
      link.includes(".pdf") ||
      link.includes(".docx") ||
      link.includes("/documents/") ||
      link.startsWith("mailto:") ||
      link.startsWith("http")
    ) {
      return (
        <button
          className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
            dark ? styles.DarkButton : ""
          }`}
          onClick={handleExternalLink}
        >
          {text}
        </button>
      );
    }

    return (
      <Link
        href={link}
        className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
          dark ? styles.DarkButton : ""
        }`}
        onClick={handleLinkClick}
      >
        {text}
      </Link>
    );
  }
);
