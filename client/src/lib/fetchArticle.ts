import { ArticleTypes, FetchingArticleType } from "@/types/ArticleTypes";
import axios from "axios";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchArticleBySlug = async (
  slug: string,
  locale: string = "en"
): Promise<ArticleTypes | null> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  try {
    const documentId = slug.split("-").pop();

    const response = await axios.get(
      `${BASE_URL}/api/articles/${documentId}?populate[preview_image]=true&populate[content_blocks]=true&locale=${locale}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const item: FetchingArticleType = response.data.data;

    if (!item) return null;

    const imageUrl = item.preview_image?.url
      ? `${BASE_URL}${item.preview_image.url}`
      : "";

    const article: ArticleTypes = {
      slug,
      documentId: item.documentId,
      title: item.main_title,
      imageUrl,
      createdAt: item.createdAt ?? "",
      contentBlocks: item.content_blocks ?? [],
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
