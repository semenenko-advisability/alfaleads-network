"use client";
import { FutureEventCard } from "@/components/ui/FutureEventCard";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { fetchFutureEvents } from "@/lib/fetchFutureEvents";
import styles from "@/styles/sections/mainPage/futureEvents.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTranslations, useLocale } from "next-intl";
import { FutureEventTypes } from "@/types/FutureEventTypes";
import { Autoplay } from "swiper/modules";
import { Swiper as SwiperType } from "swiper/types";

interface FutureEventsClientProps {
  initialFutureEvents: FutureEventTypes[];
}

export const FutureEventsClient = ({
  initialFutureEvents,
}: FutureEventsClientProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);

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

  const duplicatedEvents = [...futureEvents, ...futureEvents, ...futureEvents];

  return (
    <section className={styles.futureEvents}>
      <h2 className="visually-hidden">{t("future_events_title")}</h2>
      <Swiper
        slidesPerView={"auto"}
        spaceBetween={50}
        allowTouchMove={true}
        onSlideChange={handleSlideChange}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
      >
        {duplicatedEvents.map((event, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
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
        />
      )}
    </section>
  );
};
