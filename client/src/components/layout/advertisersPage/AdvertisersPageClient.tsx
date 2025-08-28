"use client";
import { WhatWeOffer } from "@/components/layout/advertisersPage/WhatWeOffer";
import { Main } from "@/components/layout/shared/Main";
import { WorkWithUs } from "@/components/layout/shared/WorkWithUs";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { SectionName } from "@/components/ui/SectionName";
import styles from "@/styles/sections/advertisersPage/page.module.scss";
import { useTranslations } from "next-intl";

export function AdvertisersPageClient() {
  const t = useTranslations();

  return (
    <>
      <>
        <Main
          title={t("advertisers_title")}
          actionTextHighlight={t("advertisers_action_highlight")}
          actionText={t("advertisers_action_text")}
          readyText={t("advertisers_ready_text")}
          buttonText={t("advertisers_main_button")}
        />
      </>

      <>
        <div className={styles.sectionNameWorkWithUsContainer}>
          <SectionName sectionTitle={t("work_with_us_section_title")} />
        </div>
        <LayoutWrapper>
          <WorkWithUs />
        </LayoutWrapper>
      </>

      <>
        <div className={styles.sectionNameWhatWeOfferContainer}>
          <SectionName sectionTitle={t("what_we_offer_section_title")} />
        </div>
        <LayoutWrapper>
          <WhatWeOffer />
        </LayoutWrapper>
      </>

      <GoUpButton />
    </>
  );
}
