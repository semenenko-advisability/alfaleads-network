import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import styles from "@/styles/sections/mainPage/whatWeOffer.module.scss";

export const WhatWeOffer = () => {
  return (
    <section className={styles.whatWeOffer}>
      <div className={styles.offerBunnerContainer}>
        <OfferBunner
          icon="lock"
          title="Reliable traffic"
          text={`We work only with large, trusted\naffiliates and guarantee stable,\nhigh-quality traffic`}
        />

        <OfferBunner
          icon="colums"
          title="Top-performing offers"
          text={`Exclusive terms, high payouts,\nand generous caps`}
        />

        <OfferBunner
          icon="sparkle"
          title="Premium service"
          text={`Partner support at every stage —\nfrom launching new GEOs to\nstreamlining traffic flows`}
        />
      </div>

      <div className={styles.horizontalLineContainer}>
        <HorizontalLine />
      </div>

      <div className={styles.offerBunnerContainer}>
        <OfferBunner
          icon="settings"
          title="Tailored approach"
          text={`We match you with the most\nrelevant products, negotiate top\nrates, and help to build out\nanalytics`}
        />

        <OfferBunner
          icon="arraowUp"
          title="9 years strong"
          text={`Established in iGaming & Affiliate\nMarketing since 2016`}
        />

        <OfferBunner
          icon="zap"
          title="Driven by experts"
          text={`Top-tier sales team. Full support\nat every stage of your traffic\nfunnel`}
        />
      </div>
    </section>
  );
};
