"use client";
import { CEOCard } from "@/components/ui/CEOCard";
import styles from "@/styles/sections/mainPage/wordFromCEO.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { useState } from "react";

export const WordFromCEO = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.wordFromCEO}>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        allowTouchMove={true}
        touchRatio={2}
        threshold={10}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
      >
        <SwiperSlide>
          <CEOCard
            imagePath="/images/RomanManuylov.png"
            text={
              <>
                <p>
                  <span className={styles.translatedText}>We</span>’re here to
                  be the driving force behind iGaming
                  <br />
                  growth. We don’t just profit from the market — we shape it,
                  <br />
                  set the trends, and take our partners to the top in
                  <br />
                  performance, visibility, and scale
                </p>
              </>
            }
            who="Roman Manuylov"
          />
        </SwiperSlide>
        <SwiperSlide>
          <CEOCard
            imagePath="/images/JuliaGerlein.png"
            text={
              <>
                <p>
                  <span className={styles.translatedText}>With</span> 9 years of
                  experience, deep market insight,
                  <br />a strategic mindset, and premium service, Alfaleads
                  <br />
                  Network delivers real value. That’s why our partners grow
                  <br />
                  with us and stay for the long term.{" "}
                  <span className={styles.newLineText}>
                    Let’s build smarter, stronger businesses — and shape the
                    <br />
                    future of the industry, together.
                  </span>
                </p>
              </>
            }
            who="Julia Gerlein"
          />
        </SwiperSlide>
      </Swiper>

      <ProgressDots length={2} active={activeIndex} />
    </section>
  );
};
