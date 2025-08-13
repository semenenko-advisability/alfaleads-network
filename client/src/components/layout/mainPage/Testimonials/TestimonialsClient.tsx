"use client";
import styles from "@/styles/sections/mainPage/testimonials.module.scss";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import ChevronRight from "@/assets/icons/chevron-right.svg";
import { useQuery } from "@tanstack/react-query";
import { fetchTestimonials } from "@/lib/fetchTestimonials";
import { useLocale, useTranslations } from "next-intl";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import React, { useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { TestimonialTypes } from "@/types/TestimonialTypes";

interface TestimonialsClientProps {
  initialTestimonials: TestimonialTypes[];
}

export const TestimonialsClient = ({
  initialTestimonials,
}: TestimonialsClientProps) => {
  const t = useTranslations("");
  const locale = useLocale();
  const isMobile = useMediaQuery("(max-width: 992px)");
  const isMobile768 = useMediaQuery("(max-width: 768px)");

  const {
    data: testimonials,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["testimonials", locale],
    queryFn: () => fetchTestimonials(locale),
    placeholderData: initialTestimonials,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const swiperRef = useRef<SwiperClass | null>(null);

  if (isLoading) {
    return (
      <div className={styles.testimonialsLoading}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className={styles.testimonialsLoading_item} />
        ))}
      </div>
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <section className={styles.testimonials}>
      <h2 className={styles.testimonialsTitle}>{t("testimonials_title")}</h2>

      <div className={styles.testimonialsContainer}>
        <div className={styles.mobileDisabled}>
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
        </div>

        <Swiper
          key={isMobile768 ? "mobile" : "desktop"}
          slidesPerView={1}
          spaceBetween={67}
          style={{ width: isMobile ? "100%" : "710px", margin: "0" }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop={true}
        >
          {testimonials?.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard
                id={testimonial.id}
                text={testimonial.text}
                organization_name={testimonial.organization_name}
                logoUrl={testimonial.logoUrl}
                isMobile={isMobile768}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.mobileDisabled}>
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

        <div className={styles.mobileProgressButtonsContainer}>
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
    </section>
  );
};
