import { FetchingTestimonialTypes } from "@/types/TestimonialTypes";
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

    const url = `${BASE_URL}/api/testimonials?populate=organization_icon&sort=id:asc&locale=${locale}`;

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

    const testimonials = (data.data || []).map(
      (item: FetchingTestimonialTypes) => {
        const iconPath: string | undefined = item?.organization_icon?.url;
        const logoUrl = iconPath
          ? iconPath.startsWith("http")
            ? iconPath
            : `${BASE_URL}${
                iconPath.startsWith("/") ? iconPath : `/${iconPath}`
              }`
          : "";

        return {
          id: item.id,
          text: item.text,
          organization_name: item.organization_name,
          logoUrl,
        };
      }
    );

    return NextResponse.json(testimonials);
  } catch (error) {
    console.error("[api/strapi/testimonials]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
