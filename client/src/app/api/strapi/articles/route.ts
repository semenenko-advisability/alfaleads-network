import { FetchingArticleType } from "@/types/ArticleTypes";
import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.STRAPI_API_URL;
const TOKEN = process.env.STRAPI_API_TOKEN;

const toSlug = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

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
    const limit = searchParams.get("limit");

    let url = `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&locale=${locale}&fields[0]=documentId&fields[1]=main_title&fields[2]=createdAt&fields[3]=content_description`;
    if (limit) {
      url += `&pagination[limit]=${limit}`;
    }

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

    const articles = (data.data || []).map((item: FetchingArticleType) => {
      const imagePath: string | undefined = item?.preview_image?.url;
      const imageUrl = imagePath
        ? imagePath.startsWith("http")
          ? imagePath
          : `${BASE_URL}${
              imagePath.startsWith("/") ? imagePath : `/${imagePath}`
            }`
        : "";

      const slug = `${toSlug(item.main_title)}-${item.documentId}`;

      return {
        slug,
        documentId: item.documentId,
        title: item.main_title,
        imageUrl,
        createdAt: item.createdAt || new Date().toISOString(),
        contentDescription: item.content_description ?? undefined,
      };
    });

    return NextResponse.json(articles);
  } catch (error) {
    console.error("[api/strapi/articles]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
