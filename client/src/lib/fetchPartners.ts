import { FetchingPartnerTypes, PartnerTypes } from "@/types/PartnerTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "@/lib/getStrapiMediaUrl";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchPartners = async (): Promise<PartnerTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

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

    return {
      id: items.id,
      name: items.name,
      logoUrl,
    };
  });

  return partners;
};
