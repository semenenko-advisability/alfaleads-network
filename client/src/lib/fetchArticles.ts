import axios from "axios";

type FetchingArticleType = {
  id: number;
  main_title: string;
  preview_image: {
    url: string;
  };
};
type ArticleTypes = {
  id: number;
  title: string;
  imageUrl: string;
};

const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;
const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export const fetchTwoLatestArticles = async (): Promise<ArticleTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc&pagination[limit]=2`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const articles = response.data.data.map((item: FetchingArticleType) => {
    const imageUrl = item.preview_image.url
      ? `${BASE_URL}${item.preview_image.url}`
      : null;

    return {
      id: item.id,
      title: item.main_title,
      imageUrl,
    };
  });

  return articles;
};

export const fetchArticles = async (): Promise<ArticleTypes[]> => {
  if (!token) {
    throw new Error("STRAPI API token is not set in environment variables");
  }

  const response = await axios.get(
    `${BASE_URL}/api/articles?populate=preview_image&sort=createdAt:desc`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const articles = response.data.data.map((item: FetchingArticleType) => {
    const imageUrl = item.preview_image.url
      ? `${BASE_URL}${item.preview_image.url}`
      : null;

    return {
      id: item.id,
      title: item.main_title,
      imageUrl,
    };
  });

  return articles;
};
