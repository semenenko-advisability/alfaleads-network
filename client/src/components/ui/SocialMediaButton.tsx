"use client";
import styles from "@/styles/ui/socialMediaButton.module.scss";
import Instagram from "@/assets/icons/instagram.svg";
import LinkedIn from "@/assets/icons/linkedin.svg";
import Telegram from "@/assets/icons/telegram.svg";
import Telegram36 from "@/assets/icons/telegram36.svg";
import Email from "@/assets/icons/email.svg";
import Share from "@/assets/icons/share.svg";
import { useLocale } from "next-intl";

interface SocialMediaButtonProps {
  variant:
    | "instagram"
    | "telegram"
    | "linkedIn"
    | "email"
    | "share"
    | "telegram36";
  link?: string;
  opacity?: string;
  smallIcon?: boolean;
}

export const SocialMediaButton = ({
  variant,
  link,
  opacity,
}: SocialMediaButtonProps) => {
  const locale = useLocale();
  const isEn = locale === "en";

  const handleNavigate = () => {
    let url: string;

    if (variant === "email") {
      url = "mailto:support@alfaleads.net";
    } else if (variant === "instagram") {
      url = isEn
        ? "https://www.instagram.com/alfaleads_ww?igsh=Y3VmbW4ycXdseWZz"
        : "https://www.instagram.com/alfaleads_cis?igsh=MXg4emNyMzVlazN5dA==";
    } else if (variant === "telegram" || variant === "telegram36") {
      url = "https://t.me/alfaleads_updates";
    } else if (variant === "linkedIn") {
      url = "https://www.linkedin.com/company/alfaleads/";
    } else if (variant === "share") {
      url = link || "";
    } else {
      url = link || "";
    }

    if (variant === "email") {
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const iconVariant = () => {
    switch (variant) {
      case "instagram":
        return <Instagram className={styles.socialMediaIcon} />;
      case "telegram":
        return (
          <Telegram
            className={`${styles.socialMediaIcon} ${styles.telegram}`}
          />
        );
      case "telegram36":
        return <Telegram36 className={`${styles.socialMediaIcon}`} />;
      case "linkedIn":
        return <LinkedIn className={styles.socialMediaIcon} />;
      case "email":
        return (
          <Email className={`${styles.socialMediaIcon} ${styles.email}`} />
        );
      case "share":
        return <Share className={styles.socialMediaIcon} />;
    }
  };

  return (
    <button
      className={`${styles.socialMediaButton}`}
      style={{ opacity: opacity }}
      onClick={handleNavigate}
    >
      {iconVariant()}
    </button>
  );
};
