import {
  FetchingFutureEventTypes,
  FutureEventTypes,
} from "@/types/FutureEventTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;
const isServer = typeof window === "undefined";

export const fetchFutureEvents = async (
  locale: string = "en"
): Promise<FutureEventTypes[]> => {
  if (!isServer) {
    // On the client, call the secure proxy API route (no token needed on client)
    try {
      const { data } = await axios.get<FutureEventTypes[]>(
        `/api/strapi/future-events?locale=${locale}`
      );
      return data;
    } catch (error) {
      console.error("Error fetching future events from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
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
        const bgPhotoUrl = getStrapiMediaUrl(item.bg_photo?.url) ?? "";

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
  } catch (error) {
    console.error("Error fetching future events:", error);
    return [];
  }
};
