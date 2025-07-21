"use client";
import ArrowUp from "@/assets/icons/arrow-up.svg";
import styles from "@/styles/ui/goUpButton.module.scss";
import { useEffect, useState } from "react";

export const GoUpButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldBeVisible = window.scrollY > window.innerHeight;
      setVisible(shouldBeVisible);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button className={styles.goUpButton} onClick={handleClick}>
      <ArrowUp />
    </button>
  );
};
