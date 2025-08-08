"use client";
import { AwardCard } from "@/components/ui/AwardCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useEffect, useRef, useCallback } from "react";
import { Swiper as SwiperClass } from "swiper";
import { useQuery } from "@tanstack/react-query";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { AwardsTypes } from "@/types/AwardTypes";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";
import { fetchAwards } from "@/lib/fetchAwards";
import "swiper/css";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useLocale } from "next-intl";

interface OurAwardsClientProps {
  initialAwards: AwardsTypes[];
}

export const OurAwardsClient = ({ initialAwards }: OurAwardsClientProps) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(6);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);
  const locale = useLocale();

  const {
    data: awards,
    isLoading,
    error,
  } = useQuery<AwardsTypes[]>({
    queryKey: ["awards", locale],
    queryFn: fetchAwards,
    initialData: initialAwards,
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

  const computeProgress = useCallback(
    (swiperProgress: number) => {
      if (!awards) return 0;

      const total = awards.length;
      const visibleCount =
        typeof slidesPerView === "number" ? slidesPerView : 1;
      const baseProgress = Math.min(visibleCount + 1, total) / total;

      const overallProgress =
        baseProgress + (1 - baseProgress) * swiperProgress;

      return Math.min(Math.max(overallProgress * 100, 0), 100);
    },
    [awards, slidesPerView]
  );

  if (isLoading) {
    return (
      <div className={styles.ourAwardsLoading}>
        <div className={styles.ourAwardsLoading_item} />
      </div>
    );
  }

  if (error) {
    return <div className={styles.ourAwards}>Awards fetching error</div>;
  }

  if (!awards || awards.length === 0) {
    return <div className={styles.ourAwards}>You dont have awards to show</div>;
  }

  const videoUrl = awards[0].mediaUrl ?? "";

  console.log("Awards data:", awards);
  console.log("First award mediaUrl:", awards[0]?.mediaUrl);
  console.log("Is mobile:", isMobile);
  console.log("Should show video:", !isMobile && awards[0]?.mediaUrl);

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
                preload="auto"
              >
                {videoUrl.endsWith(".webm") ? (
                  <>
                    <source src={videoUrl} type="video/webm" />
                    <source
                      src={videoUrl.replace(/\.webm$/, ".mp4")}
                      type="video/mp4"
                    />
                  </>
                ) : (
                  <source
                    src={videoUrl}
                    type={`video/${videoUrl.split(".").pop()}`}
                  />
                )}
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
          onProgress={(_, p) => {
            setProgress(computeProgress(p));
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            setSlidesPerView(swiper.params.slidesPerView as number);
            setProgress(computeProgress(swiper.progress));
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if ((swiper as SwiperClass & { isLocked: boolean }).isLocked) {
              setProgress(100);
            } else {
              setProgress(computeProgress(swiper.progress));
            }
          }}
        >
          {awards.map((award, index) => {
            const slides = [];
            slides.push(
              <SwiperSlide key={`award-${index}`} style={{ width: "auto" }}>
                <AwardCard
                  key={award.title}
                  from={award.from}
                  title={award.title}
                  year={award.year}
                  media={undefined}
                />
              </SwiperSlide>
            );

            if (
              index === 0 &&
              !isMobile &&
              awards[0]?.mediaUrl &&
              typeof awards[0].mediaUrl === "string" &&
              awards[0].mediaUrl.trim() !== ""
            ) {
              console.log(
                "Adding video slide for index:",
                index,
                "mediaUrl:",
                awards[0].mediaUrl
              );
              slides.push(
                <SwiperSlide key={`video-${index}`} style={{ width: "auto" }}>
                  <div className={styles.desktopVideoContainer}>
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className={styles.desktopVideo}
                      preload="auto"
                    >
                      {awards[0].mediaUrl?.endsWith(".webm") ? (
                        <>
                          <source src={awards[0].mediaUrl} type="video/webm" />
                          <source
                            src={awards[0].mediaUrl.replace(/\.webm$/, ".mp4")}
                            type="video/mp4"
                          />
                        </>
                      ) : (
                        <source
                          src={awards[0].mediaUrl}
                          type={`video/${awards[0].mediaUrl.split(".").pop()}`}
                        />
                      )}
                    </video>
                  </div>
                </SwiperSlide>
              );
            }

            return slides;
          })}

          <SwiperSlide style={{ width: "20px" }} />
        </Swiper>
      </div>

      <div className={styles.horizontalLine}>
        <HorizontalLine />
      </div>

      <div className={styles.progressBarContainer}>
        <ProgressBar progress={progress} />
      </div>
    </section>
  );
};
