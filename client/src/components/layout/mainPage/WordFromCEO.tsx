"use client";
import {
  CEOCard,
  CEOCardImage,
  CEOCardName,
  CEOCardText,
} from "@/components/ui/CEOCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { ProgressDots } from "@/components/ui/ProgressDots";
import React, { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Controller, Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper/types";
import styles from "@/styles/sections/mainPage/wordFromCEO.module.scss";

export const WordFromCEO = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const t = useTranslations();

  const [swiperTop, setSwiperTop] = useState<SwiperType | null>(null);
  const [swiperBottom, setSwiperBottom] = useState<SwiperType | null>(null);

  const handleSlideChange = (swiper: SwiperType) => {
    const realIndex = swiper.realIndex;
    setActiveIndex(realIndex);
  };

  const handleDotClick = (index: number) => {
    if (isMobile) {
      if (swiperTop) {
        swiperTop.slideToLoop(index);
      }
      if (swiperBottom) {
        swiperBottom.slideToLoop(index);
      }
    } else {
      if (swiperRef.current) {
        swiperRef.current.slideToLoop(index);
      }
    }
  };

  return (
    <section className={styles.wordFromCEO}>
      {isMobile ? (
        <div className={styles.mobile_swiperContainer}>
          <Swiper
            modules={[Controller, Autoplay]}
            slidesPerView={1}
            onSwiper={setSwiperTop}
            controller={{ control: swiperBottom }}
            onSlideChange={handleSlideChange}
            autoplay={{
              delay: 7000,
              disableOnInteraction: true,
              pauseOnMouseEnter: true,
            }}
            loop={true}
          >
            <SwiperSlide key="ceo_2_image">
              <CEOCardImage imagePath="/images/JuliaGerlein.png" />
              <CEOCardName
                text={t("ceo_2_name")}
                position="CEO Alfaleads Network"
              />
            </SwiperSlide>

            <SwiperSlide key="ceo_1_image">
              <CEOCardImage imagePath="/images/RomanManuylov.png" />
              <CEOCardName
                text={t("ceo_1_name")}
                position="CEO Alfaleads Group"
              />
            </SwiperSlide>
          </Swiper>

          <div className={styles.progressDotsMobile}>
            <ProgressDots
              length={2}
              active={activeIndex}
              onDotClick={handleDotClick}
            />
          </div>

          <Swiper
            modules={[Controller, Autoplay]}
            slidesPerView={1}
            onSwiper={setSwiperBottom}
            controller={{ control: swiperTop }}
            onSlideChange={handleSlideChange}
            autoplay={{
              delay: 7000,
              disableOnInteraction: true,
              pauseOnMouseEnter: true,
            }}
            loop={true}
          >
            <SwiperSlide key="ceo_2_text">
              <CEOCardText
                text={
                  <>
                    <p>
                      <span className={styles.translatedText}>
                        {t("ceo_2_text_1")}
                      </span>
                      {t("ceo_2_text_2")}
                      <span className={styles.newLineText}>
                        {t("ceo_2_text_3")}
                      </span>
                    </p>
                  </>
                }
              />
            </SwiperSlide>

            <SwiperSlide key="ceo_1_text">
              <CEOCardText
                text={
                  <>
                    <p>
                      <span className={styles.translatedText}>
                        {t("ceo_1_text_1")}
                      </span>
                      {t("ceo_1_text_2")}
                    </p>
                  </>
                }
              />
            </SwiperSlide>
          </Swiper>
        </div>
      ) : (
        <>
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={30}
            allowTouchMove={true}
            touchRatio={2}
            threshold={10}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(s) => setActiveIndex(s.realIndex)}
            autoplay={{
              delay: 5000,
              disableOnInteraction: true,
              pauseOnMouseEnter: true,
            }}
            loop={true}
          >
            <SwiperSlide key="ceo_2_card">
              <CEOCard
                imagePath="/images/JuliaGerlein.png"
                text={
                  <>
                    <p>
                      <span className={styles.translatedText}>
                        {t("ceo_2_text_1")}
                      </span>
                      {t("ceo_2_text_2")}
                      <span className={styles.newLineText}>
                        {t("ceo_2_text_3")}
                      </span>
                    </p>
                  </>
                }
                who={t("ceo_2_name")}
                position="CEO Alfaleads Network"
              />
            </SwiperSlide>
            <SwiperSlide key="ceo_1_card">
              <CEOCard
                imagePath="/images/RomanManuylov.png"
                text={
                  <>
                    <p>
                      <span className={styles.translatedText}>
                        {t("ceo_1_text_1")}
                      </span>
                      {t("ceo_1_text_2")}
                    </p>
                  </>
                }
                who={t("ceo_1_name")}
                position="CEO Alfaleads Group"
              />
            </SwiperSlide>
          </Swiper>

          <div className={styles.progressDotsContainer}>
            <ProgressDots
              length={2}
              active={activeIndex}
              onDotClick={handleDotClick}
            />
          </div>
        </>
      )}
    </section>
  );
};
