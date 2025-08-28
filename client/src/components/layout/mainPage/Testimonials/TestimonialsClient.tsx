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
  const isTablet = useMediaQuery("(max-width: 1200px) and (min-width: 993px)");
  const isLargeDesktop = useMediaQuery("(min-width: 1440px)");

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

  if (!testimonials) {
    return <div>No testimonials found</div>;
  }

  const testimonialsDuplicated = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];
  console.log(testimonialsDuplicated);

  return (
    <section className={styles.testimonials}>
      <div className={styles.testimonialsHeader}>
        <h2 className={styles.testimonialsTitle}>{t("testimonials_title")}</h2>

        <div
          className={`${styles.progressButtonsContainer} ${styles.mobileDisabled}`}
        >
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

      <div className={styles.testimonialsContainer}>
        <Swiper
          key={`${isMobile768 ? "mobile" : ""}${isTablet ? "tablet" : ""}${
            isLargeDesktop ? "large" : "desktop"
          }`}
          slidesPerView={
            isMobile768
              ? 1
              : isMobile
              ? 1.2
              : isTablet
              ? 2
              : isLargeDesktop
              ? 4
              : 3
          }
          spaceBetween={
            isMobile768
              ? 20
              : isMobile
              ? 30
              : isTablet
              ? 40
              : isLargeDesktop
              ? 31
              : 31
          }
          centeredSlides={isMobile}
          style={{
            width: "100%",
            margin: "0",
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          loop={true}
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
              spaceBetween: 40,
              centeredSlides: false,
            },
            1201: {
              slidesPerView: 3,
              spaceBetween: 31,
            },
            1440: {
              slidesPerView: 3,
              spaceBetween: 31,
            },
            1600: {
              slidesPerView: 4,
              spaceBetween: 31,
            },
          }}
        >
          {testimonialsDuplicated?.map((testimonial, index) => (
            <SwiperSlide key={testimonial.id + index}>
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

        <div
          className={`${styles.progressButtonsContainer} ${styles.desktopDisabled}`}
        >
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
