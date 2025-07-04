import { AwardsTypes, FetchingAwardItemTypes } from "@/types/AwardsTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = "http://localhost:1337";

export const fetchAwards = async (): Promise<AwardsTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    "http://localhost:1337/api/awards?populate=media",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const awards = response.data.data.map((item: FetchingAwardItemTypes) => {
    const mediaUrl = item.media?.url ? `${BASE_URL}${item.media.url}` : null;

    return {
      id: item.id,
      from: item.from,
      title: item.title,
      year: item.year,
      mediaUrl,
    };
  });

  return awards;
};
