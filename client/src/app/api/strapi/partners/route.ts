import { FetchingPartnerTypes } from "@/types/PartnerTypes";
import { NextResponse } from "next/server";

const BASE_URL = process.env.STRAPI_API_URL;
const TOKEN = process.env.STRAPI_API_TOKEN;

export async function GET() {
  try {
    if (!BASE_URL || !TOKEN) {
      return NextResponse.json(
        { error: "Strapi base URL or token is not configured" },
        { status: 500 }
      );
    }

    const url = `${BASE_URL}/api/partners?populate=partner_logo_icon`;

    const strapiRes = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      // every 10 minutes
      next: { revalidate: 600 },
    });

    if (!strapiRes.ok) {
      const msg = await strapiRes.text();
      return NextResponse.json({ error: msg }, { status: strapiRes.status });
    }

    const data = await strapiRes.json();

    const partners = (data.data || []).map((item: FetchingPartnerTypes) => {
      const imagePath: string | undefined = item?.partner_logo_icon?.url;
      const logoUrl = imagePath
        ? imagePath.startsWith("http")
          ? imagePath
          : `${BASE_URL}${
              imagePath.startsWith("/") ? imagePath : `/${imagePath}`
            }`
        : "";

      return {
        id: item.id,
        name: item.name,
        logoUrl,
      };
    });

    return NextResponse.json(partners);
  } catch (error) {
    console.error("[api/strapi/partners]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
