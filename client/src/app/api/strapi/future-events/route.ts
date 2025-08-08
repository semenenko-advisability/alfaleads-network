import { FetchingFutureEventTypes } from "@/types/FutureEventTypes";
import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.STRAPI_API_URL;
const TOKEN = process.env.STRAPI_API_TOKEN;

export async function GET(request: NextRequest) {
  try {
    if (!BASE_URL || !TOKEN) {
      return NextResponse.json(
        { error: "Strapi base URL or token is not configured" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const locale = searchParams.get("locale") ?? "en";

    const now = new Date().toISOString();
    const url = `${BASE_URL}/api/future-events?populate=bg_photo&sort=event_start:asc&filters[event_start][$gte]=${now}&locale=${locale}`;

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

    const futureEvents = (data.data || []).map((item: FetchingFutureEventTypes) => {
      const bgPhotoPath: string | undefined = item?.bg_photo?.url;
      const bgPhotoUrl = bgPhotoPath
        ? bgPhotoPath.startsWith("http")
          ? bgPhotoPath
          : `${BASE_URL}${
              bgPhotoPath.startsWith("/") ? bgPhotoPath : `/${bgPhotoPath}`
            }`
        : "";

      return {
        id: item.id,
        name: item.name,
        event_start: item.event_start,
        event_end: item.event_end,
        bg_image: bgPhotoUrl,
      };
    });

    return NextResponse.json(futureEvents);
  } catch (error) {
    console.error("[api/strapi/future-events]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
