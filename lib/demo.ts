import type { KnowledgeChunk, MatchResult } from "./types";
import { tokenize } from "./retrieval";

type Hit = KnowledgeChunk & { score: number };

function sentences(body: string): string[] {
  return body
    .replace(/\n+/g, "\n")
    .split(/(?<=[。！？；])|\n/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 8);
}

function pick(body: string, qTokens: Set<string>, max = 2): string {
  const list = sentences(body);
  const scored = list.map((s) => {
    let score = 0;
    for (const token of tokenize(s)) if (qTokens.has(token)) score += 1;
    return { s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const chosen = scored.filter((x) => x.score > 0).slice(0, max);
  if (chosen.length === 0) return list.slice(0, max).join("");
  return chosen.map((x) => x.s).join("");
}

export function buildDemoAnswer(question: string, hits: Hit[]): string {
  const qTokens = new Set(tokenize(question));
  const head = "（演示模式 · 尚未配置大模型，以下回答由站内知识库检索生成。）";

  if (hits.length === 0) {
    return `${head}\n\n站内资料里没有找到与这个问题直接相关的内容。可以试着问：知识图谱项目最难的决定、合规项目怎么设计评测集、她用过哪些 AI 工具，或者直接粘贴 JD 做匹配分析。`;
  }

  const picked = hits.slice(0, 3).map((h, i) => `- ${pick(h.body, qTokens, 2)} [${i + 1}]`);
  return `${head}\n\n根据站内资料：\n${picked.join("\n")}\n\n想继续追问某个项目、数字口径或取舍，直接接着问即可。`;
}

const KEYWORD_GROUPS: { name: string; words: string[]; evidence: string; base: number; dimension: string }[] = [
  {
    name: "需求与场景",
    words: ["需求", "用户", "场景", "产品设计", "业务", "拆解", "prd", "用户研究"],
    evidence: "知识图谱项目从需求定义做到入库；合规项目把法条拆成 7 类可判定事项。",
    base: 82,
    dimension: "业务与需求",
  },
  {
    name: "AI / 大模型",
    words: ["llm", "大模型", "prompt", "提示词", "rag", "agent", "模型", "aigc", "智能体", "抽取", "检索"],
    evidence: "大模型抽取链路、Prompt A/B（G5 召回 13%→33%）、检索与证据回指。",
    base: 86,
    dimension: "AI 与大模型落地",
  },
  {
    name: "评测与数据",
    words: ["评测", "指标", "数据", "benchmark", "bad case", "质量", "口径", "分析", "sql", "统计"],
    evidence: "自建 1,995 题冻结评测、126 条主评测集与 29 条改述集；混合链路首跑 F1 0.964 / 复跑 0.958；发现并作废同源评测。",
    base: 90,
    dimension: "评测与数据",
  },
  {
    name: "工程实现",
    words: ["python", "工程", "开发", "代码", "技术", "实现", "脚本", "api", "git", "c++"],
    evidence: "Python / C++；写过抽取链路、校验脚本、检索评测与可视化；ICPC 中国西北省赛金牌。",
    base: 84,
    dimension: "工程实现",
  },
  {
    name: "协作沟通",
    words: ["沟通", "协作", "团队", "跨部门", "推进", "汇报", "表达", "文档"],
    evidence: "与研发协作完成本地 Agent 工具接入；用 1,995 题与 126 条评测做效果核对；三场汇报迁到同一讲解引擎。",
    base: 78,
    dimension: "协作与沟通",
  },
  {
    name: "金融/行业",
    words: ["金融", "基金", "理财", "证券", "合规", "风控", "营销", "广告"],
    evidence: "金融营销文案合规审核：7 类口径、四条链路对比、fail-closed 策略。",
    base: 80,
    dimension: "行业经验",
  },
  {
    name: "数据产品",
    words: ["数据产品", "指标体系", "看板", "bi", "报表", "知识图谱", "kg", "结构化"],
    evidence: "六字段事实模型、质量门禁、知识图谱 18,539 条事实。",
    base: 85,
    dimension: "数据产品",
  },
];

export function buildDemoMatch(jd: string): MatchResult {
  const lower = jd.toLowerCase();
  const matched = KEYWORD_GROUPS.filter((g) => g.words.some((w) => lower.includes(w)));
  const hasInternship = /实习|工作经验|年经验|3 年|三年/.test(lower);
  const hasAgent = /agent|智能体|多智能体/.test(lower);
  const hasCoding = /代码|编程|开发|python/.test(lower);

  const dimensions = KEYWORD_GROUPS.filter((g) =>
    ["业务与需求", "AI 与大模型落地", "评测与数据", "工程实现", "协作与沟通", "行业经验"].includes(g.dimension),
  ).map((g) => {
    const hit = matched.some((m) => m.name === g.name);
    return {
      name: g.dimension,
      score: hit ? g.base : Math.max(38, g.base - 26),
      evidence: hit ? g.evidence : "JD 未明确要求，或站内缺少直接证据。",
    };
  });

  const covered = matched.length;
  const raw = 42 + covered * 8 - (hasInternship ? 6 : 0) - (hasAgent ? 3 : 0);
  const score = Math.max(35, Math.min(88, raw));

  const strengths = matched.slice(0, 4).map((g) => ({ point: g.name, evidence: g.evidence }));
  const gaps: MatchResult["gaps"] = [];
  if (hasInternship) {
    gaps.push({ point: "缺少大厂/长期实习经历", suggestion: "用项目深度与可验证数字补位，面试中主动说明。" });
  }
  if (hasAgent) {
    gaps.push({ point: "Agent 编排缺少生产级案例", suggestion: "目前只有工具调用与工作流实践；可在实习中补一条端到端 Agent 项目。" });
  }
  if (!hasCoding) {
    gaps.push({ point: "JD 未强调工程能力，可能更看重业务与增长", suggestion: "确认岗位是否偏运营/增长，避免能力错配。" });
  }
  gaps.push({ point: "大规模线上产品经验有限", suggestion: "明确团队规模、用户量级与上线范围，判断是否满足岗位层级。" });

  return {
    demo: true,
    score,
    verdict: covered >= 3 ? "核心能力有证据，建议进入面试确认项目深度。" : "部分匹配，需确认岗位核心要求。",
    dimensions,
    strengths,
    gaps: gaps.slice(0, 3),
    questions: [
      "知识图谱项目里，你如何判断瓶颈在输入而不是模型？",
      "合规项目为什么要另建改述集，代价是什么？",
      "如果让你从 0 设计一个 LLM 应用的评测，你会先定义什么？",
    ],
  };
}
