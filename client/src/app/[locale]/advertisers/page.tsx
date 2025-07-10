import { WhatWeOffer } from "@/components/layout/advertisersPage/WhatWeOffer";
import { Main } from "@/components/layout/shared/Main";
import { WorkWithUs } from "@/components/layout/shared/WorkWithUs";
import { VerticalLine } from "@/components/ui/VerticalLine";
import styles from "@/styles/sections/advertisersPage/page.module.scss";

export default function AdvertisersPage() {
  return (
    <>
      <>
        <Main
          title={`Big products deserve\nreliable traffic`}
          actionTextHighlight="You know your offer."
          actionText="We know how to scale it."
          readyText="Ready to play big?"
        />

        <div
          className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </>

      <>
        <WorkWithUs />
      </>

      <>
        <WhatWeOffer />
      </>
    </>
  );
}
