import { fetchTestimonials } from "@/lib/fetchTestimonials";
import { TestimonialsClient } from "./TestimonialsClient";
import { Suspense } from "react";
import styles from "@/styles/sections/mainPage/testimonials.module.scss";
import { getLocale } from "next-intl/server";

export const Testimonials = async () => {
  try {
    const locale = await getLocale();
    const testimonials = await fetchTestimonials(locale);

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
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    //  null to prevent the entire page from crashing
    return null;
  }
};
