"use client";
import styles from "@/styles/sections/mainPage/testimonials.module.scss";
import ChevronLeft from "@/assets/icons/chevron-left.svg";
import ChevronRight from "@/assets/icons/chevron-right.svg";
import { useQuery } from "@tanstack/react-query";
import { fetchTestimonials } from "@/lib/fetchTestimonials";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import React, { useRef, useState } from "react";
import { CircleProgressBar } from "@/components/ui/CircleProgressBar";

export const Testimonials = () => {
  const {
    data: testimonials,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
    staleTime: 15 * 60 * 1000, // 15 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });

  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = testimonials?.length || 1;
  const step = 100 / total;
  const leftProgress = 100 - activeIndex * step;
  const rightProgress = (activeIndex + 1) * step;

  if (isLoading) {
    return <div>Loading...</div>;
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

        <Swiper
          slidesPerView={1}
          spaceBetween={67}
          style={{ width: "710px", margin: "0" }}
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
    </section>
  );
};
