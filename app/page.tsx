import Link from "next/link";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import HomeAsk from "@/components/HomeAsk";
import { site, about, projects, lab, honors } from "@/lib/content";
import type { LabDimension, LabItem } from "@/lib/types";

const featuredLab = ["this-site", "personality", "skill-job", "feishu", "slides-engine", "cspj"];
const featuredHonorIds = ["H-24", "H-09", "H-15", "H-23"];

const labIndex = new Map<string, { item: LabItem; dimension: LabDimension }>();
for (const dimension of lab.dimensions) {
  for (const item of dimension.items) {
    labIndex.set(item.id, { item, dimension });
  }
}

const HONOR_SHORT: Record<string, string> = {
  "H-24": "ICPC 中国西北省赛 金牌",
  "H-09": "CCPC 女生专场 银奖（重庆）",
  "H-15": "第十四届蓝桥杯 全国三等奖",
  "H-23": "国家励志奖学金",
};

const experience = [
  {
    year: "2025.09 — 至今",
    title: "中南大学 · 电子信息硕士",
    text: "方向：材料知识图谱与大模型应用。负责 TMMD-KG 项目的抽取链路、质量门禁与检索评测。",
  },
  {
    year: "本科至今",
    title: "算法竞赛教学（近四年）",
    text: "C++ 算法主讲 / CSP-J 普及组主讲 / 集训老师，曾任职北京小盒科技、深圳码音教育、上海稚力堡教育等机构，累计指导约 200 名学生（个人估算）。",
  },
  {
    year: "2021 — 2025",
    title: "广西师范大学 · 软件工程本科",
    text: "学院推免第一，保研至中南大学；ACM 算法竞赛校队主力，ICPC 中国西北省赛金牌、CCPC 女生专场银奖。",
  },
  {
    year: "2023 — 2024",
    title: "科研与论文",
    text: "IEEE Internet of Things Journal（SCI 一区 TOP）第一作者；申请发明专利 2 项、登记软件著作权 1 项。",
  },
  {
    year: "2025 — 2026",
    title: "AI 项目与产品",
    text: "材料知识图谱与智能检索（2,725 篇论文 / 18,539 条可溯源事实）；金融营销文案智能审核（离线评测混合链路 F1 0.964）。",
  },
];

export default function HomePage() {
  const records = honors.records;
  const competitionCount = records.filter((r) => r.category === "competition").length;
  const researchCount = records.filter((r) => r.category === "research").length;
  const labCases = featuredLab
    .map((id) => labIndex.get(id))
    .filter((entry): entry is { item: LabItem; dimension: LabDimension } => Boolean(entry));
  const featuredHonors = featuredHonorIds
    .map((id) => records.find((r) => r.id === id))
    .filter((r): r is (typeof records)[number] => Boolean(r));

  return (
    <>
      <section className="hero">
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__orb" aria-hidden="true" />
        <div className="wrap hero__inner">
          <div className="hero__top">
            <span className="kicker">AI PRODUCT MANAGER / AI BUILDER</span>
            <span className="hero__status">
              <i />
              {site.status}
            </span>
          </div>

          <h1 className="hero__title">
            <span className="line">SHI</span>
            <span className="line accent">
              YUAN<span className="slash">.</span>
            </span>
          </h1>

          <div className="hero__stamp" aria-hidden="true">
            AI ×
            <br />
            HUMAN
            <br />
            ✳
            <small>2026 / 长沙</small>
          </div>

          <div className="hero__bottom">
            <div>
              <p className="hero__lede">
                我是喻诗媛。
                <br />
                用 AI，把想法<em>变成现实</em>。
              </p>
              <p className="hero__intro">
                中南大学电子信息硕士（2028 届），软件工程本科，ACM 算法竞赛出身，拥有近四年算法竞赛教学经验。
                热衷于探索 AI 的实际应用，喜欢从科研、教学和生活中发现问题，设计解决方案，并亲手将想法做成产品。
              </p>
              <div className="hero__actions">
                <Link href="#products" className="btn">
                  看我的作品 ↘
                </Link>
                <Link href="/about" className="btn btn--ghost" style={{ color: "#fff", borderColor: "#fff" }}>
                  关于我 ↗
                </Link>
                <Link href="/resume" className="btn btn--ghost" style={{ color: "#fff", borderColor: "#fff" }}>
                  快速看简历 ↗
                </Link>
              </div>
            </div>
            <div className="hero__meta">
              <b>POSITIONING</b>
              技术型 AI 产品经理 · AI Builder
              <br />
              中南大学电子信息硕士 · 2028 届
              <br />
              {site.availability}
            </div>
          </div>
        </div>
        <span className="hero__side" aria-hidden="true">
          BOLD BY DEFAULT · NOT A TEMPLATE · SHIYUAN 2026
        </span>
      </section>

      <Marquee items={site.marquee} />

      <section className="section" id="products">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">01 / SELECTED AI WORK</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  精选 AI 实践
                  <br />
                  AI WORK<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/lab" className="arrow-link">
                全部 AI 实践 ↗
              </Link>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <p className="section-note">
              从自研 Skill 到每天在用的产品与自动化：有的作品运行时本身调用 AI，有的用 AI 辅助开发、运行时不带 AI。按产品设计、Skill 创作、Agent 自动化、科研与教学四类整理。
            </p>
          </Reveal>
          <div className="product-grid">
            {labCases.map(({ item, dimension }, i) => (
              <Reveal key={item.id} delay={(i % 3) as 0 | 1 | 2}>
                <Link className="product-card" href={`/lab#${item.id}`}>
                  <div className="product-card__top">
                    <span className="tag">{dimension.label}</span>
                    <span className="product-card__status">{item.status}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.homeLine ?? item.oneLine}</p>
                  <div className="product-card__foot">
                    <span className="product-card__tools">
                      {item.kind}
                      {item.tags.length ? ` · ${item.tags.slice(0, 2).join(" / ")}` : ""}
                    </span>
                    <span className="round-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">02 / CORE PROJECTS</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  核心项目
                  <br />
                  PROJECTS<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/works" className="arrow-link">
                全部项目 ↗
              </Link>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="works-hero">
              {projects.map((p) => (
                <article className="works-hero__card" key={p.slug}>
                  <span className="tag">{p.kicker}</span>
                  <div className="num">{p.slug === "knowledge-graph" ? "18,539" : "0.964"}</div>
                  <div>
                    <h3>{p.subtitle}</h3>
                    <p>{p.summary}</p>
                  </div>
                  <div className="works-hero__foot">
                    <span style={{ fontSize: 11, letterSpacing: ".08em", fontWeight: 700 }}>
                      {p.slug === "knowledge-graph" ? "条可溯源事实 · 2,725 篇论文" : "离线评测混合链路 F1 · 126 条评测集"}
                    </span>
                    <Link href={`/works/${p.slug}`} className="round-arrow" aria-label={`阅读${p.title}`}>
                      ↗
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">03 / EXPERIENCE &amp; SKILLS</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  经历与能力
                  <br />
                  BACKGROUND<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/about" className="arrow-link">
                关于我，了解更多 ↗
              </Link>
            </div>
          </Reveal>
          <div className="exp-grid">
            <div>
              <Reveal>
                <h3 className="exp-col__title">经历</h3>
              </Reveal>
              <div className="exp-list">
                {experience.map((e, i) => (
                  <Reveal key={e.title} delay={(i % 3) as 0 | 1 | 2}>
                    <div className="exp-row">
                      <span className="exp-row__year">{e.year}</span>
                      <div>
                        <h4>{e.title}</h4>
                        <p>{e.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div>
              <Reveal delay={1}>
                <h3 className="exp-col__title">我能做什么</h3>
              </Reveal>
              <div className="cap-grid">
                {about.capabilities.map((c, i) => (
                  <Reveal key={c.title} delay={(i % 3) as 0 | 1 | 2}>
                    <article className={`cap-card cap-card--${i % 4}`}>
                      <span className="tag">{c.tag}</span>
                      <h4>{c.title}</h4>
                      <p>{c.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section honor-strip" id="honors">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">04 / SELECTED HONORS</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  精选荣誉
                  <br />
                  HONORS<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/honors" className="arrow-link">
                进荣誉展厅 ↗
              </Link>
            </div>
          </Reveal>
          <div className="honor-featured">
            {featuredHonors.map((r, i) => (
              <Reveal key={r.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <Link href="/honors" className="honor-featured__card">
                  <div className="honor-featured__img">
                    {r.images[0] ? <img src={r.images[0]} alt={HONOR_SHORT[r.id] ?? r.title} loading="lazy" /> : null}
                  </div>
                  <div className="honor-featured__body">
                    <span>{r.date}</span>
                    <h3>{HONOR_SHORT[r.id] ?? r.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={1}>
            <div className="honor-strip__grid">
              <div className="honor-strip__cell">
                <span className="n">{records.length}</span>
                <span className="l">条获奖与成果记录</span>
              </div>
              <div className="honor-strip__cell">
                <span className="n">{competitionCount}</span>
                <span className="l">项竞赛获奖 · ICPC / CCPC / 蓝桥杯等</span>
              </div>
              <div className="honor-strip__cell">
                <span className="n">SCI</span>
                <span className="l">一区 TOP · 第一作者</span>
              </div>
              <div className="honor-strip__cell">
                <span className="n">{researchCount}</span>
                <span className="l">项科研产出 · 论文 / 专利 / 软著</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section ask-teaser" id="ask">
        <div className="wrap ask-teaser__grid">
          <Reveal>
            <span className="kicker">05 / AI 数字分身</span>
            <h2 className="section-title" style={{ marginTop: 16 }}>
              ASK
              <br />
              ME<span style={{ color: "var(--blue)" }}>.</span>
            </h2>
            <h3>想多了解我一点？直接问。</h3>
            <p>
              这是一个接了站内知识库的 AI 数字分身：可以问我的项目、经历和教学，也可以把 JD 粘进去看岗位匹配。回答会引用站内内容，不知道的会直接说不知道。
            </p>
            <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/ask" className="btn btn--ink">
                开始对话 ↗
              </Link>
              <Link href="/ask?mode=jd" className="btn">
                JD 匹配分析
              </Link>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <HomeAsk />
          </Reveal>
        </div>
      </section>

      <section className="section cta" id="contact">
        <div className="wrap">
          <Reveal>
            <span className="kicker">06 / CONTACT</span>
          </Reveal>
          <div className="cta__grid" style={{ marginTop: 24 }}>
            <Reveal>
              <h2 className="cta__title">
                TALK
                <br />
                TO ME.
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="cta__side">
                <div className="cta__row">
                  <span>Email</span>
                  <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                </div>
                <div className="cta__row">
                  <span>Phone</span>
                  <a href={`tel:${site.contact.phone.replace(/-/g, "")}`}>{site.contact.phone}</a>
                </div>
                <div className="cta__row">
                  <span>Status</span>
                  <span>{site.status}</span>
                </div>
                <Link href="/contact" className="btn btn--ink">
                  联系方式与简历 ↗
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
