import styles from "@/styles/ui/offerBunner.module.scss";
import Colums from "@/assets/icons/columns-increasing.svg";
import Lock from "@/assets/icons/lock.svg";
import Settings from "@/assets/icons/settings.svg";
import Sparkle from "@/assets/icons/sparkle.svg";
import Zap from "@/assets/icons/whitezap.svg";
import ArrowUp from "@/assets/icons/arrow-up32.svg";
import React from "react";

interface OfferBunnerProps {
  icon: "colums" | "lock" | "settings" | "sparkle" | "zap" | "arraowUp";
  title: string;
  text: string;
}

export const OfferBunner = ({ icon, title, text }: OfferBunnerProps) => {
  const renderIcon = () => {
    switch (icon) {
      case "colums":
        return <Colums />;
      case "lock":
        return <Lock />;
      case "settings":
        return <Settings />;
      case "sparkle":
        return <Sparkle />;
      case "zap":
        return <Zap />;
      case "arraowUp":
        return <ArrowUp />;
    }
  };

  return (
    <div className={styles.offerBunner}>
      <div className={styles.icon}>{renderIcon()}</div>
      <div className={styles.textContainer}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>
          {" "}
          {text.split("\n").map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              <br />
            </React.Fragment>
          ))}
        </p>
      </div>
    </div>
  );
};
