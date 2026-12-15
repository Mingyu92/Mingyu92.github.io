import { NextRequest } from "next/server";
import { search, toSources, buildContext } from "@/lib/retrieval";
import { CHAT_SYSTEM, fill } from "@/lib/prompt";
import { getLLMConfig, llmStatus, streamChat } from "@/lib/llm";
import { buildDemoAnswer } from "@/lib/demo";
import type { ChatMessage } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>();
const WINDOW = 60_000;
const LIMIT = 24;

function allowed(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (arr.length >= LIMIT) return false;
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 2000) hits.clear();
  return true;
}

function sse(data: unknown): string {
  return `data: ${JSON.stringify(data)}\n\n`;
}

function sanitize(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  return input
    .slice(-10)
    .filter((m): m is ChatMessage => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allowed(ip)) {
    return new Response(JSON.stringify({ error: "请求太频繁，请稍后再试。" }), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await req.json().catch(() => null);
  const messages = sanitize(body?.messages);
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser || lastUser.content.trim().length < 1) {
    return new Response(JSON.stringify({ error: "缺少问题。" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const found = search(lastUser.content, 6);
  const context = buildContext(found);
  const system = fill(CHAT_SYSTEM, context);
  const status = llmStatus();
  const config = getLLMConfig();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (data: unknown) => controller.enqueue(encoder.encode(sse(data)));
      send({
        type: "meta",
        demo: !status.configured,
        provider: status.provider,
        model: status.model,
        sources: toSources(found),
      });

      const pushDemo = async (prefix?: string) => {
        const text = (prefix ? prefix + "\n\n" : "") + buildDemoAnswer(lastUser.content, found);
        for (let i = 0; i < text.length; i += 14) {
          send({ type: "token", value: text.slice(i, i + 14) });
          await sleep(12);
        }
      };

      if (!status.configured) {
        await pushDemo();
        send({ type: "done", demo: true });
        controller.close();
        return;
      }

      try {
        let emitted = false;
        for await (const delta of streamChat(messages, system, {
          maxTokens: 1200,
          signal: req.signal,
        })) {
          emitted = true;
          send({ type: "token", value: delta });
        }
        if (!emitted) {
          send({ type: "token", value: "（模型没有返回内容，请稍后重试。）" });
        }
        send({ type: "done", demo: false, provider: config.label, model: config.model });
      } catch (err) {
        console.error("chat provider error:", err);
        send({
          type: "error",
          message: "模型调用失败，已切换为站内知识库检索结果。",
        });
        await pushDemo("（模型调用失败，以下为站内知识库检索生成的回答。）");
        send({ type: "done", demo: true });
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
