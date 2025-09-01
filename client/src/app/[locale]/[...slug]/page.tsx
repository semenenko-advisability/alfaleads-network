import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { notFound } from "next/navigation";

type PageProps = {
  params: {
    slug: string[];
  };
  searchParams?: { [key: string]: string | string[] | undefined };
};

export default async function Page({ params }: PageProps) {
  const { slug } = params;

  const pageExists = await fetchArticleBySlug(slug.join("/"));
  if (!pageExists) notFound();

  return null;
}
