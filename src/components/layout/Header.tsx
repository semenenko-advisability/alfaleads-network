"use client";
import styles from "@/styles/sections/header.module.scss";
import { AuthButton } from "../ui/AuthButton";
import { Burger } from "../ui/Burger";
import Image from "next/image";

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Image
          src="/icons/logo.svg"
          alt="logo"
          fill
          className={styles.logoContainer_logo}
        />
      </div>

      <div className={styles.buttonsContainer}>
        <div className={styles.authContainer}>
          <AuthButton text="Login" />
          <AuthButton text="Register" />
        </div>

        <div className={styles.actionButtonsContainer}>
          <Image
            src="/icons/globe-icon.svg"
            alt="globe"
            width={24}
            height={24}
            className={styles.actionButtonsContainer_globe}
          />
          <Burger isActive={false} onClick={() => {}} />
        </div>
      </div>
    </header>
  );
};
