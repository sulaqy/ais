import type { ArticleCategory } from "@/lib/types";

type SummaryInput = {
  title: string;
  excerpt: string;
  source: string;
  categoryHint: ArticleCategory;
};

export type DeepSeekSummary = {
  chinese_title: string;
  chinese_summary: string;
  key_points: string[];
  category: ArticleCategory;
  tags: string[];
  importance_score: number;
};

const DEEPSEEK_BASE_URL = process.env.DEEPSEEK_BASE_URL ?? "https://api.deepseek.com";
const DEEPSEEK_MODEL = process.env.DEEPSEEK_MODEL ?? "deepseek-chat";

export async function summarizeWithDeepSeek(input: SummaryInput): Promise<DeepSeekSummary> {
  if (!process.env.DEEPSEEK_API_KEY) {
    return fallbackSummary(input);
  }

  const response = await fetch(`${DEEPSEEK_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: DEEPSEEK_MODEL,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "你是 AIS 的 AI 资讯编辑。请用简洁中文总结英文 AI 资讯，只返回 JSON，不要 Markdown。",
        },
        {
          role: "user",
          content: JSON.stringify({
            task: "生成中文标题、中文摘要、3个关键信息、分类、标签、重要性评分",
            allowed_categories: ["industry", "tools", "vibe-coding", "business"],
            category_hint: input.categoryHint,
            source: input.source,
            original_title: input.title,
            excerpt: input.excerpt,
            schema: {
              chinese_title: "string",
              chinese_summary: "string",
              key_points: ["string"],
              category: "industry | tools | vibe-coding | business",
              tags: ["string"],
              importance_score: "1-10 integer",
            },
          }),
        },
      ],
    }),
  });

  if (!response.ok) {
    return fallbackSummary(input);
  }

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content;

  if (!content) {
    return fallbackSummary(input);
  }

  return normalizeSummary(JSON.parse(content), input);
}

function normalizeSummary(value: Partial<DeepSeekSummary>, input: SummaryInput): DeepSeekSummary {
  return {
    chinese_title: value.chinese_title || input.title,
    chinese_summary: value.chinese_summary || input.excerpt || "暂无摘要。",
    key_points: Array.isArray(value.key_points) ? value.key_points.slice(0, 3) : [],
    category: value.category || input.categoryHint,
    tags: Array.isArray(value.tags) ? value.tags.slice(0, 6) : [input.source],
    importance_score: Number(value.importance_score || 5),
  };
}

function fallbackSummary(input: SummaryInput): DeepSeekSummary {
  return {
    chinese_title: input.title,
    chinese_summary: input.excerpt || "DeepSeek 尚未配置，当前显示原始摘要占位。",
    key_points: ["等待配置 DeepSeek API 后生成关键信息"],
    category: input.categoryHint,
    tags: [input.source],
    importance_score: 5,
  };
}
