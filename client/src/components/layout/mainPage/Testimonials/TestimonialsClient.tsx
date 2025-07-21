"use client";
import styles from "@/styles/sections/mainPage/testimonials.module.scss";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import ChevronRight from "@/assets/icons/chevron-right.svg";
import { useQuery } from "@tanstack/react-query";
import { fetchTestimonials } from "@/lib/fetchTestimonials";
import { useLocale } from "next-intl";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import React, { useRef, useState } from "react";
import { CircleProgressBar } from "@/components/ui/CircleProgressBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { TestimonialTypes } from "@/types/TestimonialTypes";

interface TestimonialsClientProps {
  initialTestimonials: TestimonialTypes[];
}

export const TestimonialsClient = ({
  initialTestimonials,
}: TestimonialsClientProps) => {
  const locale = useLocale();
  const isMobile = useMediaQuery("(max-width: 992px)");
  const {
    data: testimonials,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["testimonials", locale],
    queryFn: () => fetchTestimonials(locale),
    initialData: initialTestimonials,
    staleTime: 15 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
  });

  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = testimonials?.length || 1;
  const step = 100 / total;
  const leftProgress = 100 - activeIndex * step;
  const rightProgress = (activeIndex + 1) * step;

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
      <h2 className={styles.testimonialsTitle}>
        This is what partners
        <span className={styles.newLine}>say about us</span>
      </h2>

      <div className={styles.testimonialsContainer}>
        <div className={styles.mobileDisabled}>
          <CircleProgressBar progress={leftProgress}>
            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current && activeIndex > 0) {
                  swiperRef.current.slidePrev();
                }
              }}
              disabled={activeIndex === 0}
            >
              <ChevronLeft className={styles.iconLeft} />
            </button>
          </CircleProgressBar>
        </div>

        <Swiper
          slidesPerView={1}
          spaceBetween={67}
          style={{ width: isMobile ? "100%" : "710px", margin: "0" }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        >
          {testimonials?.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard
                key={testimonial.id}
                id={testimonial.id}
                text={testimonial.text}
                organization_name={testimonial.organization_name}
                logoUrl={testimonial.logoUrl}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.mobileDisabled}>
          <CircleProgressBar progress={rightProgress}>
            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current && activeIndex < total - 1) {
                  swiperRef.current.slideNext();
                }
              }}
              disabled={activeIndex === total - 1}
            >
              <ChevronRight className={styles.iconRight} />
            </button>
          </CircleProgressBar>
        </div>

        <div className={styles.mobileProgressButtonsContainer}>
          <CircleProgressBar progress={leftProgress}>
            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current && activeIndex > 0) {
                  swiperRef.current.slidePrev();
                }
              }}
              disabled={activeIndex === 0}
            >
              <ChevronLeft className={styles.iconLeft} />
            </button>
          </CircleProgressBar>

          <CircleProgressBar progress={rightProgress}>
            <button
              className={styles.testimonialButton}
              onClick={() => {
                if (swiperRef.current && activeIndex < total - 1) {
                  swiperRef.current.slideNext();
                }
              }}
              disabled={activeIndex === total - 1}
            >
              <ChevronRight className={styles.iconRight} />
            </button>
          </CircleProgressBar>
        </div>
      </div>
    </section>
  );
};
