import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { CompareChart, ConfidenceChart, F1Chart, ParaphraseChart } from "@/components/CaseCharts";
import ProjectShowcase from "@/components/ProjectShowcase";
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

  const p = project as any;
  const next = projects[(projects.findIndex((x) => x.slug === slug) + 1) % projects.length];
  const charts = (p.charts ?? {}) as Record<string, any>;
  const positioning = p.positioning;
  const solution = p.solution;
  const metricGroups: {
    type: string;
    tone: string;
    note?: string;
    items: { name: string; value: string; note?: string }[];
  }[] = p.metricGroups ?? [];

  return (
    <div className={`case-study case-study--${p.theme}`}>
      <section className={`case-hero case-hero--${p.theme}`}>
        <div className="wrap">
          <div className="case-hero__crumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <Link href="/works">WORK</Link>
            <span>/</span>
            <span>{p.index}</span>
          </div>
          <span className="kicker case-hero__kicker">{p.kicker}</span>
          <h1 className="case-hero__title">{p.title}</h1>
          <p className="case-hero__sub">{p.headline}</p>
          <p className="case-hero__summary">{p.summary}</p>
          <div className="case-hero__meta">
            <div>
              <b>ROLE</b>
              {p.role}
            </div>
            <div>
              <b>ORG</b>
              {p.org}
            </div>
            <div>
              <b>PERIOD</b>
              {p.period}
            </div>
          </div>
          {p.statusTag ? <div className="case-status">{p.statusTag}</div> : null}

          <div className="case-stats">
            {p.stats.map((s: { value: string; label: string; note?: string }) => (
              <div className="case-stat-tile" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
                <em>{s.note}</em>
              </div>
            ))}
          </div>
          {p.dataNote ? <p className="case-hero__note">{p.dataNote}</p> : null}
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">01 / USERS &amp; NEEDS</span>
            <h2 style={{ marginTop: 12 }}>产品定位与用户需求</h2>
            <p>WHO &amp; WHY</p>
          </div>
          <div className="pos-wrap">
            <h3 className="case-subhead">{positioning.title}</h3>
            <div className="user-grid">
              {positioning.users.map((u: { who: string; scene: string; pain: string }, i: number) => (
                <article className="user-card" key={u.who}>
                  <span className="tag">用户 0{i + 1}</span>
                  <h4>{u.who}</h4>
                  <dl>
                    <div>
                      <dt>使用场景</dt>
                      <dd>{u.scene}</dd>
                    </div>
                    <div>
                      <dt>真实痛点</dt>
                      <dd>{u.pain}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            <h3 className="case-subhead">需求拆解：要先解决什么</h3>
            <ul className="need-list">
              {positioning.needs.map((n: string, i: number) => (
                <li key={n}>
                  <span>0{i + 1}</span>
                  <p>{n}</p>
                </li>
              ))}
            </ul>

            <h3 className="case-subhead">{positioning.alternativesTitle}</h3>
            <div className="alt-table" role="table" aria-label="已有做法与不足">
              <div className="alt-table__row alt-table__row--head" role="row">
                <span role="columnheader">已有做法</span>
                <span role="columnheader">怎么做</span>
                <span role="columnheader">不足</span>
              </div>
              {positioning.alternatives.map((a: { name: string; how: string; gap: string }) => (
                <div className="alt-table__row" role="row" key={a.name}>
                  <b role="cell">{a.name}</b>
                  <span role="cell">{a.how}</span>
                  <span role="cell">{a.gap}</span>
                </div>
              ))}
            </div>
            <p className="case-fineprint">{positioning.alternativesNote}</p>
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">02 / PRODUCT SOLUTION</span>
            <h2 style={{ marginTop: 12 }}>产品方案</h2>
            <p>ARCHITECTURE &amp; FLOW</p>
          </div>
          <div>
            <h3 className="case-subhead">{solution.architectureTitle}</h3>
            <div className="arch-stack">
              {solution.architecture.map(
                (layer: { layer: string; name: string; items: string[] }, i: number) => (
                  <Reveal key={layer.name} delay={(i % 3) as 0 | 1 | 2}>
                    <div className="arch-layer">
                      <div className="arch-layer__id">{layer.layer}</div>
                      <div className="arch-layer__name">{layer.name}</div>
                      <ul>
                        {layer.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ),
              )}
            </div>
            {solution.architectureNote ? <p className="case-fineprint">{solution.architectureNote}</p> : null}

            <h3 className="case-subhead" style={{ marginTop: 34 }}>
              {solution.userFlowTitle}
            </h3>
            <Reveal>
              <div className="flow">
                {solution.userFlow.map((s: { no: string; title: string; text: string }) => (
                  <div className="flow-step" key={s.no}>
                    <span className="flow-step__no">STEP {s.no}</span>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <h3 className="case-subhead" style={{ marginTop: 34 }}>
              功能模块
            </h3>
            <div className="module-grid">
              {solution.modules.map((m: { name: string; text: string }) => (
                <article className="module-card" key={m.name}>
                  <h4>{m.name}</h4>
                  <p>{m.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">03 / PRODUCT DECISIONS</span>
            <h2 style={{ marginTop: 12 }}>关键产品决策</h2>
            <p>TRADE-OFFS &amp; WHY</p>
          </div>
          <div className="decisions">
            {p.decisions.map((d: { no: string; tag?: string; title: string; body: string; lesson: string }, i: number) => (
              <Reveal key={d.no} delay={(i % 3) as 0 | 1 | 2}>
                <article className="decision">
                  <span className="decision__no">{d.no}</span>
                  <div>
                    {d.tag ? <span className="decision__tag">{d.tag}</span> : null}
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
            <span className="kicker">04 / PRODUCT SHOWCASE</span>
            <h2 style={{ marginTop: 12 }}>真实产品展示</h2>
            <p>WHAT IT LOOKS LIKE</p>
          </div>
          <div>
            <ProjectShowcase slug={slug} />
          </div>
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">05 / OUTCOMES</span>
            <h2 style={{ marginTop: 12 }}>产品成果</h2>
            <p>WHAT SHIPPED</p>
          </div>
          <div>
            <div className="outcomes">
              {p.outcomes.map((o: { title: string; text: string }, i: number) => (
                <Reveal key={o.title} delay={(i % 3) as 0 | 1 | 2}>
                  <article className="outcome">
                    <span>0{i + 1}</span>
                    <h3>{o.title}</h3>
                    <p>{o.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <h3 className="case-subhead" style={{ marginTop: 34 }}>
              {p.metricsTitle}
            </h3>
            {p.metricsNote ? <p className="case-fineprint">{p.metricsNote}</p> : null}
            <div className="metric-groups">
              {metricGroups.map((g) => (
                <div className={`metric-group metric-group--${g.tone}`} key={g.type}>
                  <header>
                    <b>{g.type}</b>
                    {g.note ? <span>{g.note}</span> : null}
                  </header>
                  <div className={`metric-items metric-items--${Math.min(g.items.length, 3) === 3 ? 3 : 4}`}>
                    {g.items.map((item) => (
                      <div className="metric-item" key={item.name}>
                        <span>{item.name}</span>
                        <b>{item.value}</b>
                        <em>{item.note}</em>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="charts-grid" style={{ marginTop: 26 }}>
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
                      title={charts.zero.title}
                      before={charts.zero.before}
                      after={charts.zero.after}
                      unit={charts.zero.unit}
                      note={charts.zero.note}
                      beforeLabel="改造前"
                      afterLabel="改造后"
                    />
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
        </div>
      </section>

      <section className="case-section">
        <div className="wrap case-grid">
          <div className="case-label">
            <span className="kicker">06 / NEXT</span>
            <h2 style={{ marginTop: 12 }}>后续迭代</h2>
            <p>WHAT&apos;S NEXT</p>
          </div>
          <ul className="next-list">
            {p.iterations.map((it: string) => (
              <li key={it}>
                <span>→</span>
                <p>{it}</p>
              </li>
            ))}
          </ul>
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
              {p.stack.map((s: string) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              {p.links.map((l: { label: string; href: string }) => (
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
