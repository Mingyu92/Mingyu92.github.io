import { NextRequest } from "next/server";
import { search, buildContext } from "@/lib/retrieval";
import { JD_ANALYST_SYSTEM, fill } from "@/lib/prompt";
import { llmStatus, streamChat } from "@/lib/llm";
import { buildDemoMatch } from "@/lib/demo";
import type { MatchResult } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("NO_JSON");
  return JSON.parse(raw.slice(start, end + 1));
}

function normalize(input: unknown): MatchResult {
  const v = input as Partial<MatchResult>;
  if (!v || typeof v.score !== "number" || !Array.isArray(v.dimensions)) throw new Error("BAD_SHAPE");
  return {
    demo: false,
    score: Math.max(0, Math.min(100, Math.round(v.score))),
    verdict: String(v.verdict ?? "").slice(0, 120),
    dimensions: v.dimensions.slice(0, 6).map((d) => ({
      name: String(d.name ?? "").slice(0, 30),
      score: Math.max(0, Math.min(100, Math.round(Number(d.score) || 0))),
      evidence: String(d.evidence ?? "").slice(0, 300),
    })),
    strengths: (v.strengths ?? []).slice(0, 5).map((s) => ({
      point: String(s.point ?? "").slice(0, 120),
      evidence: String(s.evidence ?? "").slice(0, 300),
    })),
    gaps: (v.gaps ?? []).slice(0, 4).map((g) => ({
      point: String(g.point ?? "").slice(0, 160),
      suggestion: String(g.suggestion ?? "").slice(0, 240),
    })),
    questions: (v.questions ?? []).slice(0, 4).map((q) => String(q).slice(0, 160)),
  };
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const jd = typeof body?.jd === "string" ? body.jd.trim() : "";
  if (jd.length < 30) {
    return Response.json({ error: "JD 太短了，请至少粘贴 30 个字符。" }, { status: 400 });
  }
  if (jd.length > 12000) {
    return Response.json({ error: "JD 太长了，请精简到 12000 字以内。" }, { status: 400 });
  }

  const status = llmStatus();
  if (!status.configured) {
    return Response.json(buildDemoMatch(jd));
  }

  const found = search(jd, 10);
  const context = buildContext(found);
  const system = fill(JD_ANALYST_SYSTEM, context);

  try {
    let text = "";
    for await (const delta of streamChat([{ role: "user", content: `这是 JD：\n\n${jd}` }], system, {
      maxTokens: 1600,
    })) {
      text += delta;
    }
    return Response.json(normalize(extractJson(text)));
  } catch (err) {
    console.error("match error:", err);
    const fallback = buildDemoMatch(jd);
    return Response.json({
      ...fallback,
      verdict: "模型返回异常，以下为基于站内关键词的粗略匹配结果。",
    });
  }
}
