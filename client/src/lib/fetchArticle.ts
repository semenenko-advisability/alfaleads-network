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

  // If we are on the client, delegate to the proxy API route (token hidden)
  if (!isServer) {
    const { data } = await axios.get<ArticleTypes>(
      `/api/strapi/articles/${documentId}?locale=${locale}`
    );
    return data ?? null;
  }

  if (!token || !BASE_URL) {
    throw new Error(
      "STRAPI API credentials are not set in environment variables"
    );
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/articles/${documentId}?populate[preview_image]=true&locale=${locale}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const item: FetchingArticleType = response.data.data;

    if (!item) return null;

    const imageUrl = getStrapiMediaUrl(item.preview_image?.url) ?? "";

    const article: ArticleTypes = {
      slug,
      documentId: item.documentId,
      title: item.main_title,
      imageUrl,
      createdAt: item.createdAt ?? "",
      contentDescription: item.content_description,
    };

    return article;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    if (axios.isAxiosError(error)) {
      console.log(error.response?.data || error.message);
    } else {
      console.log(error);
    }
    throw new Error("Failed to fetch article by slug");
  }
};
