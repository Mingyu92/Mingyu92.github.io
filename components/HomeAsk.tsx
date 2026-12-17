"use client";

import Link from "next/link";
import { useState } from "react";

const PRESETS = [
  {
    q: "她做过什么 Agent 产品实践？",
    a: (
      <>
        她把材料知识图谱整理成 4 类只读调用形态接进科研 Agent，把输入输出、拒答与失败状态写成产品边界，并跑过
        浏览器 → Gateway → KG 的真实联调。她也把「模型放宽条件、把截断结果说成 Top 5」这类失败当成产品问题，要求发布前做约束校验。
        <br />
        <Link href="/works/knowledge-graph#agent" className="arrow-link" style={{ marginTop: 12 }}>
          看 Agent 产品设计 ↗
        </Link>
      </>
    ),
  },
  {
    q: "她怎么判断一个 AI 方案是否有效？",
    a: (
      <>
        先定尺子，再报数。知识图谱项目用 1,995 题冻结测试、消融和 320 题公平对照，分开报检索命中、约束满足、给定计划执行和端到端准确率；合规项目自建 126 条主集 + 29
        条改述集，发现规则高分来自同源构造后主动作废，并把 Bad Case 归因到对应层。
        <br />
        <Link href="/works/knowledge-graph#eval" className="arrow-link" style={{ marginTop: 12 }}>
          看评测与策略 ↗
        </Link>
      </>
    ),
  },
  {
    q: "为什么适合做 Agent 产品 / AI 产品策略？",
    a: (
      <>
        两个 0→1 项目分别对应 Agent 工具/证据链和 B 端审核策略：材料知识图谱 2,725 篇论文、18,539 条可溯源事实，并完成本地科研 Agent 工具接入；金融合规依据公开法规归纳出 7 类可判定事项，离线混合链路 F1 首跑 0.964 / 复跑 0.958。软件工程本科 + 985 电子信息硕士 + ACM 竞赛背景，让她能自己写代码验证方案。
        <br />
        <Link href="/works" className="arrow-link" style={{ marginTop: 12 }}>
          读两个完整案例 ↗
        </Link>
      </>
    ),
  },
];

export default function HomeAsk() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="chat-mock">
      <div className="chat-mock__bar">
        <span>✳ SHIYUAN AI / 数字分身</span>
        <span style={{ opacity: 0.5 }}>PRESET · 预设</span>
      </div>
      {PRESETS.map((p, i) => (
        <button key={p.q} type="button" className="chat-mock__q" onClick={() => setActive(i)}>
          {p.q} <span style={{ opacity: 0.45 }}>↗</span>
        </button>
      ))}
      <div className="chat-mock__a" aria-live="polite">
        {active === null ? (
          <>
            点一个问题，先看一段回答。
            <br />
            <span style={{ opacity: 0.55, fontSize: 12 }}>
              完整版会根据问题检索站内内容，回答里会附上项目、经历和作品入口。
            </span>
          </>
        ) : (
          <>
            {PRESETS[active].a}
            <div style={{ marginTop: 12 }}>
              <span className="tag">内容来自站内</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
