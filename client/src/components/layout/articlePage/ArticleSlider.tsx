"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "@/styles/sections/articlePage/articleSlider.module.scss";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { useEffect } from "react";

interface ArticleSliderProps {
  slug: string;
  locale: string;
}

export const ArticleSlider = ({ slug, locale }: ArticleSliderProps) => {
  const {
    data: article,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["article", slug, locale],
    queryFn: () => fetchArticleBySlug(slug, locale),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  useEffect(() => {
    console.log("ArticleSlider render:", {
      slug,
      locale,
      isLoading,
      hasArticle: !!article,
      error,
      articleData: article,
      sliderImagesCount: article?.sliderImages?.length || 0,
    });
  }, [slug, locale, isLoading, article, error]);

  if (error) {
    console.error("ArticleSlider error:", error);
    return null;
  }

  if (!article) {
    return null;
  }

  if (!article?.sliderImages || article.sliderImages.length === 0) {
    console.log("No slider images available:", {
      originalSliderImages: article.sliderImages,
      hasSliderImages: !!article.sliderImages,
      sliderImagesLength: article.sliderImages?.length || 0,
    });
    return (
      <div className={styles.articleSlider}>
        <div className={styles.loading}>No slider images available</div>
      </div>
    );
  }

  const duplicatedImages = [
    ...article.sliderImages,
    ...article.sliderImages,
    ...article.sliderImages,
  ];

  console.log("Rendering slider with images:", {
    count: duplicatedImages.length,
    images: duplicatedImages,
  });

  return (
    <div className={styles.articleSlider}>
      <Swiper
        slidesPerView={"auto"}
        spaceBetween={0}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 8000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
      >
        {duplicatedImages.map((image, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <Image
              src={image.url}
              alt="article image"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 400px, (max-width: 1024px) 400px, 400px"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
