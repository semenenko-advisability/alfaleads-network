"use client";
import { cookiesModalStore } from "@/store/cookiesModal";
import { navMenuStore } from "@/store/navMenuStore";
import styles from "@/styles/ui/navButton.module.scss";
import { observer } from "mobx-react-lite";
import Link from "next/link";

interface NavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
  link: string;
  manageCookies?: boolean;
}

export const NavButton = observer(
  ({ text, position, dark, link, manageCookies }: NavButtonProps) => {
    const handleExternalLink = () => {
      if (manageCookies) {
        return cookiesModalStore.toggleModal(true);
      }
      window.open(link, "_blank");
      navMenuStore.toggleMenu(false);
    };

    const handleInternalLink = () => {
      navMenuStore.toggleMenu(false);
    };

    if (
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
      <Link href={link}>
        <button
          className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
            dark ? styles.DarkButton : ""
          }`}
          onClick={handleInternalLink}
        >
          {text}
        </button>
      </Link>
    );
  }
);
