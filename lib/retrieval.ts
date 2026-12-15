import { knowledge } from "./content";
import type { KnowledgeChunk, SourceCard } from "./types";

const STOP = new Set([
  "的", "了", "是", "在", "和", "与", "有", "吗", "呢", "吧", "啊", "我", "你", "他", "她", "它",
  "这", "那", "什么", "怎么", "如何", "哪些", "可以", "一下", "一个", "以及", "还是", "就是",
  "the", "a", "an", "is", "are", "what", "how", "and", "or", "to", "of", "in", "on", "for", "with",
]);

/** Chinese bigrams + latin/digit words. Good enough for a small, curated corpus. */
export function tokenize(text: string): string[] {
  const lower = text.toLowerCase();
  const latin = lower.match(/[a-z][a-z0-9+#.\-]{1,}/g) ?? [];
  const numbers = lower.match(/\d+(?:[.,]\d+)?%?/g) ?? [];
  const cjkRuns = lower.match(/[一-鿿]+/g) ?? [];
  const tokens: string[] = [...latin, ...numbers];
  for (const run of cjkRuns) {
    if (run.length === 1) tokens.push(run);
    for (let i = 0; i < run.length - 1; i++) tokens.push(run.slice(i, i + 2));
    // also keep 2-4 char meaningful words as-is
    if (run.length >= 2 && run.length <= 6) tokens.push(run);
  }
  return tokens.filter((t) => t.length > 1 && !STOP.has(t));
}

const docTokens = new Map<string, Map<string, number>>();
const df = new Map<string, number>();

for (const chunk of knowledge) {
  const counts = new Map<string, number>();
  const text = `${chunk.title} ${chunk.tags.join(" ")} ${chunk.body}`;
  for (const token of tokenize(text)) counts.set(token, (counts.get(token) ?? 0) + 1);
  docTokens.set(chunk.id, counts);
  for (const token of counts.keys()) df.set(token, (df.get(token) ?? 0) + 1);
}

const N = knowledge.length;

function idf(token: string): number {
  const d = df.get(token) ?? 0;
  return Math.log(1 + (N - d + 0.5) / (d + 0.5));
}

export function search(query: string, k = 6): (KnowledgeChunk & { score: number })[] {
  const qTokens = tokenize(query);
  if (qTokens.length === 0) return [];
  const unique = Array.from(new Set(qTokens));

  const scored = knowledge.map((chunk) => {
    const counts = docTokens.get(chunk.id)!;
    let score = 0;
    const titleLower = chunk.title.toLowerCase();
    const tagLower = chunk.tags.join(" ").toLowerCase();
    for (const token of unique) {
      const tf = counts.get(token);
      if (!tf) continue;
      score += (1 + Math.log(tf)) * idf(token);
      if (titleLower.includes(token)) score += 1.6;
      if (tagLower.includes(token)) score += 0.9;
    }
    // exact phrase bonus
    const compact = query.replace(/\s+/g, "");
    for (const phrase of chunk.tags) {
      if (phrase.length >= 2 && compact.includes(phrase)) score += 1.2;
    }
    return { ...chunk, score: score * (chunk.weight ?? 1) };
  });

  return scored
    .filter((c) => c.score > 0.8)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

export function toSources(hits: (KnowledgeChunk & { score: number })[]): SourceCard[] {
  return hits.map((h) => ({
    id: h.id,
    title: h.title,
    type: h.type,
    href: h.href,
    score: Math.round(h.score * 10) / 10,
  }));
}

export function buildContext(hits: (KnowledgeChunk & { score: number })[]): string {
  if (hits.length === 0) return "（没有检索到直接相关的站内资料）";
  return hits
    .map((h, i) => `[${i + 1}] ${h.title}\n${h.body}`)
    .join("\n\n");
}
