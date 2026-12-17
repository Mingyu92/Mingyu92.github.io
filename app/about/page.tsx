import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { about, site, lab } from "@/lib/content";

export const metadata: Metadata = {
  title: "关于我",
  description:
    "喻诗媛：技术型 AI 产品经理，主攻 Agent 产品与 AI 产品策略。中南大学电子信息硕士（2028 届），软件工程本科，ACM/ICPC 中国西北省赛金牌；两个 0→1 AI 案例与近四年算法竞赛教学经历。",
};

const practiceCases = about.practiceIds
  .map((id: string) => lab.cases.find((c) => c.id === id))
  .filter((c): c is (typeof lab.cases)[number] => Boolean(c));

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap about-hero__grid">
          <Reveal>
            <span className="kicker">{about.kicker}</span>
            <h1 className="about-hero__title" style={{ marginTop: 18 }}>
              ABOUT
              <br />
              <span className="box">ME</span>
              <span className="outline">.</span>
            </h1>
            <p className="about-hero__lead">{about.headline}</p>
          </Reveal>
          <Reveal delay={1}>
            <figure className="portrait">
              <span className="portrait__tape" aria-hidden="true" />
              <img src={about.photo.src} alt={about.photo.alt} width={998} height={1331} />
              <figcaption>{about.photo.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 01 个人介绍 */}
      <section className="section bio">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">01 / 个人介绍 · ABOUT ME</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  INTRO<span className="dot">.</span>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="bio__grid">
            <Reveal>
              <p className="bio__lead">
                {about.bioLead[0]}
                <br />
                <em>{about.bioLead[1]}</em>
              </p>
            </Reveal>
            <Reveal delay={1}>
              <div className="bio__body">
                <p className="bio__intro">{about.lead}</p>
                {about.paragraphs.map((p: string) => (
                  <p key={p.slice(0, 12)}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02 教育经历 */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">02 / 教育经历 · EDUCATION</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  EDU
                  <br />
                  CATION<span className="dot">.</span>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="edu-grid">
            {about.education.map((edu: (typeof about.education)[number], i: number) => (
              <Reveal key={edu.school} delay={(i % 3) as 0 | 1}>
                <article className="edu-card">
                  <div className="edu-card__top">
                    <h3>{edu.school}</h3>
                    <span className="period">{edu.period}</span>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>{edu.degree}</p>
                  <ul>
                    {edu.points.map((p: string) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="edu-card__tags">
                    {edu.tags.map((t: string) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 工作经历 */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">03 / 工作经历 · EXPERIENCE</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  TEACH
                  <br />
                  ING<span className="dot">.</span>
                </h2>
              </div>
              <p style={{ maxWidth: "28em", fontSize: 13, opacity: 0.7, lineHeight: 1.85 }}>
                从本科期间至今，持续从事 C++ 编程与算法竞赛教学，近四年，累计指导约 200 名学生（个人估算，尚未完整统计）。
              </p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <p className="about-note">{about.work.summary}</p>
          </Reveal>

          <div className="timeline" style={{ marginTop: 30 }}>
            {about.work.entries.map((item: (typeof about.work.entries)[number], i: number) => (
              <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2}>
                <div className="tl-item">
                  <span className="tl-item__year">{item.year}</span>
                  <div>
                    <span className="tl-item__kind">{item.kind}</span>
                    <h3>{item.title}</h3>
                    <p className="tl-item__sub">{item.sub}</p>
                  </div>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="edu-grid" style={{ marginTop: 34 }}>
            {about.work.details.map((d: (typeof about.work.details)[number], i: number) => (
              <Reveal key={d.title} delay={(i % 3) as 0 | 1}>
                <article className="edu-card">
                  <div className="edu-card__top">
                    <h3 style={{ fontSize: "clamp(19px, 2vw, 26px)" }}>{d.title}</h3>
                  </div>
                  <ul>
                    {d.items.map((t: string) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="tool-row">
            {about.work.tags.map((t: string) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 04 科研经历 */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">04 / 科研经历 · RESEARCH</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  RESE
                  <br />
                  ARCH<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/works" className="arrow-link">
                看完整项目案例 ↗
              </Link>
            </div>
          </Reveal>
          <div className="timeline">
            {about.research.map((item: (typeof about.research)[number], i: number) => (
              <Reveal key={item.title} delay={(i % 3) as 0 | 1 | 2}>
                <div className="tl-item">
                  <span className="tl-item__year">{item.year}</span>
                  <div>
                    <span className="tl-item__kind">{item.kind}</span>
                    <h3>{item.title}</h3>
                    <p className="tl-item__sub">{item.sub}</p>
                  </div>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 技术与产品能力 */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">05 / 技术与产品能力 · SKILLS</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  WHAT I
                  <br />
                  CAN DO<span className="dot">.</span>
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="traits-grid">
            {about.skills.map((t: (typeof about.skills)[number], i: number) => (
              <Reveal key={t.title} delay={(i % 3) as 0 | 1 | 2}>
                <article className="trait">
                  <span className="tag">{t.tag}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="tool-row">
            {about.toolTags.map((t: string) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 06 AI 探索与实践 */}
      <section className="section now-band">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">06 / AI 探索与实践 · AI IN PRACTICE</span>
                <h2 className="section-title" style={{ marginTop: 16, color: "var(--cream)" }}>
                  AI IN
                  <br />
                  PRACTICE<span style={{ color: "var(--yellow)" }}>.</span>
                </h2>
              </div>
              <Link href="/lab" className="arrow-link" style={{ color: "var(--cream)" }}>
                全部 AI 实践 ↗
              </Link>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <p style={{ maxWidth: "44em", opacity: 0.75, marginBottom: 26, fontSize: 14, lineHeight: 1.85 }}>
              {about.practiceIntro}
            </p>
          </Reveal>
          <div className="lab-rows">
            {practiceCases.map((c, i) => (
              <Reveal key={c.id} delay={(i % 3) as 0 | 1 | 2}>
                <Link className="lab-row" href={`/lab#${c.id}`}>
                  <span className="lab-row__no">PRACTICE / {c.no}</span>
                  <h3>{c.title}</h3>
                  <p>{c.homeLine ?? c.oneLine}</p>
                  <span className="lab-row__arrow">↗</span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 34, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/contact" className="btn">
              联系我 ↗
            </Link>
            <span style={{ fontSize: 12, opacity: 0.6 }}>
              {site.availability} · {site.location}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
