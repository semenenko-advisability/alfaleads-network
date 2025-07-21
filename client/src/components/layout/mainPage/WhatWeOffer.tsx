import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { OfferBunner } from "@/components/ui/OfferBunner";
import { getTranslations } from "next-intl/server";
import styles from "@/styles/sections/mainPage/whatWeOffer.module.scss";

export const WhatWeOffer = async () => {
  const t = await getTranslations();
  return (
    <section className={styles.whatWeOffer}>
      <h2 className="visually-hidden">{t("what_we_offer_title")}</h2>
      <div
        className={`${styles.offerBunnersContainer} ${styles.mobileDisabled}`}
      >
        <OfferBunner
          icon="lock"
          title={t("what_we_offer_1_title")}
          text={t("what_we_offer_1_text")}
        />

        <OfferBunner
          icon="colums"
          title={t("what_we_offer_2_title")}
          text={t("what_we_offer_2_text")}
        />

        <OfferBunner
          icon="sparkle"
          title={t("what_we_offer_3_title")}
          text={t("what_we_offer_3_text")}
        />
      </div>

      <div
        className={`${styles.horizontalLineContainer} ${styles.mobileDisabled}`}
      >
        <HorizontalLine />
      </div>

      <div
        className={`${styles.offerBunnersContainer} ${styles.mobileDisabled}`}
      >
        <OfferBunner
          icon="settings"
          title={t("what_we_offer_4_title")}
          text={t("what_we_offer_4_text")}
        />

        <OfferBunner
          icon="arraowUp"
          title={t("what_we_offer_5_title")}
          text={t("what_we_offer_5_text")}
        />

        <OfferBunner
          icon="zap"
          title={t("what_we_offer_6_title")}
          text={t("what_we_offer_6_text")}
        />
      </div>

      <div className={styles.mobile_offerBunnersContainer}>
        <OfferBunner
          icon="lock"
          title={t("what_we_offer_1_title")}
          text={t("what_we_offer_1_text")}
        />

        <OfferBunner
          icon="colums"
          title={t("what_we_offer_2_title")}
          text={t("what_we_offer_2_text")}
        />

        <OfferBunner
          icon="sparkle"
          title={t("what_we_offer_3_title")}
          text={t("what_we_offer_3_text")}
        />

        <OfferBunner
          icon="settings"
          title={t("what_we_offer_4_title")}
          text={t("what_we_offer_4_text")}
        />

        <OfferBunner
          icon="arraowUp"
          title={t("what_we_offer_5_title")}
          text={t("what_we_offer_5_text")}
        />

        <OfferBunner
          icon="zap"
          title={t("what_we_offer_6_title")}
          text={t("what_we_offer_6_text")}
        />
      </div>
    </section>
  );
};
