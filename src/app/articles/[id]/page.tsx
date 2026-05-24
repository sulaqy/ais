import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { getArticle } from "@/lib/articles";

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticle(id);

  if (!article) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="text-sm text-zinc-500">{article.source_name}</div>
        <h1 className="mt-4 text-3xl font-semibold leading-tight text-zinc-950">
          {article.chinese_title}
        </h1>
        <p className="mt-5 text-lg leading-9 text-zinc-700">{article.chinese_summary}</p>
        <section className="mt-8 border-t border-zinc-200 pt-6">
          <h2 className="text-sm font-semibold text-zinc-950">关键信息</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-zinc-700">
            {article.key_points.map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        </section>
        <div className="mt-8 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600">
              {tag}
            </span>
          ))}
        </div>
        <a
          href={article.original_url}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
        >
          打开英文原文
        </a>
      </main>
    </>
  );
}
