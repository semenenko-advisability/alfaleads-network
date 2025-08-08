import { AwardsTypes, FetchingAwardItemTypes } from "@/types/AwardTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;

export const fetchAwards = async (): Promise<AwardsTypes[]> => {
  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/awards?populate=media&sort=year:desc`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const awards = response.data.data.map((item: FetchingAwardItemTypes) => {
      const mediaUrl = getStrapiMediaUrl(item.media?.url) ?? "";

      return {
        id: item.id,
        from: item.from,
        title: item.title,
        year: item.year,
        mediaUrl,
      };
    });

    return awards;
  } catch (error) {
    console.error("Error fetching awards:", error);
    return [];
  }
};
