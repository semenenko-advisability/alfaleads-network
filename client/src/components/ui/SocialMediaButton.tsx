import styles from "@/styles/ui/socialMediaButton.module.scss";
import Instagram from "@/assets/icons/instagram.svg";
import LinkedIn from "@/assets/icons/linkedin.svg";
import Telegram from "@/assets/icons/telegram.svg";
import Email from "@/assets/icons/email.svg";
import Share from "@/assets/icons/share.svg";
import { useRouter } from "next/navigation";

interface SocialMediaButtonProps {
  variant: "instagram" | "telegram" | "linkedIn" | "email" | "share";
  link: string;
  opacity?: string;
  smallIcon?: boolean;
}

export const SocialMediaButton = ({
  variant,
  link,
  opacity,
}: SocialMediaButtonProps) => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push(link);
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
