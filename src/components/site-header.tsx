import Link from "next/link";

import { categories } from "@/config/sources";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-5 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <Link href="/" className="text-2xl font-semibold tracking-normal text-zinc-950">
            AIS
          </Link>
          <p className="hidden max-w-md text-right text-sm leading-6 text-zinc-500 sm:block">
            中文摘要 + 英文原文链接的极简 AI 资讯流
          </p>
        </div>
        <nav className="flex gap-2 overflow-x-auto pb-1 text-sm">
          <Link
            href="/"
            className="shrink-0 rounded-md border border-zinc-200 px-3 py-2 text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
          >
            全部
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="shrink-0 rounded-md border border-zinc-200 px-3 py-2 text-zinc-700 transition hover:border-zinc-400 hover:text-zinc-950"
            >
              {category.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
