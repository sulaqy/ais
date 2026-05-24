import { ArticleFeed } from "@/components/article-feed";
import { SiteHeader } from "@/components/site-header";
import { getArticles } from "@/lib/articles";

export default async function Home() {
  const articles = await getArticles();

  return (
    <>
      <SiteHeader />
      <ArticleFeed articles={articles} />
    </>
  );
}
