import {
  FetchingTestimonialTypes,
  TestimonialTypes,
} from "@/types/TestimonialTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;
export const fetchTestimonials = async (
  locale: string = "en"
): Promise<TestimonialTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/testimonials?populate=organization_icon&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const isAbsoluteUrl = (url: string) => /^https?:\/\//.test(url);

  const testimonials = response.data.data.map((item: FetchingTestimonialTypes) => {
    const iconUrl = item.organization_icon?.url;
  
    const logoUrl = iconUrl
      ? isAbsoluteUrl(iconUrl)
        ? iconUrl
        : `${BASE_URL}${iconUrl}`
      : null;
  
    return {
      id: item.id,
      text: item.text,
      organization_name: item.organization_name,
      logoUrl,
    };
  });

  return testimonials;
};
