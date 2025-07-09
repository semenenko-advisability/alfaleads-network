import styles from "@/styles/sections/mainPage/meetConnectBuild.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { ProgressDots } from "@/components/ui/ProgressDots";
import { useState } from "react";

const MEET_CONNECT_BUILD_IMAGES = [
  {
    src: "/images/meetConnectBuild1.png",
    alt: "MeetConnectBuild1",
  },
  {
    src: "/images/meetConnectBuild2.png",
    alt: "MeetConnectBuild2",
  },
  {
    src: "/images/meetConnectBuild3.png",
    alt: "MeetConnectBuild3",
  },
];

export const MeetConnectBuild = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={styles.meetConnectBuild}>
      <Swiper
        slidesPerView={"auto"}
        spaceBetween={20}
        loop={false}
        allowTouchMove={true}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
      >
        {MEET_CONNECT_BUILD_IMAGES.map((image, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <Image
              src={image.src}
              alt={image.alt}
              style={{ objectFit: "cover", borderRadius: "5px" }}
              fill
              sizes="(max-width: 768px) 328px, 328px"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <ProgressDots
        length={MEET_CONNECT_BUILD_IMAGES.length}
        active={activeIndex}
      />
    </section>
  );
};
