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

const FILTERS = [
  { id: "all", label: "全部" },
  { id: "competition", label: "竞赛" },
  { id: "research", label: "科研" },
  { id: "scholarship", label: "奖学金" },
  { id: "certificate", label: "证书" },
];

const CATEGORY_LABEL: Record<string, string> = {
  competition: "竞赛",
  research: "科研",
  scholarship: "奖学金",
  certificate: "证书",
  other: "其他",
};

const LEVEL_LABEL: Record<string, string> = {
  gold: "金牌",
  silver: "银牌",
  bronze: "铜牌",
  first: "一等奖",
  second: "二等奖",
  third: "三等奖",
  merit: "优秀",
  record: "记录",
};

function glyphOf(r: HonorItem) {
  if (r.category === "research") return "科研";
  if (r.category === "certificate") return "证书";
  if (r.category === "scholarship" && r.level === "record") return "奖学金";
  return LEVEL_LABEL[r.level] ?? "✳";
}

function levelText(r: HonorItem) {
  if (r.level === "record") return CATEGORY_LABEL[r.category] ?? "记录";
  return LEVEL_LABEL[r.level] ?? CATEGORY_LABEL[r.category] ?? "记录";
}

function tileClass(r: HonorItem) {
  const byLevel: Record<string, string> = {
    gold: "wall-tile--gold",
    silver: "wall-tile--silver",
    bronze: "wall-tile--bronze",
    first: "wall-tile--first",
    second: "wall-tile--silver",
    third: "wall-tile--bronze",
    merit: "wall-tile--scholarship",
    record: "wall-tile--record",
  };
  if (r.category === "research") return "wall-tile--research";
  if (r.category === "scholarship" && r.level === "first") return "wall-tile--first";
  if (r.category === "scholarship") return "wall-tile--scholarship";
  return byLevel[r.level] ?? "wall-tile--record";
}

export default function HonorsWall({ records }: { records: HonorItem[] }) {
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState<"wall" | "timeline">("wall");
  const [selected, setSelected] = useState<HonorItem | null>(null);

  const counts = useMemo(() => {
    const map: { [key: string]: number } = { all: records.length };
    for (const r of records) map[r.category] = (map[r.category] ?? 0) + 1;
    return map;
  }, [records]);

  const filtered = filter === "all" ? records : records.filter((r) => r.category === filter);

  const groups = useMemo(() => {
    const map = new Map<string, HonorItem[]>();
    for (const r of filtered) {
      const year = r.date.slice(0, 4) || "—";
      if (!map.has(year)) map.set(year, []);
      map.get(year)!.push(r);
    }
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [filtered]);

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

  return (
    <>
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
        <div className="toggle" role="group" aria-label="切换视图">
          <button type="button" className={view === "wall" ? "is-on" : ""} onClick={() => setView("wall")}>
            荣誉墙
          </button>
          <button type="button" className={view === "timeline" ? "is-on" : ""} onClick={() => setView("timeline")}>
            时间轴
          </button>
        </div>
      </div>

      {view === "wall" ? (
        <div className="wall">
          {filtered.map((r) => {
            const img = r.images[0];
            return (
              <button
                type="button"
                key={r.id}
                className={`wall-tile ${tileClass(r)}`}
                onClick={() => setSelected(r)}
                aria-label={`查看 ${r.title}`}
              >
                {img && (
                  <span className="wall-tile__img">
                    <img src={img} alt={r.title} loading="lazy" />
                  </span>
                )}
                <span className="wall-tile__body">
                  {!img && (
                    <span className="wall-tile__glyph" aria-hidden="true">
                      {glyphOf(r)}
                    </span>
                  )}
                  <span className="wall-tile__meta">
                    <span>{r.date || "—"}</span>
                    <span>{levelText(r)}</span>
                  </span>
                  <h3>{r.title}</h3>
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && <p className="wall-empty">这个分类下暂时没有记录。</p>}
        </div>
      ) : (
        <div className="honor-timeline">
          {groups.map(([year, items]) => (
            <div className="honor-year" key={year}>
              <span className="honor-year__label">{year}</span>
              <ul>
                {items.map((r) => (
                  <li key={r.id}>
                    <span>{r.date || "—"}</span>
                    <button
                      type="button"
                      onClick={() => setSelected(r)}
                      style={{ textAlign: "left", background: "none", border: 0, padding: 0, fontWeight: 600 }}
                    >
                      {r.title}
                      {r.images.length > 0 && <span style={{ opacity: 0.45, fontSize: 10, marginLeft: 8 }}>证书 ↗</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="honor-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="honor-modal__box">
            <button type="button" className="honor-modal__close" onClick={() => setSelected(null)} aria-label="关闭">
              ×
            </button>
            {selected.images.length > 0 ? (
              <>
                {selected.images.map((src) => (
                  <img key={src} src={src} alt={selected.title} />
                ))}
              </>
            ) : (
              <div className="honor-modal__noimg">
                <b>{LEVEL_LABEL[selected.level] ?? "✳"}</b>
                证书图片待补充 · 记录信息来自获奖统计表
              </div>
            )}
            <h2>{selected.title}</h2>
            <p className="meta">
              {selected.date || "时间待补"} · {selected.issuer || "颁发单位待补"} ·{" "}
              {CATEGORY_LABEL[selected.category] ?? "记录"}
            </p>
            <p>
              {selected.category === "research"
                ? "科研产出：论文 / 专利 / 软件著作权。专利尚未授权，对外表述为「申请」。"
                : "记录来自个人获奖统计表；证书图片已导入的会显示在这里，未导入的保留文字记录。"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
