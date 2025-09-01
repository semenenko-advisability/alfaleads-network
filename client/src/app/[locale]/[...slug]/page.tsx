import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: { slug: string[] } }) {
  const { slug } = params;

  const pageExists = await fetchArticleBySlug(slug.join("/"));
  if (!pageExists) notFound();

  return null;
}
