"use client";
import { AwardCard } from "@/components/ui/AwardCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState, useRef, useCallback, useEffect } from "react";
import ChevronRight from "@/assets/icons/chevron-right.svg";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import { Swiper as SwiperClass } from "swiper";
import { useQuery } from "@tanstack/react-query";
import { HorizontalLine } from "@/components/ui/HorizontalLine";
import { AwardsTypes } from "@/types/AwardTypes";
import styles from "@/styles/sections/mainPage/ourAwards.module.scss";
import { fetchAwards } from "@/lib/fetchAwards";
import "swiper/css";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import "swiper/css/navigation";
import { useTranslations } from "next-intl";
import { LayoutWrapper } from "@/components/ui/LayoutWrapper";

interface OurAwardsClientProps {
  initialAwards: AwardsTypes[];
}

export const OurAwardsClient = ({ initialAwards }: OurAwardsClientProps) => {
  const t = useTranslations();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperClass | null>(null);

  const {
    data: awards,
    isLoading,
    error,
  } = useQuery<AwardsTypes[]>({
    queryKey: ["awards"],
    queryFn: fetchAwards,
    initialData: initialAwards,
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  useEffect(() => {
    const updateSlidesPerView = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth <= 768) {
        setSlidesPerView(1);
      } else {
        const cardWidth = 234 + 67;
        const containerWidth = windowWidth - 200;
        const calculated = Math.floor(containerWidth / cardWidth);
        setSlidesPerView(Math.max(calculated, 1));
      }
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView);
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, []);

  const computeProgress = useCallback(
    (activeIndex: number = 0) => {
      if (!awards) return 0;

      const totalCards = awards.length;

      if (totalCards <= slidesPerView) {
        return 100;
      }

      const maxActiveIndex = totalCards - slidesPerView - 1;

      if (activeIndex >= maxActiveIndex) {
        return 100;
      }

      const viewedCards = activeIndex + slidesPerView;

      return (viewedCards / totalCards) * 100;
    },
    [awards, slidesPerView]
  );

  useEffect(() => {
    setProgress(computeProgress(0));
  }, [computeProgress]);

  useEffect(() => {
    setProgress(computeProgress(activeIndex));
  }, [computeProgress, activeIndex, slidesPerView]);

  if (isLoading) {
    return (
      <div className={styles.ourAwardsLoading}>
        <div className={styles.ourAwardsLoading_item} />
      </div>
    );
  }

  if (error) {
    console.error("Error loading awards:", error);
    return null;
  }

  if (!awards || awards.length === 0) {
    return null;
  }

  const firstAwardWithVideo = awards.find(
    (award) => award.mediaUrl && award.mediaUrl.trim() !== ""
  );
  const videoUrl = firstAwardWithVideo?.mediaUrl ?? "";

  return (
    <section className={styles.ourAwards}>
      <LayoutWrapper>
        <div className={styles.awardsTitleContainer}>
          <h2 className={styles.awardsTitle}>{t("awards_title")}</h2>

          <div className={`${styles.progressButtonsContainer}`}>
            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current) {
                  swiperRef.current.slidePrev();
                }
              }}
            >
              <ChevronLeft className={styles.iconLeft} />
            </button>

            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current) {
                  swiperRef.current.slideNext();
                }
              }}
            >
              <ChevronRight className={styles.iconRight} />
            </button>
          </div>
        </div>
      </LayoutWrapper>

      <div className={styles.horizontalLine}>
        <HorizontalLine />
      </div>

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
                preload="metadata"
              >
                {videoUrl.endsWith(".webm") ? (
                  <>
                    <source
                      src={videoUrl.replace(/\.webm$/, ".mp4")}
                      type="video/mp4"
                    />
                    <source src={videoUrl} type="video/webm" />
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
          autoplay={{
            delay: 5000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.activeIndex);
            if (
              swiper.params.slidesPerView &&
              typeof swiper.params.slidesPerView === "number"
            ) {
              setSlidesPerView(swiper.params.slidesPerView);
            }
            setProgress(computeProgress(swiper.activeIndex));
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if ((swiper as SwiperClass & { isLocked: boolean }).isLocked) {
              setProgress(100);
            } else {
              setProgress(computeProgress(swiper.activeIndex));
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
                />
              </SwiperSlide>
            );

            if (
              index === 0 &&
              !isMobile &&
              videoUrl &&
              typeof videoUrl === "string" &&
              videoUrl.trim() !== ""
            ) {
              slides.push(
                <SwiperSlide key={`video-${index}`} style={{ width: "auto" }}>
                  <div className={styles.desktopVideoContainer}>
                    <video
                      autoPlay
                      muted
                      loop
                      preload="auto"
                      playsInline
                      className={styles.desktopVideo}
                    >
                      {videoUrl.endsWith(".webm") ? (
                        <>
                          <source
                            src={videoUrl.replace(/\.webm$/, ".mp4")}
                            type="video/mp4"
                          />
                          <source src={videoUrl} type="video/webm" />
                        </>
                      ) : (
                        <source
                          src={videoUrl}
                          type={`video/${videoUrl.split(".").pop()}`}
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
