import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "核心项目",
  description: "材料知识图谱与智能检索、金融营销文案智能审核：产品定位与用户需求、产品方案、关键产品决策、真实产品展示、成果与后续迭代。",
};

export default function WorksPage() {
  return (
    <div className="works-page">
      <section className="works-page__head">
        <div className="wrap">
          <span className="kicker">SELECTED WORK / 核心项目</span>
          <h1 className="works-page__title" style={{ marginTop: 20 }}>
            WORK<span>.</span>
          </h1>
          <p className="works-page__intro">
            <span>
              两个项目，同一套产品方法：先定义用户与需求，再定可验收的口径和方案，用数据验证，并如实说明边界。
              <br />
              下面按「用户需求 — 产品方案 — 关键决策 — 产品展示 — 成果 — 后续迭代」展开。
            </span>
            <span style={{ opacity: 0.55, fontFamily: "var(--sans)", fontSize: 11, letterSpacing: ".08em" }}>
              02 CASES / 2025—2026
            </span>
          </p>
        </div>
      </section>

      <div className="wrap">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) as 0 | 1}>
            <article className="case-card">
              <span className="case-card__no">{p.index}</span>
              <div>
                <span className="kicker" style={{ marginBottom: 14 }}>
                  {p.kicker}
                </span>
                <h2>{p.title}</h2>
                <p className="case-card__sub">{p.subtitle}</p>
                <div className="case-card__tags">
                  {p.stack.slice(0, 5).map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="case-card__stats">
                {p.stats.slice(0, 4).map((s) => (
                  <div className="case-stat" key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <div className="case-card__cta">
                <Link href={`/works/${p.slug}`} className="btn">
                  阅读案例 ↗
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="wrap" style={{ paddingBlock: 56 }}>
        <Reveal>
          <div
            style={{
              border: "1px solid #3a3a3a",
              padding: "28px 24px",
              display: "flex",
              justifyContent: "space-between",
              gap: 20,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <div>
              <span className="kicker">MORE EXPERIMENTS</span>
              <p style={{ marginTop: 10, fontSize: 14, opacity: 0.7 }}>
                AI 实验室里还有四个维度、16 件作品与 10 个自研 Skill。
              </p>
            </div>
            <Link href="/lab" className="btn">
              进 AI LAB ↗
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
