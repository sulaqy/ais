import type { SourceConfig } from "@/lib/types";

export type RssItem = {
  title: string;
  link: string;
  excerpt: string;
  publishedAt: string | null;
};

export async function fetchRssItems(source: SourceConfig): Promise<RssItem[]> {
  const response = await fetch(source.url, {
    headers: {
      "user-agent": "AIS/0.1 (+https://github.com)",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${source.name}: ${response.status}`);
  }

  const xml = await response.text();
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/g) ?? xml.match(/<entry[\s\S]*?<\/entry>/g) ?? [];

  return itemMatches.slice(0, 10).map((item) => ({
    title: decodeXml(readTag(item, "title")),
    link: decodeXml(readTag(item, "link") || readLinkHref(item)),
    excerpt: stripHtml(decodeXml(readTag(item, "description") || readTag(item, "summary") || readTag(item, "content"))),
    publishedAt: parseDate(readTag(item, "pubDate") || readTag(item, "published") || readTag(item, "updated")),
  }));
}

function readTag(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match?.[1]?.replace(/^<!\[CDATA\[/, "").replace(/\]\]>$/, "").trim() ?? "";
}

function readLinkHref(item: string) {
  const match = item.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  return match?.[1] ?? "";
}

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 1200);
}

function decodeXml(value: string) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function parseDate(value: string) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
