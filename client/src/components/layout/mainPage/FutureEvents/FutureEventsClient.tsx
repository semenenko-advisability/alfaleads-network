"use client";
import { FutureEventCard } from "@/components/ui/FutureEventCard";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { fetchFutureEvents } from "@/lib/fetchFutureEvents";
import styles from "@/styles/sections/mainPage/futureEvents.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTranslations, useLocale } from "next-intl";
import { FutureEventTypes } from "@/types/FutureEventTypes";
import { Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper/types";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface FutureEventsClientProps {
  initialFutureEvents: FutureEventTypes[];
}

export const FutureEventsClient = ({
  initialFutureEvents,
}: FutureEventsClientProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const isMobile = useMediaQuery("(max-width: 992px)");
  const isMobile768 = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1200px) and (min-width: 993px)");
  const isLargeDesktop = useMediaQuery("(min-width: 1440px)");

  const {
    data: futureEvents,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["futureEvents", locale],
    queryFn: () => fetchFutureEvents(locale),
    placeholderData: initialFutureEvents,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  if (isLoading) {
    return (
      <div className={styles.futureEventsLoading}>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className={styles.futureEventsLoading_item} />
        ))}
      </div>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!futureEvents || futureEvents.length === 0) {
    return <div>You dont have future events to show</div>;
  }

  const handleSlideChange = (swiper: SwiperType) => {
    const realIndex = swiper.realIndex;
    setActiveIndex(realIndex);
  };

  const handleDotClick = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  const duplicatedEvents = [...futureEvents, ...futureEvents, ...futureEvents];

  return (
    <section className={styles.futureEvents}>
      <h2 className="visually-hidden">{t("future_events_title")}</h2>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={
          isMobile768
            ? 1
            : isMobile
            ? 2.2
            : isTablet
            ? 3
            : isLargeDesktop
            ? 3
            : 3
        }
        spaceBetween={
          isMobile768
            ? 20
            : isMobile
            ? 30
            : isTablet
            ? 30
            : isLargeDesktop
            ? 30
            : 30
        }
        allowTouchMove={true}
        onSlideChange={handleSlideChange}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1.2,
            spaceBetween: 30,
            centeredSlides: true,
          },
          993: {
            slidesPerView: 2,
            spaceBetween: 30,
            centeredSlides: false,
          },
          1201: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1440: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1600: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
      >
        {duplicatedEvents.map((event, index) => (
          <SwiperSlide
            key={`${event.id}-${index}`}
            className={styles.swiperSlide}
          >
            <FutureEventCard
              key={event.id}
              id={event.id}
              name={event.name}
              event_start={event.event_start}
              event_end={event.event_end}
              bg_image={event.bg_image}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {futureEvents.length && (
        <ProgressDots
          length={futureEvents.length}
          active={activeIndex % futureEvents.length}
          onDotClick={handleDotClick}
        />
      )}
    </section>
  );
};
