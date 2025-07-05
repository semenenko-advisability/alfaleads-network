import {
  FetchingTestimonialTypes,
  TestimonialTypes,
} from "@/types/TestimonialsTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;
export const fetchTestimonials = async (): Promise<TestimonialTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/testimonials?populate=organization_icon`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const testimonials = response.data.data.map(
    (items: FetchingTestimonialTypes) => {
      const logoUrl = items.organization_icon.url
        ? `${BASE_URL}${items.organization_icon.url}`
        : null;

      return {
        id: items.id,
        text: items.text,
        organization_name: items.organization_name,
        logoUrl,
      };
    }
  );

  return testimonials;
};
