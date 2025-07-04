import { AwardCard } from "@/components/ui/AwardCard";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useState, useEffect, useRef } from "react";
import { Swiper as SwiperClass } from "swiper";
import { useQuery } from "@tanstack/react-query";
import { fetchAwards } from "@/lib/fetchAwards";
import { AwardsTypes } from "@/types/AwardsTypes";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";
import "swiper/css";

const SLIDES_PER_VIEW = 5;

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className={styles.progressBar}>
    <div
      className={styles.progressBarFill}
      style={{
        width: `${progress}%`,
      }}
    />
  </div>
);

export const OurAwards = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(SLIDES_PER_VIEW);
  const [autoplay, setAutoplay] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);

  const {
    data: awards,
    isLoading,
    error,
  } = useQuery<AwardsTypes[]>({
    queryKey: ["awards"],
    queryFn: fetchAwards,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;
        setAutoplay(isVisible);

        if (swiperRef.current) {
          if (isVisible) {
            swiperRef.current.autoplay.start();
          } else {
            swiperRef.current.autoplay.stop();
            swiperRef.current.slideTo(0, 0);
            setActiveIndex(0);
          }
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const total = awards?.length || 0;
  const numericSlidesPerView =
    typeof slidesPerView === "number" ? slidesPerView : SLIDES_PER_VIEW;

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
    <section className={styles.ourAwards} ref={sectionRef}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={"auto"}
        spaceBetween={67}
        loop={false}
        autoplay={
          autoplay ? { delay: 2500, disableOnInteraction: false } : false
        }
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

      <div className={styles.horizontalLine}>
        <HorizontalLine />
      </div>

      <ProgressBar progress={progress} />
    </section>
  );
};
