"use client";
import styles from "@/styles/ui/socialMediaButton.module.scss";
import Instagram from "@/assets/icons/instagram.svg";
import LinkedIn from "@/assets/icons/linkedIn.svg";
import Telegram from "@/assets/icons/telegram.svg";
import Telegram36 from "@/assets/icons/telegram36.svg";
import Telegram24 from "@/assets/icons/telegram24.svg";
import Email24 from "@/assets/icons/email24.svg";
import Email from "@/assets/icons/email.svg";
import Share from "@/assets/icons/share.svg";
import { useLocale, useTranslations } from "next-intl";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useState } from "react";

interface SocialMediaButtonProps {
  variant:
    | "instagram"
    | "telegram"
    | "linkedIn"
    | "email"
    | "share"
    | "telegram36"
    | "telegram24"
    | "email24";
  link?: string;
  opacity?: string;
  white?: boolean;
}

export const SocialMediaButton = ({
  variant,
  link,
  opacity,
  white,
}: SocialMediaButtonProps) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const locale = useLocale();
  const t = useTranslations("");
  const isEn = locale === "en";
  const [showCopyNotification, setShowCopyNotification] = useState(false);

  const handleNavigate = async () => {
    let url: string;

    if (variant === "email" || variant === "email24") {
      url = "mailto:support@alfaleads.net";
    } else if (variant === "instagram") {
      url = isEn
        ? "https://www.instagram.com/alfaleads_ww?igsh=Y3VmbW4ycXdseWZz"
        : "https://www.instagram.com/alfaleads_cis?igsh=MXg4emNyMzVlazN5dA==";
    } else if (
      variant === "telegram" ||
      variant === "telegram36" ||
      variant === "telegram24"
    ) {
      url = "https://t.me/alfaleads_updates";
    } else if (variant === "linkedIn") {
      url = "https://www.linkedin.com/company/alfaleads/";
    } else if (variant === "share") {
      if (isMobile && navigator.share) {
        try {
          await navigator.share({
            title: "Alfaleads Network",
            text: "Discover Alfaleads Network - your trusted partner in affiliate marketing",
            url: link || window.location.href,
          });
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") {
            console.log("Share was cancelled by user");
            return;
          } else {
            console.log("Share failed with error:", error);
            // Fallback to copy on mobile if share fails
            await copyLinkToClipboard(link || window.location.href);
          }
        }
      } else {
        // Desktop or fallback: copy link to clipboard
        await copyLinkToClipboard(link || window.location.href);
      }
      return;
    } else {
      url = link || "";
    }

    if (variant === "email") {
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const copyLinkToClipboard = async (urlToCopy: string) => {
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setShowCopyNotification(true);

      // 3 seconds
      setTimeout(() => {
        setShowCopyNotification(false);
      }, 3000);
    } catch (error) {
      console.error("Failed to copy link to clipboard:", error);
      // Fallback: open in new tab
      window.open(urlToCopy, "_blank", "noopener,noreferrer");
    }
  };

  const iconVariant = () => {
    switch (variant) {
      case "instagram":
        return (
          <Instagram
            className={`${styles.socialMediaIcon} ${white ? styles.white : ""}`}
          />
        );
      case "telegram":
        return (
          <Telegram
            className={`${styles.socialMediaIcon} ${styles.telegram} ${
              white ? styles.white : ""
            }`}
          />
        );
      case "telegram36":
        return (
          <Telegram36
            className={`${styles.socialMediaIcon} ${white ? styles.white : ""}`}
          />
        );
      case "telegram24":
        return <Telegram24 className={`${styles.socialMediaIcon}`} />;
      case "email24":
        return <Email24 className={`${styles.socialMediaIcon}`} />;
      case "linkedIn":
        return (
          <LinkedIn
            className={`${styles.socialMediaIcon} ${white ? styles.white : ""}`}
          />
        );
      case "email":
        return (
          <Email className={`${styles.socialMediaIcon} ${styles.email}`} />
        );
      case "share":
        return <Share className={styles.socialMediaIcon} />;
    }
  };

  return (
    <div className={styles.socialMediaButtonContainer}>
      <button
        className={`${styles.socialMediaButton}`}
        style={{ opacity: opacity }}
        onClick={handleNavigate}
      >
        {iconVariant()}
      </button>
      {variant === "share" && showCopyNotification && (
        <div className={styles.copyNotification}>
          {isEn ? t("link_copied") : t("link_copied")}
        </div>
      )}
    </div>
  );
};
