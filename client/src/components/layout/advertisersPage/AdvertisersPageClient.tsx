"use client";
import { WhatWeOffer } from "@/components/layout/advertisersPage/WhatWeOffer";
import { Main } from "@/components/layout/shared/Main";
import { WorkWithUs } from "@/components/layout/shared/WorkWithUs";
import { GoUpButton } from "@/components/ui/GoUpButton";
import { VerticalLine } from "@/components/ui/VerticalLine";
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

        <div
          className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
          aria-hidden="true"
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </>

      <WorkWithUs />

      <WhatWeOffer />

      <GoUpButton />
    </>
  );
}
