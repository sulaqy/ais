import { ArticleCard } from "@/components/article-card";
import type { Article, ArticleCategory } from "@/lib/types";

export function ArticleFeed({
  articles,
  category,
}: {
  articles: Article[];
  category?: ArticleCategory;
}) {
  const filtered = category ? articles.filter((article) => article.category === category) : articles;
  const featured = filtered.filter((article) => article.importance_score >= 8).slice(0, 5);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <section className="mb-10 border-b border-zinc-200 pb-8">
        <p className="text-sm font-medium text-zinc-500">今日精选</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-zinc-950 sm:text-4xl">
          用中文快速扫过 AI 圈真正值得看的更新。
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-600">
          AIS 每天北京时间 08:00 和 16:00 抓取公开英文来源，生成中文摘要，并保留原文链接方便深读。
        </p>
      </section>

      {featured.length > 0 && (
        <section className="mb-8 grid gap-3 sm:grid-cols-2">
          {featured.map((article) => (
            <a
              key={article.id}
              href={`/articles/${article.id}`}
              className="rounded-md border border-zinc-200 p-4 transition hover:border-zinc-400"
            >
              <div className="text-xs text-zinc-500">{article.source_name}</div>
              <div className="mt-2 text-base font-semibold leading-7 text-zinc-950">
                {article.chinese_title}
              </div>
            </a>
          ))}
        </section>
      )}

      <section>
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-sm font-semibold text-zinc-950">最新资讯</h2>
          <span className="text-sm text-zinc-500">{filtered.length} 条</span>
        </div>
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </section>
    </main>
  );
}
