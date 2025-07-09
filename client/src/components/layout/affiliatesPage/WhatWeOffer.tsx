import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import styles from "@/styles/sections/affiliatesPage/whatWeOffer.module.scss";

export const WhatWeOffer = () => {
  return (
    <section className={styles.whatWeOffer}>
      <h2 className={styles.title}>
        You drive the traffic —<br />
        we handle the rest
      </h2>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="dollar"
          title="Fast Payouts"
          text="The average payout time is 7 days. Our finance support team will quickly respond to any questions you may have"
        />

        <OfferBunner
          icon="layers"
          title="A dedicated team of affiliate managers with SEO expertise"
          text="Support in scaling revenue and setting up analytics for any website"
        />

        <OfferBunner
          icon="settings"
          title="Personalized Approach"
          text="We increase rates and caps, and handle all approvals with the advertiser ourselve"
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="statistic"
          title="Statistics & Analytics"
          text="Your personal manager provides you with all key campaign metrics upon request"
        />

        <OfferBunner
          icon="user"
          title="Customer Care Team"
          text="Not just any support — it’s premium service, delivered by Alfaleads Network team"
        />

        <OfferBunner
          icon="refresh"
          title="We match advertisers to specific requests"
          text="Including those licensed for particular GEOs"
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={styles.mobile_offerBunnersContainer}>
        <OfferBunner
          icon="dollar"
          title="Fast Payouts"
          text="The average payout time is 7 days. Our finance support team will quickly respond to any questions you may have"
        />

        <OfferBunner
          icon="layers"
          title="A dedicated team of affiliate managers with SEO expertise"
          text="Support in scaling revenue and setting up analytics for any website"
        />

        <OfferBunner
          icon="settings"
          title="Personalized Approach"
          text="We increase rates and caps, and handle all approvals with the advertiser ourselve"
        />

        <OfferBunner
          icon="statistic"
          title="Statistics & Analytics"
          text="Your personal manager provides you with all key campaign metrics upon request"
        />

        <OfferBunner
          icon="user"
          title="Customer Care Team"
          text="Not just any support — it’s premium service, delivered by Alfaleads Network team"
        />

        <OfferBunner
          icon="refresh"
          title="We match advertisers to specific requests"
          text="Including those licensed for particular GEOs"
        />
      </div>
    </section>
  );
};
