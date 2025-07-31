import { ArticleTypes, FetchingArticleType } from "@/types/ArticleTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "./getStrapiMediaUrl";

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

const toSlug = (str: string) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

type SlimArticle = Pick<
  FetchingArticleType,
  "documentId" | "main_title" | "preview_image"
>;

export const fetchTwoLatestArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&pagination[limit]=2&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const articles = response.data.data.map((item: SlimArticle) => {
    const imageUrl = item.preview_image?.url
      ? `${BASE_URL}${item.preview_image.url}`
      : "";

    const slug = `${toSlug(item.main_title)}-${item.documentId}`;

    return {
      slug,
      documentId: item.documentId,
      title: item.main_title,
      imageUrl,
    };
  });

  return articles;
};

export const fetchArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log("response", response);

  const articles = response.data.data.map((item: SlimArticle) => {
    const imageUrl = getStrapiMediaUrl(item.preview_image?.url) ?? "";

    const slug = `${toSlug(item.main_title)}-${item.documentId}`;

    return {
      slug,
      documentId: item.documentId,
      title: item.main_title,
      imageUrl,
    };
  });

  return articles;
};
