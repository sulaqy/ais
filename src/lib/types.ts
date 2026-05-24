export type ArticleCategory = "industry" | "tools" | "vibe-coding" | "business";

export type ArticleStatus = "pending" | "published" | "failed" | "hidden";

export type Article = {
  id: string;
  source_name: string;
  source_url: string;
  original_url: string;
  original_title: string;
  original_excerpt: string | null;
  original_content: string | null;
  original_published_at: string | null;
  chinese_title: string;
  chinese_summary: string;
  key_points: string[];
  category: ArticleCategory;
  tags: string[];
  importance_score: number;
  status: ArticleStatus;
  created_at: string;
  updated_at: string;
};

export type SourceConfig = {
  name: string;
  url: string;
  homepage: string;
  categoryHint: ArticleCategory;
};
