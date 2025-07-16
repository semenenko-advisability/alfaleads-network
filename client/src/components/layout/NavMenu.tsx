import { createPortal } from "react-dom";
import { NavButton } from "../ui/NavButton";
import { SocialMediaButton } from "../ui/SocialMediaButton";
import Image from "next/image";
import styles from "@/styles/navMenu.module.scss";
import { Burger } from "../ui/Burger";

interface NavMenuProps {
  closeMenu: () => void;
}

export const NavMenu = ({ closeMenu }: NavMenuProps) => {
  const modalRoot = document.getElementById("modal");
  if (!modalRoot) return null;

  return createPortal(
    <nav className={styles.navMenuWrapper}>
      <div className={styles.navMenu}>
        <div className={styles.mobile_navMenuHeader}>
          <Image src="/icons/logo.svg" alt="logo" width={100} height={47} />
        </div>

        <div className={styles.navButtons}>
          <NavButton text="Affiliates" position="navMenu" link="/affiliates" />
          <NavButton
            text="Advertisers"
            position="navMenu"
            link="/advertisers"
          />
          <NavButton text="FAQ" position="navMenu" link="/faq" />
          <NavButton text="Blog" position="navMenu" link="/blog" />
          <NavButton text="Careers" position="navMenu" link="https://alfaleadsgroup.com/career/" />
        </div>

        <div className={styles.mobile_navButtonsContainer}>
          <NavButton text="Log in" position="footer" link="" />
          <NavButton text="Register" position="footer" link="" />

          <NavButton
            text="[ General inquiries ]"
            position="footer"
            link=""
            dark
          />
          <NavButton text="support@alfaleads.net" position="footer" link="mailto:support@alfaleads.net" />
        </div>

        <div className={styles.socialButtonsContainer}>
          <SocialMediaButton variant="instagram" opacity="100%" />
          <SocialMediaButton variant="telegram" opacity="100%" />
        </div>

        <div className={styles.mobile_burgerContainer}>
          <Burger isActive={true} onClick={() => {}} />
        </div>
      </div>
    </nav>,
    modalRoot
  );
};
