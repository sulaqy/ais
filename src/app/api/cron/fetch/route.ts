import { NextRequest, NextResponse } from "next/server";

import { sources } from "@/config/sources";
import { supabaseHeaders } from "@/lib/articles";
import { summarizeWithDeepSeek } from "@/lib/deepseek";
import { fetchRssItems } from "@/lib/rss";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;

export async function GET(request: NextRequest) {
  const secret = request.headers.get("authorization")?.replace("Bearer ", "");

  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Supabase environment variables are not configured." },
      { status: 500 },
    );
  }

  let fetchedCount = 0;
  const errors: string[] = [];

  for (const source of sources) {
    try {
      const items = await fetchRssItems(source);

      for (const item of items) {
        if (!item.link || !item.title) {
          continue;
        }

        const exists = await articleExists(item.link);

        if (exists) {
          continue;
        }

        const summary = await summarizeWithDeepSeek({
          title: item.title,
          excerpt: item.excerpt,
          source: source.name,
          categoryHint: source.categoryHint,
        });

        await insertArticle({
          source_name: source.name,
          source_url: source.homepage,
          original_url: item.link,
          original_title: item.title,
          original_excerpt: item.excerpt,
          original_content: item.excerpt,
          original_published_at: item.publishedAt,
          chinese_title: summary.chinese_title,
          chinese_summary: summary.chinese_summary,
          key_points: summary.key_points,
          category: summary.category,
          tags: summary.tags,
          importance_score: summary.importance_score,
          status: "published",
        });

        fetchedCount += 1;
      }
    } catch (error) {
      errors.push(`${source.name}: ${error instanceof Error ? error.message : "unknown error"}`);
    }
  }

  await insertFetchLog(errors.length ? "partial" : "success", fetchedCount, errors.join("\n"));

  return NextResponse.json({ fetchedCount, errors });
}

async function articleExists(originalUrl: string) {
  const params = new URLSearchParams({
    select: "id",
    original_url: `eq.${originalUrl}`,
    limit: "1",
  });

  const response = await fetch(`${SUPABASE_URL}/rest/v1/articles?${params}`, {
    headers: supabaseHeaders(),
  });

  if (!response.ok) {
    return false;
  }

  const rows = await response.json();
  return rows.length > 0;
}

async function insertArticle(payload: Record<string, unknown>) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/articles`, {
    method: "POST",
    headers: {
      ...supabaseHeaders(),
      prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Supabase insert failed: ${response.status}`);
  }
}

async function insertFetchLog(status: string, fetchedCount: number, message: string) {
  await fetch(`${SUPABASE_URL}/rest/v1/fetch_logs`, {
    method: "POST",
    headers: {
      ...supabaseHeaders(),
      prefer: "return=minimal",
    },
    body: JSON.stringify({
      job_type: "rss_fetch",
      status,
      message,
      fetched_count: fetchedCount,
    }),
  });
}
