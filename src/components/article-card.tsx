import Link from "next/link";

import type { Article } from "@/lib/types";

const categoryLabel: Record<Article["category"], string> = {
  industry: "AI 行业新闻",
  tools: "AI 工具更新",
  "vibe-coding": "vibe coding",
  business: "商业产品动态",
};

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="border-b border-zinc-200 py-7">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
        <span>{categoryLabel[article.category]}</span>
        <span>/</span>
        <span>{article.source_name}</span>
        <span>/</span>
        <time dateTime={article.original_published_at ?? article.created_at}>
          {formatDate(article.original_published_at ?? article.created_at)}
        </time>
        <span className="ml-auto rounded-md bg-zinc-100 px-2 py-1 font-medium text-zinc-700">
          {article.importance_score}/10
        </span>
      </div>
      <Link href={`/articles/${article.id}`} className="group">
        <h2 className="text-xl font-semibold leading-8 text-zinc-950 group-hover:underline">
          {article.chinese_title}
        </h2>
      </Link>
      <p className="mt-3 text-base leading-8 text-zinc-600">{article.chinese_summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {article.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600">
            {tag}
          </span>
        ))}
        <a
          href={article.original_url}
          target="_blank"
          rel="noreferrer"
          className="ml-auto text-sm font-medium text-zinc-950 underline-offset-4 hover:underline"
        >
          英文原文
        </a>
      </div>
    </article>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
