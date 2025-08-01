import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.STRAPI_API_URL;
const TOKEN = process.env.STRAPI_API_TOKEN;

const toSlug = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
) {
  try {
    if (!BASE_URL || !TOKEN) {
      return NextResponse.json(
        { error: "Strapi base URL or token is not configured" },
        { status: 500 }
      );
    }

    const { params } = context;
    const { id } = params;

    const localeParam = new URL(request.url).searchParams.get("locale") ?? "en";

    const url = `${BASE_URL}/api/articles/${id}?populate[preview_image]=true&locale=${localeParam}`;

    const strapiRes = await fetch(url, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      next: { revalidate: 600 },
    });

    if (!strapiRes.ok) {
      const msg = await strapiRes.text();
      return NextResponse.json({ error: msg }, { status: strapiRes.status });
    }

    const { data } = await strapiRes.json();

    if (!data) {
      return NextResponse.json({ article: null });
    }

    const imagePath: string | undefined = data?.preview_image?.url;
    const imageUrl = imagePath
      ? imagePath.startsWith("http")
        ? imagePath
        : `${BASE_URL}${
            imagePath.startsWith("/") ? imagePath : `/${imagePath}`
          }`
      : "";

    const slug = `${toSlug(data.main_title)}-${data.documentId}`;

    const article = {
      slug,
      documentId: data.documentId,
      title: data.main_title,
      imageUrl,
      createdAt: data.createdAt ?? "",
      contentDescription: data.content_description,
    };

    return NextResponse.json(article);
  } catch (error) {
    console.error("[api/strapi/articles/[id]]", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
