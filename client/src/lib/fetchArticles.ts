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
  "documentId" | "main_title" | "preview_image" | "createdAt"
>;

const isServer = typeof window === "undefined";

export const fetchTwoLatestArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!isServer) {
    try {
      const { data } = await axios.get<ArticleTypes[]>(
        `/api/strapi/articles?locale=${locale}&limit=2`
      );
      return data;
    } catch (error) {
      console.error("Error fetching articles from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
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
        createdAt: item.createdAt || new Date().toISOString(),
      };
    });

    return articles;
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
};

export const fetchArticles = async (
  locale: string = "en"
): Promise<ArticleTypes[]> => {
  if (!isServer) {
    try {
      const { data } = await axios.get<ArticleTypes[]>(
        `/api/strapi/articles?locale=${locale}`
      );
      return data;
    } catch (error) {
      console.error("Error fetching articles from client:", error);
      return [];
    }
  }

  if (!token || !BASE_URL) {
    console.warn("STRAPI API credentials are not set in environment variables");
    return [];
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&locale=${locale}`,
      // &fields[0]=documentId&fields[1]=main_title&fields[2]=createdAt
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
        createdAt: item.createdAt || new Date().toISOString(),
      };
    });

    return articles;
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
};
