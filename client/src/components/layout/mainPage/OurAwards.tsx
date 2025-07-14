"use client";
import { AwardCard } from "@/components/ui/AwardCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useEffect, useRef } from "react";
import { Swiper as SwiperClass } from "swiper";
import { useQuery } from "@tanstack/react-query";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { AwardsTypes } from "@/types/AwardTypes";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";
import { fetchAwards } from "@/lib/fetchAwards";
import "swiper/css";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const OurAwards = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(6);
  const sectionRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);

  const {
    data: awards,
    isLoading,
    error,
  } = useQuery<AwardsTypes[]>({
    queryKey: ["awards"],
    queryFn: fetchAwards,
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  useEffect(() => {
    const updateSlidesPerView = () => {
      const windowWidth = window.innerWidth;
      const newSlidesPerView = Math.floor(windowWidth / 234 - 1);
      setSlidesPerView(newSlidesPerView);
    };

    updateSlidesPerView();

    window.addEventListener("resize", updateSlidesPerView);
    return () => removeEventListener("resize", updateSlidesPerView);
  }, []);

  const total = awards?.length || 0;
  const numericSlidesPerView =
    typeof slidesPerView === "number" ? slidesPerView : 6;

  let progress =
    total > numericSlidesPerView
      ? ((activeIndex + numericSlidesPerView + 1) / total) * 100
      : 100;

  progress = Math.min(Math.max(progress, 0), 100);

  if (progress > 100) progress = 100;

  if (isLoading) {
    return <div className={styles.ourAwards}>Awards Loading...</div>;
  }

  if (error) {
    return <div className={styles.ourAwards}>Awards fetching error</div>;
  }

  if (!awards || awards.length === 0) {
    return <div className={styles.ourAwards}>You dont have awards to show</div>;
  }

  return (
    <section className={styles.ourAwards}>
      {isMobile && (
        <>
          <div className={styles.mobile_awardsHeader}>
            <div className={styles.videoContainer}>
              <video
                autoPlay
                muted
                loop
                playsInline
                className={styles.video}
                preload="none"
              >
                <source src={awards[0].mediaUrl!} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div style={{ marginTop: "26px" }}>
            <HorizontalLine />
          </div>
        </>
      )}

      <div className={styles.sliderContainer} ref={sectionRef}>
        <Swiper
          slidesPerView={"auto"}
          spaceBetween={isMobile ? 35 : 67}
          loop={false}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            setSlidesPerView(swiper.params.slidesPerView as number);
          }}
          onResize={(swiper) => {
            setSlidesPerView(swiper.params.slidesPerView as number);
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {awards.map((award, index) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <AwardCard
                key={award.title}
                from={award.from}
                title={award.title}
                year={award.year}
                media={award.mediaUrl!}
              />
            </SwiperSlide>
          ))}

          <SwiperSlide style={{ width: "20px" }} />
        </Swiper>
      </div>

      <div className={styles.horizontalLine}>
        <HorizontalLine />
      </div>

      {/* TODO */}
      <div className={styles.progressBarContainer}>
        <ProgressBar progress={progress} />
      </div>
    </section>
  );
};
