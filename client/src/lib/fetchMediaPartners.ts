import {
  FetchingMediaPartnerTypes,
  MediaPartnerTypes,
} from "@/types/MediaPartnerTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchMediaPartners = async (
): Promise<MediaPartnerTypes[]> => {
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
      const logoUrl = items.media_partner_logo_icon.url
        ? `${BASE_URL}${items.media_partner_logo_icon.url}`
        : null;

      return {
        id: items.id,
        name: items.name,
        iconUrl: logoUrl,
      };
    }
  );

  return mediaPartners;
};
