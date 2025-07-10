import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import styles from "@/styles/sections/affiliatesPage/whatWeOffer.module.scss";

export const WhatWeOffer = () => {
  return (
    <section className={styles.whatWeOffer}>
      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="sparkle"
          title="Premium Service"
          text="Your manager will address any questions. Integrators handle tech support, while finance managers take care of reconciliations and invoices"
        />

        <OfferBunner
          icon="lock"
          title="Trusted Affiliates"
          text="We work with a strong pool of affiliates — many of them with us for 3–5 years. Always ready to share traffic stats on their campaigns"
        />

        <OfferBunner
          icon="maximize"
          title="Marketing Strategy"
          text="We’ll create a media plan tailored to your request. Plus, we can offer alternative GEOs or sources that convert just as well"
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={`${styles.cardsContainer} ${styles.mobileDisabled}`}>
        <OfferBunner
          icon="statistic"
          title="Pre-launch Analytics"
          text="9 years with industry leaders and market research. We’ll guide you on payments, approaches, and feedback from affiliates and players for new offers and GEOs"
        />

        <OfferBunner
          icon="globe"
          title="SEO Forecast"
          text="60% of our traffic is SEO-based. We work with websites in Sweden, Australia, France, and other high-profit GEOs, and we can predict your budget based on EPC insights"
        />

        <OfferBunner
          icon="shield"
          title="Brand Safety"
          text="To protect your brand we’ll send 100% of brand keyword traffic your way"
        />
      </div>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <div className={styles.mobile_offerBunnersContainer}>
        <OfferBunner
          icon="sparkle"
          title="Premium Service"
          text="Your manager will address any questions. Integrators handle tech support, while finance managers take care of reconciliations and invoices"
        />

        <OfferBunner
          icon="lock"
          title="Trusted Affiliates"
          text="We work with a strong pool of affiliates — many of them with us for 3–5 years. Always ready to share traffic stats on their campaigns"
        />

        <OfferBunner
          icon="maximize"
          title="Marketing Strategy"
          text="We’ll create a media plan tailored to your request. Plus, we can offer alternative GEOs or sources that convert just as well"
        />

        <OfferBunner
          icon="statistic"
          title="Pre-launch Analytics"
          text="9 years with industry leaders and market research. We’ll guide you on payments, approaches, and feedback from affiliates and players for new offers and GEOs"
        />

        <OfferBunner
          icon="globe"
          title="SEO Forecast"
          text="60% of our traffic is SEO-based. We work with websites in Sweden, Australia, France, and other high-profit GEOs, and we can predict your budget based on EPC insights"
        />

        <OfferBunner
          icon="shield"
          title="Brand Safety"
          text="To protect your brand we’ll send 100% of brand keyword traffic your way"
        />
      </div>
    </section>
  );
};
