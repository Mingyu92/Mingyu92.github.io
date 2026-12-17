import type { Metadata } from "next";
import Link from "next/link";
import LabShowcase from "@/components/LabShowcase";
import { lab } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI LAB",
  description: "按产品设计与开发、Skill 创作、Agent 与自动化、AI × 专业场景四个维度整理的 AI 实践：16 件作品、10 个自研 Skill，区分功能型/辅助型 Skill 与 AI 功能型/AI 辅助开发。",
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
          <p className="lab-hero__note">{lab.heroNote}</p>
        </div>
      </section>

      <div className="wrap">
        <LabShowcase dimensions={lab.dimensions} />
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
              这些作品的共同点不是「用了什么模型」，而是：先定义问题与验收标准，再决定让 AI 做哪一段，最后检查它有没有真的解决问题。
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
