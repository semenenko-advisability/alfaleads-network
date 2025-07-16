import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import styles from "@/styles/sections/affiliatesPage/whatWeOffer.module.scss";
import { useTranslations } from "next-intl";

export const WhatWeOffer = () => {
  const t = useTranslations();

  return (
    <section className={styles.whatWeOffer}>
      <h2 className="sr-only">What we offer</h2>
      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="sparkle"
          title={t("advertisers_what_we_offer_premium_title")}
          text={t("advertisers_what_we_offer_premium_text")}
        />

        <OfferBunner
          icon="lock"
          title={t("advertisers_what_we_offer_trusted_title")}
          text={t("advertisers_what_we_offer_trusted_text")}
        />

        <OfferBunner
          icon="maximize"
          title={t("advertisers_what_we_offer_marketing_title")}
          text={t("advertisers_what_we_offer_marketing_text")}
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="statistic"
          title={t("advertisers_what_we_offer_analytics_title")}
          text={t("advertisers_what_we_offer_analytics_text")}
        />

        <OfferBunner
          icon="globe"
          title={t("advertisers_what_we_offer_seo_title")}
          text={t("advertisers_what_we_offer_seo_text")}
        />

        <OfferBunner
          icon="shield"
          title={t("advertisers_what_we_offer_brand_title")}
          text={t("advertisers_what_we_offer_brand_text")}
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={styles.mobile_offerBunnersContainer}>
        <OfferBunner
          icon="sparkle"
          title={t("advertisers_what_we_offer_premium_title")}
          text={t("advertisers_what_we_offer_premium_text")}
        />

        <OfferBunner
          icon="lock"
          title={t("advertisers_what_we_offer_trusted_title")}
          text={t("advertisers_what_we_offer_trusted_text")}
        />

        <OfferBunner
          icon="maximize"
          title={t("advertisers_what_we_offer_marketing_title")}
          text={t("advertisers_what_we_offer_marketing_text")}
        />

        <OfferBunner
          icon="statistic"
          title={t("advertisers_what_we_offer_analytics_title")}
          text={t("advertisers_what_we_offer_analytics_text")}
        />

        <OfferBunner
          icon="globe"
          title={t("advertisers_what_we_offer_seo_title")}
          text={t("advertisers_what_we_offer_seo_text")}
        />

        <OfferBunner
          icon="shield"
          title={t("advertisers_what_we_offer_brand_title")}
          text={t("advertisers_what_we_offer_brand_text")}
        />
      </div>
    </section>
  );
};
