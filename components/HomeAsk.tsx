"use client";

import Link from "next/link";
import { useState } from "react";

const PRESETS = [
  {
    q: "她做过哪些 AI 产品？",
    a: (
      <>
        课题组的图谱可视化探索页、「一站到底」团队答题页、性格计分表网页版、算法竞赛备课工作流、每天在用的个人工作台，还有这套求职事实库和这个网站。它们大多是她用
        Claude Code 等工具，从设计到上线亲手做出来的。
        <br />
        <Link href="/lab" className="arrow-link" style={{ marginTop: 12 }}>
          看 AI 实践 ↗
        </Link>
      </>
    ),
  },
  {
    q: "她的算法竞赛教学经历？",
    a: (
      <>
        从本科期间开始教 C++ 和算法竞赛，近四年，累计指导约 200 名学生（个人估算）。曾任北京小盒科技、深圳码音教育、上海稚力堡教育等机构的 C++ 算法主讲、CSP-J
        普及组主讲和集训老师，指导多名学生通过 GESP 考级、CSP-J 初赛并进入复赛。
        <br />
        <Link href="/about" className="arrow-link" style={{ marginTop: 12 }}>
          看完整关于我 ↗
        </Link>
      </>
    ),
  },
  {
    q: "为什么适合做 AI 产品经理？",
    a: (
      <>
        她做过两个完整的 AI 项目：材料知识图谱（2,725 篇论文、18,539 条可溯源事实）和金融营销文案审核（混合链路 F1 0.964）。ACM
        竞赛和 Python / C++ 工程能力让她能自己验证和实现想法；近四年的教学让她长期面对真实学生，习惯从对方的问题出发调整方案。
        <br />
        <Link href="/about" className="arrow-link" style={{ marginTop: 12 }}>
          了解她的经历 ↗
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
