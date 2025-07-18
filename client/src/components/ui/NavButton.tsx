"use client";
import { navMenuStore } from "@/store/navMenuStore";
import styles from "@/styles/ui/navButton.module.scss";
import { observer } from "mobx-react-lite";
import { useRouter } from "next/navigation";

interface NavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
  link: string;
}

export const NavButton = observer(
  ({ text, position, dark, link }: NavButtonProps) => {
    const router = useRouter();
    const isNavMenuOpen = navMenuStore.isOpen;

    const handleNavigate = () => {
      if (
        link.includes(".pdf") ||
        link.includes(".docx") ||
        link.includes("/documents/")
      ) {
        window.open(link, "_blank");
      } else if (link.startsWith("mailto:") || link.startsWith("http")) {
        window.open(link, "_blank");
      } else {
        router.push(link);
      }
      navMenuStore.toggleMenu(!isNavMenuOpen);
    };

    return (
      <button
        className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
          dark ? styles.DarkButton : ""
        }`}
        onClick={handleNavigate}
      >
        {text}
      </button>
    );
  }
);
