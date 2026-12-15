import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CompareChart, ConfidenceChart, EvidenceRing, F1Chart, ParaphraseChart } from "@/components/CaseCharts";
import { getProject, projects } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "项目" };
  return {
    title: project.title,
    description: project.summary.slice(0, 150),
  };
}

export default async function CasePage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
  const charts = project.charts as Record<string, any>;
  const flow = project.flow as { title: string; steps: { no: string; title: string; text: string }[]; note: string };

  return (
    <div className={`case-study case-study--${project.theme}`}>
      <section className={`case-hero case-hero--${project.theme}`}>
        <div className="wrap">
          <div className="case-hero__crumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <Link href="/works">WORK</Link>
            <span>/</span>
            <span>{project.index}</span>
          </div>
          <span className="kicker case-hero__kicker">{project.kicker}</span>
          <h1 className="case-hero__title">{project.title}</h1>
          <p className="case-hero__sub">{project.headline}</p>
          <p className="case-hero__summary">{project.summary}</p>
          <div className="case-hero__meta">
            <div>
              <b>ROLE</b>
              {project.role}
            </div>
            <div>
              <b>ORG</b>
              {project.org}
            </div>
            <div>
              <b>PERIOD</b>
              {project.period}
            </div>
          </div>

          <div className="case-stats">
            {project.stats.map((s) => (
              <div className="case-stat-tile" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
                <em>{s.note}</em>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">01 / CONTEXT</span>
            <h2 style={{ marginTop: 12 }}>问题在哪</h2>
            <p>WHY IT MATTERED</p>
          </div>
          <div className="context-list">
            {project.context.map((c, i) => (
              <Reveal key={c} delay={(i % 3) as 0 | 1 | 2}>
                <div className="context-item">
                  <span>0{i + 1}</span>
                  <p>{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">02 / DECISIONS</span>
            <h2 style={{ marginTop: 12 }}>关键决策</h2>
            <p>TRADE-OFFS &amp; WHY</p>
          </div>
          <div className="decisions">
            {project.decisions.map((d, i) => (
              <Reveal key={d.no} delay={(i % 3) as 0 | 1 | 2}>
                <article className="decision">
                  <span className="decision__no">{d.no}</span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.body}</p>
                    <span className="lesson">→ {d.lesson}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">03 / PIPELINE</span>
            <h2 style={{ marginTop: 12 }}>{flow.title}</h2>
            <p>HOW IT RUNS</p>
          </div>
          <Reveal>
            <div className={`flow ${flow.steps.length === 3 ? "flow--3" : ""}`}>
              {flow.steps.map((s) => (
                <div className="flow-step" key={s.no}>
                  <span className="flow-step__no">STEP {s.no}</span>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              ))}
              <p className="flow-note">{flow.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">04 / EVIDENCE</span>
            <h2 style={{ marginTop: 12 }}>数据说话</h2>
            <p>MEASURED, NOT ESTIMATED</p>
          </div>
          <div className="charts-grid">
            {slug === "knowledge-graph" && charts.coverage && (
              <>
                <Reveal>
                  <CompareChart
                    title={charts.coverage.title}
                    before={charts.coverage.before}
                    after={charts.coverage.after}
                    unit={charts.coverage.unit}
                    note={charts.coverage.note}
                  />
                </Reveal>
                <Reveal delay={1}>
                  <CompareChart
                    title={charts.facts.title}
                    before={charts.facts.before}
                    after={charts.facts.after}
                    unit={charts.facts.unit}
                    note={charts.facts.note}
                  />
                </Reveal>
                <Reveal>
                  <CompareChart
                    title={charts.zero.title}
                    before={charts.zero.before}
                    after={charts.zero.after}
                    unit={charts.zero.unit}
                    note={charts.zero.note}
                    beforeLabel="改造前"
                    afterLabel="改造后"
                  />
                </Reveal>
                <Reveal delay={1}>
                  <EvidenceRing value={charts.evidence.value} note={charts.evidence.note} />
                </Reveal>
              </>
            )}
            {slug === "compliance" && charts.f1 && (
              <>
                <Reveal>
                  <F1Chart title={charts.f1.title} data={charts.f1.data} note={charts.f1.note} />
                </Reveal>
                <Reveal>
                  <ParaphraseChart
                    title={charts.paraphrase.title}
                    groups={charts.paraphrase.groups}
                    note={charts.paraphrase.note}
                  />
                </Reveal>
                <Reveal>
                  <ConfidenceChart
                    title={charts.confidence.title}
                    buckets={charts.confidence.buckets}
                    auroc={charts.confidence.auroc}
                    note={charts.confidence.note}
                  />
                </Reveal>
                <Reveal delay={1}>
                  <div className="chart-card">
                    <div className="chart-card__head">
                      <h3>调用失败时，默认放行还是拦下？</h3>
                      <span className="tag tag--orange">FAIL-CLOSED</span>
                    </div>
                    <div className="compare">
                      <div className="compare__row">
                        <span>fail-open</span>
                        <div className="bar-track">
                          <div className="bar-fill bar-fill--yellow" style={{ width: "64%" }} />
                        </div>
                        <span className="compare__val">32.1%</span>
                      </div>
                      <div className="compare__row">
                        <span>fail-closed</span>
                        <div className="bar-track">
                          <div className="bar-fill bar-fill--ink" style={{ width: "31%" }} />
                        </div>
                        <span className="compare__val">15.5%</span>
                      </div>
                    </div>
                    <p className="chart-card__note">并发过高时 22/126 次调用失败；柱高表示未复核漏检率。合规场景选择拦下。</p>
                  </div>
                </Reveal>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">05 / OUTCOMES</span>
            <h2 style={{ marginTop: 12 }}>改变了什么</h2>
            <p>WHAT SHIPPED</p>
          </div>
          <div className="outcomes">
            {project.outcomes.map((o, i) => (
              <Reveal key={o.title} delay={(i % 3) as 0 | 1 | 2}>
                <article className="outcome">
                  <span>0{i + 1}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">06 / LIMITS</span>
            <h2 style={{ marginTop: 12 }}>没解决什么</h2>
            <p>HONEST BOUNDARIES</p>
          </div>
          <div className="boundary-list">
            {project.boundaries.map((b) => (
              <div className="boundary-item" key={b}>
                <span>✕</span>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">07 / STACK</span>
            <h2 style={{ marginTop: 12 }}>工具与材料</h2>
            <p>BUILT WITH</p>
          </div>
          <div>
            <div className="stack-row">
              {project.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="gallery" style={{ marginTop: 24 }}>
              {project.gallery.map((g: { type?: string; label: string; note: string; src?: string }) => (
                <div key={g.label}>
                  {g.src ? (
                    <img src={g.src} alt={g.label} style={{ border: "var(--line)" }} />
                  ) : (
                    <div className="shot-placeholder">
                      <b>{g.label}</b>
                      <span>{g.note}</span>
                      <span style={{ opacity: 0.35 }}>截图位 · 待导入</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              {project.links.map((l) => (
                <Link href={l.href} className="btn btn--sm" key={l.label}>
                  {l.label} ↗
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="next-case">
          <div>
            <span className="next-case__label">NEXT CASE / {next.index}</span>
            <h2>{next.title}</h2>
          </div>
          <Link href={`/works/${next.slug}`} className="btn btn--ink">
            继续阅读 ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
