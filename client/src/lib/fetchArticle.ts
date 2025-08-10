import { ArticleTypes, FetchingArticleType } from "@/types/ArticleTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "./getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;
const isServer = typeof window === "undefined";

export const fetchArticleBySlug = async (
  slug: string,
  locale: string = "en"
): Promise<ArticleTypes | null> => {
  const documentId = slug.split("-").pop();
  if (!documentId) return null;

  if (!isServer) {
    try {
      const { data } = await axios.get<ArticleTypes>(
        `/api/strapi/articles/${documentId}?locale=${locale}`
      );
      return data ?? null;
    } catch (error) {
      console.error("Error fetching article from client:", error);
      return null;
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return null;
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/articles/${documentId}?populate[preview_image]=true&populate[slider_images]=true&locale=${locale}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const item: FetchingArticleType = response.data.data;

    if (!item) return null;

    const imageUrl = getStrapiMediaUrl(item.preview_image?.url) ?? "";

    const sliderImages: { url: string }[] = [];

    item.slider_images?.forEach((image) => {
      const url = getStrapiMediaUrl(image.url);
      if (url) {
        sliderImages.push({ url });
      }
    });

    const article: ArticleTypes = {
      slug,
      documentId: item.documentId,
      title: item.main_title,
      imageUrl,
      createdAt: item.createdAt ?? "",
      contentDescription: item.content_description,
      sliderImages: sliderImages ?? [],
      seoTitle: item.seo_title,
      seoDescription: item.seo_description,
      seoTags: item.seo_tags ?? "",
    };

    return article;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    console.error("Error fetching article by slug:", error);
    return null;
  }
};
