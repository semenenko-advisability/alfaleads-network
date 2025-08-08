import { FetchingPartnerTypes, PartnerTypes } from "@/types/PartnerTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;
const isServer = typeof window === "undefined";

export const fetchPartners = async (): Promise<PartnerTypes[]> => {
  if (!isServer) {
    // On the client, call the secure proxy API route (no token needed on client)
    try {
      const { data } = await axios.get<PartnerTypes[]>(`/api/strapi/partners`);
      return data;
    } catch (error) {
      console.error("Error fetching partners from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/partners?populate=partner_logo_icon`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const partners = response.data.data.map((items: FetchingPartnerTypes) => {
      const logoUrl = getStrapiMediaUrl(items.partner_logo_icon.url) ?? "";

      if (!logoUrl) {
        console.warn(`Partner ${items.name} has no logo URL`);
      }

      return {
        id: items.id,
        name: items.name,
        logoUrl,
      };
    });

    return partners;
  } catch (error) {
    console.error("Error fetching partners:", error);
    return [];
  }
};
