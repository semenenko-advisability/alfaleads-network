"use client";
import styles from "@/styles/page.module.scss";

import { GoUpButton } from "@/components/ui/GoUpButton";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";
import { About } from "@/components/layout/mainPage/About";
import { WhatWeOffer } from "@/components/layout/mainPage/WhatWeOffer";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { VerticalLine } from "@/components/ui/VerticalLine";
import { WordFromCEO } from "@/components/layout/mainPage/WordFromCEO";
import { SEO } from "@/components/layout/mainPage/SEO";
import { OurAwards } from "@/components/layout/mainPage/OurAwards";
import { Testimonials } from "@/components/layout/mainPage/Testimonials";
import { Partners } from "@/components/layout/mainPage/Partners";
import { MeetConnectBuild } from "@/components/layout/mainPage/MeetConnectBuild";
import { FutureEvents } from "@/components/layout/mainPage/FutureEvents";
import { MediaPartners } from "@/components/layout/mainPage/MediaPartners";
import { WhatsNew } from "@/components/layout/mainPage/WhatsNew";
import { Main } from "@/components/layout/mainPage/Main";

export default function Home() {
  return (
    <>
      <>
        <Main />
      </>

      <LayoutWrapper>
        <About />
        <div
          className={`${styles.verticalLinesContainer} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <HorizontalLine />

      <LayoutWrapper>
        <WhatWeOffer />
      </LayoutWrapper>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <LayoutWrapper>
        <div
          className={`${styles.verticalLinesContainerCEOHeader} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>

        <WordFromCEO />

        <div
          className={`${styles.verticalLinesContainerCEOFooter} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <LayoutWrapper>
        <SEO />
        <div
          className={`${styles.verticalLinesContainerSEO} ${styles.mobileDisabled}`}
        >
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
          <VerticalLine height={122} />
        </div>
      </LayoutWrapper>

      <div className={styles.mobileDisabled}>
        <HorizontalLine />
      </div>

      <>
        <OurAwards />
      </>

      <LayoutWrapper>
        <Testimonials />
      </LayoutWrapper>

      <>
        <Partners />
      </>

      <>
        <MeetConnectBuild />
      </>

      <>
        <FutureEvents />
      </>

      <>
        <MediaPartners />
      </>

      <>
        <WhatsNew />
      </>

      <GoUpButton />
    </>
  );
}
