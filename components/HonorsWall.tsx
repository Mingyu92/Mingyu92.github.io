"use client";

import { useEffect, useMemo, useState } from "react";

type HonorItem = {
  id: string;
  title: string;
  date: string;
  issuer: string;
  category: string;
  level: string;
  rank: number;
  images: string[];
};

type Ranking = {
  id: string;
  title: string;
  detail: string;
  meta: string;
  issuer: string;
};

const FILTERS = [
  { id: "all", label: "全部" },
  { id: "competition", label: "竞赛" },
  { id: "research", label: "科研 / 学术成果" },
  { id: "scholarship", label: "奖学金 / 荣誉" },
  { id: "certificate", label: "证书" },
];

const CATEGORY_LABEL: Record<string, string> = {
  competition: "竞赛",
  research: "科研 / 学术成果",
  scholarship: "奖学金 / 荣誉",
  certificate: "证书",
  other: "其他",
};

const LEVEL_LABEL: Record<string, string> = {
  gold: "金牌",
  silver: "银奖",
  bronze: "铜奖",
  first: "一等奖",
  second: "二等奖",
  third: "三等奖",
  merit: "优秀",
  record: "记录",
};

function levelText(r: HonorItem) {
  if (r.level === "record") return CATEGORY_LABEL[r.category] ?? "记录";
  return LEVEL_LABEL[r.level] ?? CATEGORY_LABEL[r.category] ?? "记录";
}

function isScholarship(r: HonorItem) {
  return r.category === "scholarship" && r.title.includes("奖学金");
}

function HonorModal({ item, onClose }: { item: HonorItem; onClose: () => void }) {
  return (
    <div
      className="honor-modal"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="honor-modal__box">
        <button type="button" className="honor-modal__close" onClick={onClose} aria-label="关闭">
          ×
        </button>
        {item.images.length > 0 ? (
          <div className="honor-modal__img">
            {item.images.map((src) => (
              <img key={src} src={src} alt={`${item.title} 证书`} />
            ))}
          </div>
        ) : (
          <div className="honor-modal__noimg">
            <b>{levelText(item)}</b>
            暂无证书图片 · 记录来自个人获奖统计表
          </div>
        )}
        <h2>{item.title}</h2>
        <p className="meta">
          {item.date || "时间待补"} · {item.issuer || "颁发单位待补"} ·{" "}
          {CATEGORY_LABEL[item.category] ?? "记录"} · {levelText(item)}
        </p>
        <p>
          {item.category === "research"
            ? "科研 / 学术成果与竞赛奖项分开统计：论文、专利、软件著作权、大创项目。专利尚未授权，对外统一表述为「申请」。"
            : "记录来自个人获奖统计表；有证书图片的可在上方查看，无证书图片的保留文字记录，以证书原文为准。"}
        </p>
      </div>
    </div>
  );
}

export default function HonorsWall({
  records,
  rankings = [],
  representativeIds = [],
}: {
  records: HonorItem[];
  rankings?: Ranking[];
  representativeIds?: string[];
}) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<HonorItem | null>(null);

  const counts = useMemo(() => {
    const map: { [key: string]: number } = { all: records.length };
    for (const r of records) map[r.category] = (map[r.category] ?? 0) + 1;
    return map;
  }, [records]);

  const filtered = filter === "all" ? records : records.filter((r) => r.category === filter);

  const research = useMemo(() => records.filter((r) => r.category === "research"), [records]);
  const scholarships = useMemo(() => records.filter(isScholarship), [records]);
  const general = useMemo(
    () => records.filter((r) => r.category === "scholarship" && !isScholarship(r)),
    [records],
  );

  const representative = representativeIds
    .map((id) => {
      const rank = rankings.find((x) => x.id === id);
      if (rank) return { kind: "ranking" as const, id, rank };
      const rec = records.find((x) => x.id === id);
      return rec ? { kind: "record" as const, id, rec } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const HonorRow = ({ r }: { r: HonorItem }) => (
    <button type="button" className="honor-row" onClick={() => setSelected(r)} aria-label={`查看 ${r.title}`}>
      <span className="honor-row__date">{r.date || "—"}</span>
      <span className="honor-row__title">{r.title}</span>
      <span className="honor-row__meta">
        {r.issuer || "—"} · {levelText(r)}
        {r.images.length > 0 ? " · 有证书" : ""}
      </span>
    </button>
  );

  return (
    <>
      <section className="honor-tier" aria-labelledby="tier-rep">
        <header className="honor-tier__head">
          <span className="kicker">01 / REPRESENTATIVE</span>
          <h2 id="tier-rep">代表性荣誉</h2>
          <p>优先展示最能代表竞赛能力与学业表现的几项；完整记录见下方档案。</p>
        </header>
        <div className="honor-rep-grid">
          {representative.map((entry, i) => {
            if (entry.kind === "ranking") {
              const rk = entry.rank;
              return (
                <article className={`honor-rep honor-rep--${i} honor-rep--rank`} key={entry.id}>
                  <div className="honor-rep__media honor-rep__media--rank" aria-hidden="true">
                    <span className="honor-rep__big">1</span>
                    <small>推免排名</small>
                  </div>
                  <div className="honor-rep__body">
                    <span className="honor-rep__meta">{rk.meta}</span>
                    <h3>{rk.title}</h3>
                    <p>{rk.detail}</p>
                  </div>
                </article>
              );
            }
            const rec = entry.rec;
            return (
              <button
                type="button"
                key={rec.id}
                className={`honor-rep honor-rep--${i}`}
                onClick={() => setSelected(rec)}
                aria-label={`查看 ${rec.title}`}
              >
                <span className="honor-rep__media">
                  {rec.images[0] ? (
                    <img src={rec.images[0]} alt={`${rec.title} 证书`} loading="eager" />
                  ) : (
                    <span className="honor-rep__glyph">{levelText(rec)}</span>
                  )}
                  <em>点击放大 ↗</em>
                </span>
                <span className="honor-rep__body">
                  <span className="honor-rep__meta">
                    {rec.date} · {rec.issuer || "—"} · {levelText(rec)}
                  </span>
                  <h3>{rec.title}</h3>
                  <p>
                    {rec.category === "competition"
                      ? "ACM / ICPC 系列程序设计竞赛，团队参赛。证书原件见放大图。"
                      : "证书原件见放大图。"}
                  </p>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="honor-tier" aria-labelledby="tier-academic">
        <header className="honor-tier__head">
          <span className="kicker">02 / ACADEMIC &amp; GENERAL HONORS</span>
          <h2 id="tier-academic">学术与综合荣誉</h2>
          <p>科研成果与竞赛奖项分开列出：论文、专利、软著、大创属于学术成果；奖学金与综合荣誉单列。</p>
        </header>
        <div className="honor-groups">
          <div className="honor-group">
            <h3>
              学术成果 <b>{research.length}</b>
            </h3>
            <div className="honor-rows">
              {research.map((r) => (
                <HonorRow key={r.id} r={r} />
              ))}
            </div>
            <p className="honor-group__note">专利尚未授权，统一表述为「申请」；论文为 SCI 一区 TOP 第一作者。</p>
          </div>
          <div className="honor-group">
            <h3>
              奖学金 <b>{scholarships.length}</b>
            </h3>
            <div className="honor-rows">
              {scholarships.map((r) => (
                <HonorRow key={r.id} r={r} />
              ))}
            </div>
          </div>
          <div className="honor-group">
            <h3>
              综合荣誉 <b>{general.length}</b>
            </h3>
            <div className="honor-rows">
              {general.map((r) => (
                <HonorRow key={r.id} r={r} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="honor-tier" aria-labelledby="tier-archive">
        <header className="honor-tier__head">
          <span className="kicker">03 / FULL ARCHIVE</span>
          <h2 id="tier-archive">完整荣誉档案</h2>
          <p>全部 {records.length} 条获奖与成果记录，按类别筛选，点击任意卡片查看证书原件与详情。</p>
        </header>

        <div className="honors-toolbar">
          <div className="filters" role="group" aria-label="按类别筛选">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter ${filter === f.id ? "is-on" : ""}`}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.label}
                <b>{counts[f.id] ?? 0}</b>
              </button>
            ))}
          </div>
          <span className="honors-toolbar__count">
            当前显示 {filtered.length} / {records.length}
          </span>
        </div>

        <div className="honor-grid">
          {filtered.map((r) => (
            <button
              type="button"
              key={r.id}
              className="honor-card"
              onClick={() => setSelected(r)}
              aria-label={`查看 ${r.title}`}
            >
              <span className="honor-card__img">
                {r.images[0] ? (
                  <img src={r.images[0]} alt={`${r.title} 证书`} loading="lazy" />
                ) : (
                  <span className="honor-card__noimg">
                    <b>{levelText(r)}</b>
                    <small>文字记录</small>
                  </span>
                )}
              </span>
              <span className="honor-card__body">
                <span className="honor-card__meta">
                  <span>{r.date || "—"}</span>
                  <span>{levelText(r)}</span>
                </span>
                <h3>{r.title}</h3>
              </span>
            </button>
          ))}
          {filtered.length === 0 && <p className="wall-empty">这个分类下暂时没有记录。</p>}
        </div>
      </section>

      {selected && <HonorModal item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
