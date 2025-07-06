"use client";
import styles from "@/styles/ui/burger.module.scss";
import clsx from "clsx";
import React from "react";

interface BurgerProps {
  isActive: boolean;
  onClick: () => void;
}

export const Burger = ({ isActive, onClick }: BurgerProps) => {
  return (
    <button
      className={clsx(styles.burger, { [styles.active]: isActive })}
      onClick={onClick} 
    >
      <span />
      <span />
      <span />
    </button>
  );
};
