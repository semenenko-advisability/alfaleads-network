"use client";
import styles from "@/styles/sections/mainPage/meetConnectBuild.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { useRef, useState } from "react";
import { Swiper as SwiperType } from "swiper/types";
import { MEET_CONNECT_BUILD_IMAGES } from "@/constants/meetConnectBuild";
import { Autoplay } from "swiper/modules";

export const MeetConnectBuild = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const duplicatedImages = [
    ...MEET_CONNECT_BUILD_IMAGES,
    ...MEET_CONNECT_BUILD_IMAGES,
  ];

  const handleDotClick = (index: number) => {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <section className={styles.meetConnectBuild}>
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={"auto"}
        spaceBetween={30}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        allowTouchMove={true}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
      >
        {duplicatedImages.map((image, index) => (
          <SwiperSlide
            key={`${image.src}-${index}`}
            className={styles.swiperSlide}
          >
            <Image
              src={image.src}
              alt={image.alt}
              className={styles.image}
              fill
              sizes="(max-width: 768px) 328px, 328px"
              unoptimized
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <ProgressDots
        length={MEET_CONNECT_BUILD_IMAGES.length}
        active={activeIndex % MEET_CONNECT_BUILD_IMAGES.length}
        onDotClick={handleDotClick}
      />
    </section>
  );
};
