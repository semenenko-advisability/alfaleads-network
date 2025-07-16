import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import styles from "@/styles/sections/affiliatesPage/whatWeOffer.module.scss";
import { useTranslations } from "next-intl";

export const WhatWeOffer = () => {
  const t = useTranslations();

  return (
    <section className={styles.whatWeOffer}>
      <h2 className={styles.title}>
        {t("what_we_offer_affiliates_title")
          .split("\n")
          .map((line, idx) => (
            <span key={idx}>
              {line}
              {idx === 0 && <br />}
            </span>
          ))}
      </h2>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="dollar"
          title={t("what_we_offer_fast_payouts")}
          text={t("what_we_offer_fast_payouts_text")}
        />

        <OfferBunner
          icon="layers"
          title={t("what_we_offer_dedicated_team")}
          text={t("what_we_offer_dedicated_team_text")}
        />

        <OfferBunner
          icon="settings"
          title={t("what_we_offer_personalized")}
          text={t("what_we_offer_personalized_text")}
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="statistic"
          title={t("what_we_offer_statistics")}
          text={t("what_we_offer_statistics_text")}
        />

        <OfferBunner
          icon="user"
          title={t("what_we_offer_customer_care")}
          text={t("what_we_offer_customer_care_text")}
        />

        <OfferBunner
          icon="refresh"
          title={t("what_we_offer_match_advertisers")}
          text={t("what_we_offer_match_advertisers_text")}
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={styles.mobile_offerBunnersContainer}>
        <OfferBunner
          icon="dollar"
          title={t("what_we_offer_fast_payouts")}
          text={t("what_we_offer_fast_payouts_text")}
        />

        <OfferBunner
          icon="layers"
          title={t("what_we_offer_dedicated_team")}
          text={t("what_we_offer_dedicated_team_text")}
        />

        <OfferBunner
          icon="settings"
          title={t("what_we_offer_personalized")}
          text={t("what_we_offer_personalized_text")}
        />

        <OfferBunner
          icon="statistic"
          title={t("what_we_offer_statistics")}
          text={t("what_we_offer_statistics_text")}
        />

        <OfferBunner
          icon="user"
          title={t("what_we_offer_customer_care")}
          text={t("what_we_offer_customer_care_text")}
        />

        <OfferBunner
          icon="refresh"
          title={t("what_we_offer_match_advertisers")}
          text={t("what_we_offer_match_advertisers_text")}
        />
      </div>
    </section>
  );
};
