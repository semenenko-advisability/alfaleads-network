import { fetchTestimonials } from "@/lib/fetchTestimonials";
import { TestimonialsClient } from "./TestimonialsClient";
import { Suspense } from "react";
import styles from "@/styles/sections/mainPage/testimonials.module.scss";
import { getLocale } from "next-intl/server";

export const Testimonials = async () => {
  const locale = await getLocale();
  console.log("Testimonials server - locale:", locale);
  const testimonials = await fetchTestimonials(locale);
  console.log("Testimonials server - count:", testimonials?.length);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <Suspense
      fallback={
        <div className={styles.testimonialsLoading}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className={styles.testimonialsLoading_item} />
          ))}
        </div>
      }
    >
      <TestimonialsClient initialTestimonials={testimonials} />
    </Suspense>
  );
};
