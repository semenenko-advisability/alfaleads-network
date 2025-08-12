import {
  FetchingTestimonialTypes,
  TestimonialTypes,
} from "@/types/TestimonialTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;
const isServer = typeof window === "undefined";

export const fetchTestimonials = async (
  locale: string = "en"
): Promise<TestimonialTypes[]> => {
  if (!isServer) {
    // On the client, call the secure proxy API route (no token needed on client)
    try {
      const { data } = await axios.get<TestimonialTypes[]>(
        `/api/strapi/testimonials?locale=${locale}`
      );
      console.log("CSR fetched testimonials:", data);

      return data;
    } catch (error) {
      console.error("Error fetching testimonials from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/testimonials?populate=organization_icon&sort=id:asc&locale=${locale}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const testimonials = response.data.data.map(
      (item: FetchingTestimonialTypes) => {
        const iconUrl = item.organization_icon?.url;

        const logoUrl = getStrapiMediaUrl(iconUrl) ?? "";

        return {
          id: item.id,
          text: item.text,
          organization_name: item.organization_name,
          logoUrl,
        };
      }
    );

    return testimonials;
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return [];
  }
};
