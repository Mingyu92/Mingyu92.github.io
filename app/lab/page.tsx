import type { Metadata } from "next";
import Link from "next/link";
import LabGrid from "@/components/LabGrid";
import { lab } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI LAB",
  description: "用 Claude Code、Codex 做出来的真实网站、应用、Skill、Agent、科研与教学工具：问题、判断、结果。",
};

export default function LabPage() {
  return (
    <div className="lab-page">
      <section className="lab-hero">
        <div className="wrap">
          <span className="kicker">EXPERIMENTS / 我的 AI 实验室</span>
          <h1 style={{ marginTop: 20 }}>
            AI LAB<span>✳</span>
          </h1>
          <p className="lab-hero__intro">{lab.intro}</p>
        </div>
      </section>

      <div className="wrap">
        <LabGrid cases={lab.cases} categories={lab.categories} />
      </div>

      <section className="wrap" style={{ paddingBlock: 64 }}>
        <div
          style={{
            border: "1px solid #3a3a3a",
            padding: "28px 24px",
            display: "grid",
            gap: 18,
            gridTemplateColumns: "minmax(0,1fr) auto",
            alignItems: "center",
          }}
        >
          <div>
            <span className="kicker">THE POINT</span>
            <p style={{ marginTop: 10, fontSize: 14, opacity: 0.7, maxWidth: "48em", lineHeight: 1.8 }}>
              这些案例的共同点不是「用了什么模型」，而是：先定义问题与验收标准，再决定让 AI 做哪一段，最后检查它有没有真的解决问题。
              模型会犯错，所以关键位置要留人工复核、对拍或证据回指。
            </p>
          </div>
          <Link href="/ask?q=她如何使用 AI 工具" className="btn">
            问数字分身 ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
