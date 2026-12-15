import Anthropic from "@anthropic-ai/sdk";
import type { ChatMessage } from "./types";

type Provider = "zhipu" | "deepseek" | "anthropic" | "custom" | "none";

export type LLMConfig = {
  provider: Provider;
  apiKey: string;
  baseUrl: string;
  model: string;
  label: string;
};

const PRESETS: Record<string, { baseUrl: string; model: string; label: string }> = {
  zhipu: {
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    model: "glm-4.7-flash",
    label: "智谱 GLM",
  },
  deepseek: {
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    label: "DeepSeek",
  },
  anthropic: {
    baseUrl: "https://api.anthropic.com",
    model: "claude-opus-5-5",
    label: "Claude",
  },
};

export function getLLMConfig(): LLMConfig {
  const explicit = (process.env.LLM_PROVIDER || "").toLowerCase();
  let provider: Provider = "none";

  if (explicit === "anthropic" || explicit === "claude") provider = "anthropic";
  else if (explicit === "zhipu" || explicit === "glm" || explicit === "bigmodel") provider = "zhipu";
  else if (explicit === "deepseek") provider = "deepseek";
  else if (explicit === "custom" || explicit === "openai-compatible" || explicit === "openai") provider = "custom";
  else if (process.env.ANTHROPIC_API_KEY) provider = "anthropic";
  else if (process.env.ZHIPU_API_KEY) provider = "zhipu";
  else if (process.env.DEEPSEEK_API_KEY) provider = "deepseek";
  else if (process.env.LLM_API_KEY && process.env.LLM_BASE_URL) provider = "custom";

  if (provider === "none") {
    return { provider, apiKey: "", baseUrl: "", model: "", label: "演示模式" };
  }

  const preset = PRESETS[provider] ?? { baseUrl: "", model: "", label: "自定义模型" };
  const apiKey =
    provider === "anthropic"
      ? process.env.ANTHROPIC_API_KEY || process.env.LLM_API_KEY || ""
      : process.env.LLM_API_KEY ||
        (provider === "zhipu"
          ? process.env.ZHIPU_API_KEY
          : provider === "deepseek"
            ? process.env.DEEPSEEK_API_KEY
            : "") ||
        "";

  const baseUrl = (process.env.LLM_BASE_URL || preset.baseUrl).replace(/\/$/, "");
  const model = process.env.LLM_MODEL || preset.model;

  if (!apiKey || !baseUrl || !model) {
    return { provider: "none", apiKey: "", baseUrl: "", model: "", label: "演示模式" };
  }

  return { provider, apiKey, baseUrl, model, label: preset.label };
}

export function llmStatus() {
  const config = getLLMConfig();
  return {
    configured: config.provider !== "none",
    provider: config.label,
    model: config.model || null,
  };
}

type StreamOptions = { signal?: AbortSignal; maxTokens?: number };

/** Yields text deltas. Throws on non-2xx provider responses. */
export async function* streamChat(
  messages: ChatMessage[],
  system: string,
  options: StreamOptions = {},
): AsyncGenerator<string> {
  const config = getLLMConfig();
  if (config.provider === "none") throw new Error("LLM_NOT_CONFIGURED");

  if (config.provider === "anthropic") {
    yield* streamAnthropic(config, messages, system, options);
    return;
  }

  yield* streamOpenAICompatible(config, messages, system, options);
}

async function* streamAnthropic(
  config: LLMConfig,
  messages: ChatMessage[],
  system: string,
  options: StreamOptions,
): AsyncGenerator<string> {
  const client = new Anthropic({ apiKey: config.apiKey, baseURL: config.baseUrl });
  const stream = client.messages.stream(
    {
      model: config.model,
      max_tokens: options.maxTokens ?? 1600,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    },
    { signal: options.signal },
  );

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      yield event.delta.text;
    }
  }

  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") {
    yield "\n\n（这个问题触发了模型的安全限制，我无法继续回答。可以换一个与我的经历或项目相关的问题。）";
  }
}

async function* streamOpenAICompatible(
  config: LLMConfig,
  messages: ChatMessage[],
  system: string,
  options: StreamOptions,
): AsyncGenerator<string> {
  const res = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      stream: true,
      temperature: 0.3,
      max_tokens: options.maxTokens ?? 1200,
      messages: [{ role: "system", content: system }, ...messages],
    }),
    signal: options.signal,
  });

  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => "");
    throw new Error(`LLM_HTTP_${res.status}: ${text.slice(0, 300)}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split(/\r?\n\r?\n/);
    buffer = parts.pop() ?? "";
    for (const part of parts) {
      for (const line of part.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const data = trimmed.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content;
          if (typeof delta === "string" && delta.length > 0) yield delta;
        } catch {
          // ignore keepalive or malformed chunk
        }
      }
    }
  }
}
