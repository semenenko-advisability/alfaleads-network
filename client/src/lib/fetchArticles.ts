import { ArticleTypes, FetchingArticleType } from "@/types/ArticleTypes";
import axios from "axios";
import { getStrapiMediaUrl } from "./getStrapiMediaUrl";

const token = process.env.STRAPI_API_TOKEN;
const BASE_URL = process.env.STRAPI_API_URL;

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

const isServer = typeof window === "undefined";

export const fetchTwoLatestArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!isServer) {
    // On the client, call the secure proxy API route (no token needed on client)
    const { data } = await axios.get<ArticleTypes[]>(
      `/api/strapi/articles?locale=${locale}&limit=2`
    );
    return data;
  }

  if (!token || !BASE_URL) {
    throw new Error(
      "STRAPI API credentials are not set in environment variables"
    );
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

export const fetchArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!isServer) {
    const { data } = await axios.get<ArticleTypes[]>(
      `/api/strapi/articles?locale=${locale}`
    );
    return data;
  }

  if (!token || !BASE_URL) {
    throw new Error(
      "STRAPI API credentials are not set in environment variables"
    );
  }

  const response = await axios.get(
    `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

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
