import { fetchArticleBySlug } from "@/lib/fetchArticle";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: { locale: string; slug: string[] };
}) {
  const { slug, locale } = params;

  const pageExists = await fetchArticleBySlug(slug.join("/"), locale);
  if (!pageExists) notFound();

  return null;
}
