"use client";
import styles from "@/styles/sections/mainPage/meetConnectBuild.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { useState } from "react";
import { MEET_CONNECT_BUILD_IMAGES } from "@/constants/meetConnectBuild";
import { Autoplay } from "swiper/modules";

export const MeetConnectBuild = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const duplicatedImages = [
    ...MEET_CONNECT_BUILD_IMAGES,
    ...MEET_CONNECT_BUILD_IMAGES,
  ];

  return (
    <section className={styles.meetConnectBuild}>
      <Swiper
        slidesPerView={"auto"}
        spaceBetween={20}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        allowTouchMove={true}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
      >
        {duplicatedImages.map((image, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <Image
              src={image.src}
              alt={image.alt}
              style={{ objectFit: "cover", borderRadius: "5px" }}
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
      />
    </section>
  );
};
