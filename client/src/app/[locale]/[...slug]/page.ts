/* eslint-disable @typescript-eslint/no-explicit-any */
import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { notFound } from "next/navigation";

export default async function Page({ params }: any) {
  const { slug } = await params;
  const pageExists = await fetchArticleBySlug(slug.join("/"));
  if (!pageExists) notFound();
  return null;
}
