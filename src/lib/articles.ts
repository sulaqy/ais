import { mockArticles } from "@/lib/mock-data";
import type { Article, ArticleCategory } from "@/lib/types";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function getArticles(category?: ArticleCategory): Promise<Article[]> {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    return getMockArticles(category);
  }

  const params = new URLSearchParams({
    select: "*",
    status: "eq.published",
    order: "original_published_at.desc.nullslast,created_at.desc",
    limit: "80",
  });

  if (category) {
    params.set("category", `eq.${category}`);
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/articles?${params}`, {
    headers: supabaseHeaders(),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    return getMockArticles(category);
  }

  return response.json();
}

export async function getArticle(id: string): Promise<Article | null> {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    return mockArticles.find((article) => article.id === id) ?? null;
  }

  const params = new URLSearchParams({
    select: "*",
    id: `eq.${id}`,
    limit: "1",
  });

  const response = await fetch(`${SUPABASE_URL}/rest/v1/articles?${params}`, {
    headers: supabaseHeaders(),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    return null;
  }

  const rows = (await response.json()) as Article[];
  return rows[0] ?? null;
}

export function supabaseHeaders() {
  if (!SERVICE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured.");
  }

  return {
    apikey: SERVICE_KEY,
    authorization: `Bearer ${SERVICE_KEY}`,
    "content-type": "application/json",
  };
}

function getMockArticles(category?: ArticleCategory) {
  return category ? mockArticles.filter((article) => article.category === category) : mockArticles;
}
