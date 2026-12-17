"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, MatchResult, SourceCard } from "@/lib/types";
import { search, toSources } from "@/lib/retrieval";
import { buildDemoAnswer, buildDemoMatch } from "@/lib/demo";

type Turn = { role: "user" | "assistant"; content: string; sources?: SourceCard[]; demo?: boolean };

const SUGGESTIONS = [
  "用三句话介绍你自己",
  "知识图谱是怎么接进科研 Agent 的？",
  "1,995 题评测和检索命中率有什么区别？",
  "合规项目为什么要另建改述集？",
  "电卡排名错误是怎么发现的？",
  "你目前最缺的能力是什么？",
];

const SAMPLE_JD = `AI 产品经理实习生（大模型应用方向）

岗位职责：
1. 参与大模型应用产品的需求分析与方案设计，梳理业务场景与用户流程；
2. 设计 Prompt 与评测方案，建立指标体系，持续做 Bad Case 归因；
3. 与算法、研发协作推进功能落地，跟进上线效果；
4. 输出产品文档、评测报告与复盘。

任职要求：
1. 本科及以上学历，2027/2028 届优先，可实习 4 天以上；
2. 了解 LLM 基本原理，有 RAG / Agent 相关实践优先；
3. 有数据分析能力，能独立设计评测集与指标；
4. 有较强的沟通协作能力与文档能力；
5. 有金融、营销或知识管理行业经验加分。`;

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <>
      {parts.map((p, i) => {
        if (/^\[\d+\]$/.test(p)) {
          return (
            <span className="cite" key={i} title="引用站内资料">
              {p.slice(1, -1)}
            </span>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export default function AskExperience({
  initialQuery,
  initialMode,
  serverStatus,
}: {
  initialQuery?: string;
  initialMode?: string;
  serverStatus?: { configured: boolean; provider: string; model: string | null };
}) {
  const [mode, setMode] = useState<"chat" | "jd">(initialMode === "jd" ? "jd" : "chat");
  const [turns, setTurns] = useState<Turn[]>([
    {
      role: "assistant",
      content:
        "你好，我是喻诗媛的数字分身。可以问我项目里的取舍、具体数字、技术方案，或者直接粘贴一段 JD 让我做匹配分析。\n\n我只依据站内资料回答；资料里没有的，我会直接说不知道。",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ configured: boolean; provider: string; model: string | null } | null>(
    serverStatus ?? null,
  );
  const [jd, setJd] = useState("");
  const [match, setMatch] = useState<MatchResult | null>(null);
  const [matchLoading, setMatchLoading] = useState(false);
  const [matchError, setMatchError] = useState("");
  const [autoQuery, setAutoQuery] = useState<string | undefined>(initialQuery);
  const logRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const sentInitial = useRef(false);

  // Static hosting has no /api/* routes: read /ask?q=&mode= from the URL on the client.
  useEffect(() => {
    if (initialQuery || initialMode) return;
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("mode") === "jd") setMode("jd");
    const q = sp.get("q");
    if (q) setAutoQuery(q);
  }, [initialQuery, initialMode]);

  const runLocalDemo = useCallback(async (text: string) => {
    const found = search(text, 6);
    const sources = toSources(found);
    const answer = buildDemoAnswer(text, found);
    setStatus({ configured: false, provider: "演示模式", model: null });
    setTurns((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i >= 0; i--) {
        if (next[i].role === "assistant" && next[i].content === "") {
          next[i] = { ...next[i], sources, demo: true };
          break;
        }
      }
      return next;
    });
    for (let i = 0; i < answer.length; i += 14) {
      const value = answer.slice(i, i + 14);
      setTurns((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = { ...last, content: last.content + value, sources, demo: true };
        }
        return next;
      });
      await new Promise((r) => setTimeout(r, 8));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (serverStatus) return;
    fetch("/api/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => setStatus({ configured: false, provider: "演示模式", model: null }));
  }, [serverStatus]);

  useEffect(() => {
    if (turns.length <= 1 && !loading) return;
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, loading]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (textArg?: string) => {
      const text = (textArg ?? input).trim();
      if (!text || loading) return;
      setInput("");
      setLoading(true);
      setMode("chat");

      const history: ChatMessage[] = [...turns, { role: "user" as const, content: text }]
        .filter((t): t is Turn & { role: "user" | "assistant" } => t.role === "user" || t.role === "assistant")
        .map((t) => ({ role: t.role, content: t.content }));

      setTurns((prev) => [...prev, { role: "user", content: text }, { role: "assistant", content: "" }]);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });

        // 静态部署没有 API 路由：退回浏览器端的站内检索演示模式。
        if (res.status === 404 || res.status === 405 || res.status === 501) {
          await runLocalDemo(text);
          return;
        }

        if (!res.ok || !res.body) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || `请求失败（${res.status}）`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let sources: SourceCard[] = [];
        let demo = false;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const frames = buffer.split(/\n\n/);
          buffer = frames.pop() ?? "";
          for (const frame of frames) {
            const line = frame.split(/\n/).find((l) => l.startsWith("data:"));
            if (!line) continue;
            let event: any;
            try {
              event = JSON.parse(line.slice(5).trim());
            } catch {
              continue;
            }
            if (event.type === "meta") {
              sources = event.sources ?? [];
              demo = Boolean(event.demo);
              setStatus({ configured: !event.demo, provider: event.provider, model: event.model });
              setTurns((prev) => {
                const next = [...prev];
                for (let i = next.length - 1; i >= 0; i--) {
                  if (next[i].role === "assistant" && next[i].content === "") {
                    next[i] = { ...next[i], sources, demo };
                    break;
                  }
                }
                return next;
              });
            } else if (event.type === "token") {
              setTurns((prev) => {
                const next = [...prev];
                const last = next[next.length - 1];
                if (last?.role === "assistant") {
                  next[next.length - 1] = { ...last, content: last.content + event.value, sources, demo };
                }
                return next;
              });
            } else if (event.type === "error") {
              setTurns((prev) => [...prev, { role: "assistant", content: `提示：${event.message}` }]);
            } else if (event.type === "done") {
              setLoading(false);
            }
          }
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          if (err instanceof TypeError) {
            await runLocalDemo(text);
          } else {
            setTurns((prev) => [
              ...prev,
              { role: "assistant", content: `出错了：${(err as Error).message}。请稍后重试。` },
            ]);
          }
        }
      } finally {
        setLoading(false);
      }
    },
    [input, loading, turns, runLocalDemo],
  );

  useEffect(() => {
    if (!autoQuery || sentInitial.current) return;
    sentInitial.current = true;
    const t = setTimeout(() => send(autoQuery), 350);
    return () => clearTimeout(t);
  }, [autoQuery, send]);

  async function analyze() {
    if (jd.trim().length < 30) {
      setMatchError("JD 太短了，至少粘贴 30 个字符。");
      return;
    }
    setMatchError("");
    setMatchLoading(true);
    setMatch(null);
    try {
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd }),
      });
      if (res.status === 404 || res.status === 405 || res.status === 501) {
        setMatch(buildDemoMatch(jd));
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "分析失败");
      setMatch(data);
    } catch (err) {
      if (err instanceof TypeError) {
        setMatch(buildDemoMatch(jd));
      } else {
        setMatchError((err as Error).message);
      }
    } finally {
      setMatchLoading(false);
    }
  }

  const demoMode = status ? !status.configured : false;

  return (
    <div className="ask-grid">
      <div className="ask-side">
        <span className="kicker">INTERACTIVE RESUME</span>
        <h1 style={{ marginTop: 16 }}>
          ASK
          <br />
          ME<span>.</span>
        </h1>
        <p className="ask-side__lead">别只看简历。直接问。</p>
        <p className="ask-side__note">
          基于站内知识库回答，带资料引用；可以多轮追问。也可以切到 JD 模式，粘贴岗位描述看匹配分析与能力缺口。
        </p>

        <div className="mode-switch" role="group" aria-label="模式切换">
          <button type="button" className={mode === "chat" ? "is-on" : ""} onClick={() => setMode("chat")}>
            数字分身问答
          </button>
          <button type="button" className={mode === "jd" ? "is-on" : ""} onClick={() => setMode("jd")}>
            JD 匹配分析
          </button>
        </div>

        {mode === "chat" && (
          <div className="suggestions">
            {SUGGESTIONS.map((q) => (
              <button key={q} type="button" className="suggestion" onClick={() => send(q)} disabled={loading}>
                {q}
                <span>↗</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === "chat" ? (
        <div className="ask-panel">
          <div className="ask-panel__bar">
            <span>✳ SHIYUAN AI / 数字分身</span>
            <span className={`status-dot ${demoMode ? "is-demo" : ""}`}>
              <i />
              {status ? (demoMode ? "演示模式 · 未配置模型" : `${status.provider} · ${status.model}`) : "检测中"}
            </span>
          </div>
          <div className="chat-log" ref={logRef} aria-live="polite">
            {turns.map((t, i) => (
              <div key={i} className={`msg ${t.role === "user" ? "msg--user" : "msg--ai"}`}>
                {t.role === "assistant" ? <RichText text={t.content} /> : t.content}
                {t.role === "assistant" && t.sources && t.sources.length > 0 && (
                  <div className="sources">
                    {t.sources.map((s, si) => (
                      <a className="source-card" key={s.id} href={s.href}>
                        <b>
                          [{si + 1}] {s.type}
                        </b>
                        <span>{s.title}</span>
                      </a>
                    ))}
                  </div>
                )}
                {loading && i === turns.length - 1 && t.role === "assistant" && t.content === "" && (
                  <span style={{ opacity: 0.5 }}>正在检索站内资料…</span>
                )}
              </div>
            ))}
          </div>
          <div className="composer">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="问她一个具体问题，比如：知识图谱项目最难的决定是什么？"
              rows={2}
              maxLength={4000}
              aria-label="输入问题"
            />
            <button type="button" className="btn" onClick={() => send()} disabled={loading || !input.trim()}>
              {loading ? "回答中…" : "发送 ↗"}
            </button>
          </div>
          <p className="chat-hint">
            {demoMode
              ? "当前为演示模式：未检测到模型密钥，回答由站内检索生成。配置 LLM_API_KEY 后即为真实大模型回答，密钥只保存在服务端。"
              : "回答由服务端调用大模型生成，只依据站内资料；点击引用卡片可跳转到对应项目或页面。"}
          </p>
        </div>
      ) : (
        <div className="ask-panel">
          <div className="ask-panel__bar">
            <span>✳ JD MATCH / 岗位匹配</span>
            <button
              type="button"
              className="arrow-link"
              style={{ background: "none", border: 0, borderBottom: "2px solid currentColor", fontSize: 10 }}
              onClick={() => setJd(SAMPLE_JD)}
            >
              填入示例 JD
            </button>
          </div>
          <div className="jd-form">
            <label htmlFor="jd" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }}>
              粘贴岗位 JD
            </label>
            <textarea
              id="jd"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="把招聘 JD 粘贴到这里，越完整越好：职责、要求、加分项。"
              maxLength={12000}
            />
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <button type="button" className="btn" onClick={analyze} disabled={matchLoading}>
                {matchLoading ? "分析中…" : "分析匹配度 ↗"}
              </button>
              <span style={{ fontSize: 10, opacity: 0.55 }}>
                {jd.length} / 12000 字符 · 只基于真实经历，不编造
              </span>
            </div>
            {matchError && <p style={{ fontSize: 12, color: "var(--orange)" }}>{matchError}</p>}
          </div>

          {match && (
            <div className="jd-result">
              {match.demo ? (
                <div className="jd-block jd-demo-note">
                  <h3>演示模式说明</h3>
                  <p>
                    线上静态版没有配置模型密钥：这里只按关键词把 JD 与站内证据做对照，不生成匹配分，也不作录用判断。下方仅保留可核对的匹配证据、能力缺口与建议追问。
                  </p>
                </div>
              ) : (
                <>
                  <div className="jd-score">
                    <b>{match.score}</b>
                    <p>
                      {match.verdict}
                      <br />
                      <span style={{ fontSize: 10, opacity: 0.55 }}>
                        {match.demo ? "演示模式 · 关键词匹配" : "模型分析 · 依据站内证据"}
                      </span>
                    </p>
                  </div>

                  <div className="jd-block">
                    <h3>分维度评估</h3>
                    {match.dimensions.map((d) => (
                      <div className="dim-row" key={d.name}>
                        <span>{d.name}</span>
                        <div className="bar-track">
                          <div
                            className={`bar-fill ${d.score >= 75 ? "" : "bar-fill--yellow"}`}
                            style={{ width: `${d.score}%` }}
                          />
                        </div>
                        <b>{d.score}</b>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div className="jd-block">
                <h3>匹配证据</h3>
                <ul>
                  {match.strengths.map((s) => (
                    <li key={s.point}>
                      {s.point}
                      <em>{s.evidence}</em>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="jd-block gaps">
                <h3>尚未覆盖 / 需要确认</h3>
                <ul>
                  {match.gaps.map((g) => (
                    <li key={g.point}>
                      {g.point}
                      <em>{g.suggestion}</em>
                    </li>
                  ))}
                </ul>
              </div>

              {match.questions.length > 0 && (
                <div className="jd-block">
                  <h3>建议追问</h3>
                  <ul>
                    {match.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="jd-disclaimer">
                匹配分不是录用概率，只是「现有证据与 JD 要求的重合程度」。缺口部分是刻意保留的：没有证据就不算覆盖。
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
