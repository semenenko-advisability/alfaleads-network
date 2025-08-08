import { FetchingAwardItemTypes } from "@/types/AwardTypes";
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

    const url = `${BASE_URL}/api/awards?populate=media&sort=year:desc`;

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

    const awards = (data.data || []).map((item: FetchingAwardItemTypes) => {
      const mediaPath: string | undefined = item?.media?.url;
      const mediaUrl = mediaPath
        ? mediaPath.startsWith("http")
          ? mediaPath
          : `${BASE_URL}${
              mediaPath.startsWith("/") ? mediaPath : `/${mediaPath}`
            }`
        : "";

      return {
        id: item.id,
        from: item.from,
        title: item.title,
        year: item.year,
        mediaUrl,
      };
    });

    return NextResponse.json(awards);
  } catch (error) {
    console.error("[api/strapi/awards]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
