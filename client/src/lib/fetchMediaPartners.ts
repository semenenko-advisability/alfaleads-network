import {
  FetchingMediaPartnerTypes,
  MediaPartnerTypes,
} from "@/types/MediaPartnerTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;
const isServer = typeof window === "undefined";

export const fetchMediaPartners = async (): Promise<MediaPartnerTypes[]> => {
  if (!isServer) {
    // On the client, call the secure proxy API route (no token needed on client)
    try {
      const { data } = await axios.get<MediaPartnerTypes[]>(
        `/api/strapi/media-partners`
      );
      return data;
    } catch (error) {
      console.error("Error fetching media partners from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/media-partners?populate=media_partner_logo_icon`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const mediaPartners = response.data.data.map(
      (items: FetchingMediaPartnerTypes) => {
        const logoUrl =
          getStrapiMediaUrl(items.media_partner_logo_icon?.url) ?? "";

        if (!logoUrl) {
          console.warn(`Media partner ${items.name} has no logo URL`);
        }

        return {
          id: items.id,
          name: items.name,
          iconUrl: logoUrl,
        };
      }
    );

    return mediaPartners;
  } catch (error) {
    console.error("Error fetching media partners:", error);
    return [];
  }
};
