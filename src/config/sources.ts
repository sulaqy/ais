import type { SourceConfig } from "@/lib/types";

export const sources: SourceConfig[] = [
  {
    name: "OpenAI News",
    url: "https://openai.com/news/rss.xml",
    homepage: "https://openai.com/news/",
    categoryHint: "industry",
  },
  {
    name: "Anthropic News",
    url: "https://www.anthropic.com/news/rss.xml",
    homepage: "https://www.anthropic.com/news",
    categoryHint: "industry",
  },
  {
    name: "Google DeepMind Blog",
    url: "https://deepmind.google/discover/blog/rss.xml",
    homepage: "https://deepmind.google/discover/blog/",
    categoryHint: "industry",
  },
  {
    name: "Microsoft AI Blog",
    url: "https://blogs.microsoft.com/ai/feed/",
    homepage: "https://blogs.microsoft.com/ai/",
    categoryHint: "business",
  },
  {
    name: "GitHub Blog",
    url: "https://github.blog/feed/",
    homepage: "https://github.blog/",
    categoryHint: "tools",
  },
  {
    name: "Vercel Blog",
    url: "https://vercel.com/blog/rss.xml",
    homepage: "https://vercel.com/blog",
    categoryHint: "tools",
  },
];

export const categories = [
  { slug: "industry", label: "AI 行业新闻" },
  { slug: "tools", label: "AI 工具更新" },
  { slug: "vibe-coding", label: "vibe coding" },
  { slug: "business", label: "商业产品动态" },
] as const;
