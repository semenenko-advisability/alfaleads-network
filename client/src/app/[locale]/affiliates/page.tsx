import styles from "@/styles/sections/affiliatesPage/page.module.scss";
import { Main } from "@/components/layout/shared/Main";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { WorkWithUs } from "@/components/layout/shared/WorkWithUs";
import { WhatWeOffer } from "@/components/layout/affiliatesPage/WhatWeOffer";
import { Registration } from "@/components/layout/affiliatesPage/Registration";
import { FAQ } from "@/components/layout/affiliatesPage/FAQ";
export default function AffiliatesPage() {
  return (
    <>
      <>
        <Main
          title={`Alfaleads Network —\nYour Key to the TOP`}
          actionTextHighlight="72 834 affiliates"
          actionText="are
            already on board."
          readyText="Ready to start?"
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

      <>
        <Registration />
      </>

      <>
        <FAQ />
      </>
    </>
  );
}
