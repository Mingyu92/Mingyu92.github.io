import Link from "next/link";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import HomeAsk from "@/components/HomeAsk";
import { site, about, projects, lab, honors } from "@/lib/content";
import type { LabDimension, LabItem } from "@/lib/types";

const featuredLab = ["feishu", "slides-engine", "job-system", "cspj", "skill-job", "this-site"];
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
    text: "方向：材料知识图谱与大模型应用。负责 TMMD-KG 的需求/方案口径、抽取与检索策略、质量门禁、评测与效果归因，并推动知识服务完成本地 Agent 工具接入。",
  },
  {
    year: "2026.07 起 · 10 月完成评测",
    title: "金融营销文案智能审核 · 个人项目",
    text: "独立完成 7 类可判定口径、规则+大模型+人工链路与离线评测（126 条主集 + 29 条改述集，混合链路 F1 首跑 0.964 / 复跑 0.958）；未接入真实生产。",
  },
  {
    year: "本科至今",
    title: "算法竞赛教学（课余 / 兼职）",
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
];

const fitPillars = [
  {
    no: "01",
    tag: "AGENT PRODUCT",
    title: "把知识服务做成 Agent 能正确调用的工具",
    text: "在课题组只读工具注册表上，梳理科研 Agent 的 4 类调用形态，把输入输出、拒答与失败状态写成产品边界；本地联调走通 浏览器 → Gateway → KG 全链路，也把「模型放宽条件、把截断结果说成 Top 5」当作产品问题处理。",
    proof: "4 类调用形态 · 真实联调 · 工具/答案两层边界",
    href: "/works/knowledge-graph#agent",
    cta: "看 Agent 设计",
  },
  {
    no: "02",
    tag: "AI EVAL & STRATEGY",
    title: "先定尺子，再谈模型行不行",
    text: "1,995 题冻结评测、四组消融、320 题公平对照；合规项目自建 126 + 29 条评测，发现同源高分后主动作废，并把 Bad Case 归因到查询层、抽取层与答案层。",
    proof: "1,995 题评测 · Bad Case 归因 · 效果/成本权衡",
    href: "/works/knowledge-graph#eval",
    cta: "看评测与策略",
  },
  {
    no: "03",
    tag: "VERTICAL AI",
    title: "把领域规则翻译成可判定、可落地的产品",
    text: "材料科研场景处理条件、单位与证据回指；金融合规依据公开法规归纳出 7 类审核事项，设计「规则 + 大模型 + 人工」链路，默认 fail-closed，并如实标注离线评测边界。",
    proof: "材料科研 · 金融合规 · 规则→产品能力",
    href: "/works/compliance",
    cta: "看合规案例",
  },
];

const credentials = [
  { k: "985 硕士", v: "中南大学 · 电子信息（2028 届）" },
  { k: "软件工程本科", v: "广西师范大学 · 学院推免第一" },
  { k: "ICPC 金牌", v: "中国西北省赛金牌 · CCPC 女生专场银奖" },
  { k: "能自己写", v: "Python / C++ / Next.js · AI 编程协作" },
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
            <span className="kicker">TECHNICAL AI PRODUCT MANAGER / AI BUILDER</span>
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
                把 AI 产品从 0 到 1 做出来，
                <br />
                再用评测<em>证明它可信</em>。
              </p>
              <p className="hero__intro">
                中南大学电子信息硕士（2028 届）· 软件工程本科 · ACM/ICPC 中国西北省赛金牌。
                主攻 Agent 产品经理与 AI 产品策略：能定义工具与工作流，也能自建评测、拆 Bad Case、写代码落地。
              </p>
              <div className="hero__actions">
                <Link href="#work" className="btn">
                  看两个旗舰案例 ↘
                </Link>
                <Link href="/resume" className="btn btn--ghost" style={{ color: "#fff", borderColor: "#fff" }}>
                  快速看简历 ↗
                </Link>
                <Link href="/ask" className="btn btn--ghost" style={{ color: "#fff", borderColor: "#fff" }}>
                  问数字分身（演示）↗
                </Link>
              </div>
              <div className="hero__proof" aria-label="核心证据">
                <span><b>2</b> 个 0→1 产品</span>
                <span><b>18,539</b> 条可溯源事实</span>
                <span><b>7</b> 类合规可判定口径</span>
                <span><b>能自己写</b> 不只会画原型</span>
              </div>
            </div>
            <div className="hero__meta hero__meta--fit">
              <b>LOOKING FOR / 目标岗位</b>
              <strong>Agent 产品经理 · AI 产品策略</strong>
              兼容：B 端行业 AI 产品经理 / AI 应用产品经理
              <hr />
              {site.availability}
              <br />
              长沙 · 2028 届
            </div>
          </div>
        </div>
        <span className="hero__side" aria-hidden="true">
          BOLD BY DEFAULT · NOT A TEMPLATE · SHIYUAN 2026
        </span>
      </section>

      <Marquee items={site.marquee} />

      <section className="section" id="work">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">01 / FLAGSHIP CASES</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  两个旗舰案例
                  <br />
                  CASE STORIES<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/works" className="arrow-link">
                案例索引 ↗
              </Link>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="works-hero">
              {projects.map((p) => {
                const isKg = p.slug === "knowledge-graph";
                return (
                  <article className="works-hero__card" key={p.slug}>
                    <div className="works-hero__top">
                      <span className="tag">{p.kicker}</span>
                      <span className="works-hero__for">{isKg ? "AGENT PRODUCT · AI EVAL" : "VERTICAL AI · OFFLINE EVAL"}</span>
                    </div>
                    <div className="num">{isKg ? "18,539" : "0.964"}</div>
                    <div>
                      <p className="works-hero__outcome">
                        {isKg ? "让科研 Agent 拥有可信的材料知识" : "个人项目：把合规规则变成可验收的 AI 审核能力"}
                      </p>
                      <h3>{p.title}</h3>
                      <p>{p.subtitle}</p>
                    </div>
                    <div className="works-hero__proof">
                      {isKg ? (
                        <>
                          <span>2,725 篇论文</span>
                          <span>18,539 条可溯源事实</span>
                          <span>1,995 题端到端 94.0%（KG 锚定题为主 · 未人工审核）</span>
                        </>
                      ) : (
                        <>
                          <span>7 类可判定事项</span>
                          <span>主集 F1 首跑 0.964 · 复跑 0.958</span>
                          <span>转人工率 0.8% / 1.6%</span>
                          <span>离线评测 · 未接入真实生产</span>
                        </>
                      )}
                    </div>
                    <div className="works-hero__foot">
                      <span className="works-hero__role">{p.role}</span>
                      <Link href={`/works/${p.slug}`} className="round-arrow" aria-label={`阅读${p.title}完整案例`}>
                        ↗
                      </Link>
                    </div>
                    <p className="works-hero__statusline">{p.statusTag}</p>
                  </article>
                );
              })}
            </div>
            <p className="works-hero__note">
              * 18,539 条为 2026-11-10 快照口径；KG 端到端 94.0% 为 1,995 题冻结测试集口径，KG 锚定题为主、未人工逐题审核；合规为个人项目离线评测，未接入真实生产。完整口径、Bad Case 与边界都在案例里。
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section fit-section" id="fit">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">02 / WHY ME</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  为什么是我
                  <br />
                  FIT<span className="dot">.</span>
                </h2>
              </div>
              <p className="fit-section__lead">
                不是「会聊 AI」，而是能把 Agent 的工具、评测、领域规则和代码落地连成一条证据链。
              </p>
            </div>
          </Reveal>
          <div className="fit-grid">
            {fitPillars.map((f, i) => (
              <Reveal key={f.no} delay={(i % 3) as 0 | 1 | 2}>
                <article className={`fit-card fit-card--${i}`}>
                  <div className="fit-card__top">
                    <span className="fit-card__no">{f.no}</span>
                    <span className="tag">{f.tag}</span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <div className="fit-card__proof">{f.proof}</div>
                  <Link href={f.href} className="fit-card__link">
                    {f.cta} ↗
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={1}>
            <div className="cred-strip">
              {credentials.map((c) => (
                <div className="cred-strip__cell" key={c.k}>
                  <b>{c.k}</b>
                  <span>{c.v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="products">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">03 / AI LAB</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  精选 AI 实践
                  <br />
                  AI LAB<span className="dot">.</span>
                </h2>
              </div>
              <Link href="/lab" className="arrow-link">
                全部 16 件 AI 实践 ↗
              </Link>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <p className="section-note">
              自研 Skill、Agent 工作流、自动化与专业场景落地：每件写明需求、功能和效果，并区分「运行时调用 AI」与「AI 辅助开发、运行时不带 AI」。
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

      <section className="section" id="experience">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="kicker">04 / EXPERIENCE &amp; WAY OF WORKING</span>
                <h2 className="section-title" style={{ marginTop: 16 }}>
                  经历与工作方式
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
                <h3 className="exp-col__title">我怎么做产品</h3>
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
                <span className="kicker">05 / SELECTED HONORS</span>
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
            <span className="kicker">06 / AI 数字分身</span>
            <h2 className="section-title" style={{ marginTop: 16 }}>
              ASK
              <br />
              ME<span style={{ color: "var(--blue)" }}>.</span>
            </h2>
            <h3>想多了解我一点？直接问。</h3>
            <p>
              这是一个接了站内知识库的 AI 数字分身：可以问我的项目、评测方法、Agent 设计取舍，也可以把 JD 粘进去看证据匹配与能力缺口。线上静态版为演示模式，回答由站内检索生成并附引用；配置模型密钥后可接真实大模型。不知道的会直接说不知道。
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
            <span className="kicker">07 / CONTACT</span>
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
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <Link href="/contact" className="btn btn--ink">
                    联系方式与简历 ↗
                  </Link>
                  <Link href="/resume" className="btn">
                    查看简历
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
