import {
  FetchingFutureEventTypes,
  FutureEventTypes,
} from "@/types/FutureEventTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchFutureEvents = async (
  locale: string = "en"
): Promise<FutureEventTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const now = new Date().toISOString();

  const response = await axios.get(
    `${BASE_URL}/api/future-events?populate=bg_photo&sort=event_start:asc&filters[event_start][$gte]=${now}&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const futureEvents = response.data.data.map(
    (item: FetchingFutureEventTypes) => {
      const bgPhotoUrl = item.bg_photo?.url
        ? `${BASE_URL}${item.bg_photo.url}`
        : null;

      return {
        id: item.id,
        name: item.name,
        event_start: item.event_start,
        event_end: item.event_end,
        bg_image: bgPhotoUrl,
      };
    }
  );

  return futureEvents;
};
