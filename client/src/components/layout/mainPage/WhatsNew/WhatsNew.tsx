import { fetchTwoLatestArticles } from "@/lib/fetchArticles";
import { getLocale } from "next-intl/server";
import { WhatsNewClient } from "./WhatsNewClient";
import { Suspense } from "react";
import { SkeletonBlogPage } from "../../blogPage/SkeletonBlogPage";

export const WhatsNew = async () => {
  try {
    const locale = await getLocale();
    const articles = await fetchTwoLatestArticles(locale);

    if (!articles || articles.length === 0) {
      return <div>You dont have articles to show</div>;
    }

    return (
      <Suspense fallback={<SkeletonBlogPage />}>
        <WhatsNewClient initialArticles={articles} />
      </Suspense>
    );
  } catch (error) {
    console.error("Error fetching articles:", error);
    // null to prevent the entire page from crashing
    return null;
  }
};
