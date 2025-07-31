export type FetchingArticleType = {
  id: number;
  documentId: string;
  main_title: string;
  preview_image: {
    url: string;
  };
  createdAt?: string;
  content_description: string;
};

export type ArticleTypes = {
  slug: string;
  documentId: string;
  title: string;
  imageUrl: string;
  createdAt: string;
  contentDescription: string;
};
