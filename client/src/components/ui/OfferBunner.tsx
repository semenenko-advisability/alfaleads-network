import React from "react";
import Colums from "@/assets/icons/columns-increasing.svg";
import Lock from "@/assets/icons/lock.svg";
import Settings from "@/assets/icons/settings.svg";
import Sparkle from "@/assets/icons/sparkle.svg";
import Zap from "@/assets/icons/whitezap.svg";
import ArrowUp from "@/assets/icons/arrow-up32.svg";
import Dollar from "@/assets/icons/dollar-sign.svg";
import Layers from "@/assets/icons/layers.svg";
import Statistic from "@/assets/icons/chart-line.svg";
import User from "@/assets/icons/user-round.svg";
import Refresh from "@/assets/icons/refresh-ccw.svg";
import Maximize from "@/assets/icons/maximize-2.svg";
import Shield from "@/assets/icons/shield-check.svg";
import Globe from "@/assets/icons/globe.svg";
import styles from "@/styles/ui/offerBunner.module.scss";

interface OfferBunnerProps {
  icon:
    | "colums"
    | "lock"
    | "settings"
    | "sparkle"
    | "zap"
    | "arraowUp"
    | "dollar"
    | "layers"
    | "statistic"
    | "user"
    | "refresh"
    | "maximize"
    | "shield"
    | "globe";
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
      case "dollar":
        return <Dollar />;
      case "layers":
        return <Layers />;
      case "statistic":
        return <Statistic />;
      case "user":
        return <User />;
      case "refresh":
        return <Refresh />;
      case "maximize":
        return <Maximize />;
      case "shield":
        return <Shield />;
      case "globe":
        return <Globe />;
      default:
        return null;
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
