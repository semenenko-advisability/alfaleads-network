export type FetchingArticleType = {
  id: number;
  documentId: string;
  main_title: string;
  preview_image: {
    url: string;
  };
  createdAt?: string;
  content_description: string;
  slider_images?: {
    url: string;
  }[];
  seo_title: string;
  seo_description: string;
  seo_tags?: string;
};

export type ArticleTypes = {
  slug: string;
  documentId: string;
  title: string;
  imageUrl: string;
  createdAt: string;
  contentDescription: string;
  sliderImages?: {
    url: string;
  }[];
  seoTitle: string;
  seoDescription: string;
  seoTags?: string;
};
