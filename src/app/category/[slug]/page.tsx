import { notFound } from "next/navigation";

import { ArticleFeed } from "@/components/article-feed";
import { SiteHeader } from "@/components/site-header";
import { categories } from "@/config/sources";
import { getArticles } from "@/lib/articles";
import type { ArticleCategory } from "@/lib/types";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const articles = await getArticles(slug as ArticleCategory);

  return (
    <>
      <SiteHeader />
      <ArticleFeed articles={articles} category={slug as ArticleCategory} />
    </>
  );
}
