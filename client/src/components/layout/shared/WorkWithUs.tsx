import { TermsCard } from "@/components/ui/TermsCard";
import styles from "@/styles/sections/shared/workWithUs.module.scss";
import { useTranslations } from "next-intl";

export const WorkWithUs = () => {
  const t = useTranslations();

  return (
    <section className={styles.workWithUs}>
      <h2 className={styles.title}>Let’s talk terms</h2>

      <div className={styles.cardsContainer}>
        <TermsCard title="Vertical" text="iGaming" />
        <TermsCard
          title="Payment models"
          text="CPA, CPL, RevShare, Flat Fee, Hybrid & more on request"
        />
        <TermsCard title="GEO" text="175+ countries" />
        <TermsCard
          title="Payment methods"
          text="CAPITALIST, bank cards, WIRE, Wise, PayPal & more on request"
        />
        <TermsCard
          title="Traffic sources"
          text="SEO, ASO, PPC, UAC, In-App, SMS, Email & more on request"
        />
      </div>

      <div className={styles.videoContainer}>
        <video autoPlay muted loop playsInline className={styles.video}>
          <source src="/videos/waves.webm" type="video/webm" />
          {t("video_not_supported")}
        </video>
      </div>
    </section>
  );
};
