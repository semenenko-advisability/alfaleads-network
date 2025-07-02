import ArrowUp from "@/assets/icons/arrow-up.svg";
import styles from "@/styles/ui/goUpButton.module.scss";
import { useEffect, useState } from "react";

export const GoUpButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button className={styles.goUpButton} onClick={() => window.scrollTo(0, 0)}>
      <ArrowUp />
    </button>
  );
};
