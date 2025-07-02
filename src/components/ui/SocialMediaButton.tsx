import styles from "@/styles/ui/socialMediaButton.module.scss";
import Instagram from "@/assets/icons/instagram.svg";
import LinkedIn from "@/assets/icons/linkedin.svg";
import Telegram from "@/assets/icons/telegram.svg";
import Email from "@/assets/icons/email.svg";
import Share from "@/assets/icons/share.svg";

interface SocialMediaButtonProps {
  variant: "instagram" | "telegram" | "linkedIn" | "email" | "share";
  onClick: () => void
}

export const SocialMediaButton = ({variant, onClick}: SocialMediaButtonProps) => {
  const iconVariant = () => {
    switch (variant) {
      case "instagram":
        return <Instagram className={styles.socialMediaIcon} />
      case "telegram":
        return <Telegram className={styles.socialMediaIcon}/>;
      case "linkedIn":
        return <LinkedIn className={styles.socialMediaIcon}/>;
      case "email":
        return <Email className={styles.socialMediaIcon} />;
      case "share":
        return <Share className={styles.socialMediaIcon}/>;
    }
  };

  return <button className={styles.socialMediaButton} onClick={onClick}>{iconVariant()}</button>;
};
