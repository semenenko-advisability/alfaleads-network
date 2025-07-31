import {
  FetchingMediaPartnerTypes,
  MediaPartnerTypes,
} from "@/types/MediaPartnerTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchMediaPartners = async (): Promise<MediaPartnerTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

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
        getStrapiMediaUrl(items.media_partner_logo_icon.url) ?? "";

      return {
        id: items.id,
        name: items.name,
        iconUrl: logoUrl,
      };
    }
  );

  return mediaPartners;
};
