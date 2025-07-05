import { FetchingPartnerTypes, PartnerTypes } from "@/types/PartnerTypes";
import axios from "axios";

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

  console.log(response.data);

  const partners = response.data.data.map((items: FetchingPartnerTypes) => {
    const logoUrl = items.partner_logo_icon.url
      ? `${BASE_URL}${items.partner_logo_icon.url}`
      : null;

    return {
      id: items.id,
      name: items.name,
      logoUrl,
    };
  });

  return partners;
};
