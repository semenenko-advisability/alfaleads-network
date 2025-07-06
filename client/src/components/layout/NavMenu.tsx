import { createPortal } from "react-dom";
import styles from "@/styles/navMenu.module.scss";
import { NavButton } from "../ui/NavButton";
import { SocialMediaButton } from "../ui/SocialMediaButton";

interface NavMenuProps {
  closeMenu: () => void;
}

export const NavMenu = ({ closeMenu }: NavMenuProps) => {
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  return createPortal(
    <nav className={styles.navMenuWrapper} onMouseLeave={() => closeMenu()}>
      <div className={styles.navMenu}>
        <div className={styles.navButtons}>
          <NavButton text="Affiliates" position="navMenu" link="/affiliates" />
          <NavButton
            text="Advertisers"
            position="navMenu"
            link="/advertisers"
          />
          <NavButton text="FAQ" position="navMenu" link="/faq" />
          <NavButton text="Blog" position="navMenu" link="/blog" />
          <NavButton text="Careers" position="navMenu" link="/careers" />
        </div>

        <div className={styles.socialButtonsContainer}>
          <SocialMediaButton variant="instagram" link="" opacity="100%" />
          <SocialMediaButton variant="telegram" link="" opacity="100%" />
        </div>
      </div>
    </nav>,
    modalRoot
  );
};
