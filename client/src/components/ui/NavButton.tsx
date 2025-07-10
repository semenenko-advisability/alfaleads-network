"use client";
import styles from "@/styles/ui/navButton.module.scss";
import { useRouter } from "next/navigation";

interface NavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
  link: string;
}

export const NavButton = ({ text, position, dark, link }: NavButtonProps) => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push(link);
    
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
};
