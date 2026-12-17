"use client";

import { useEffect, useRef, useState } from "react";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

export function CompareChart({
  title,
  before,
  after,
  unit,
  note,
  beforeLabel = "改造前",
  afterLabel = "改造后",
}: {
  title: string;
  before: number;
  after: number;
  unit: string;
  note?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = Math.max(before, after) * 1.08;
  return (
    <div className="chart-card" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <span className="tag tag--yellow">{unit}</span>
      </div>
      <div className="compare">
        <div className="compare__row">
          <span>{beforeLabel}</span>
          <div className="bar-track">
            <div className="bar-fill bar-fill--ink" style={{ width: inView ? `${(before / max) * 100}%` : 0 }} />
          </div>
          <span className="compare__val">{before}</span>
        </div>
        <div className="compare__row">
          <span>{afterLabel}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: inView ? `${(after / max) * 100}%` : 0 }} />
          </div>
          <span className="compare__val">{after}</span>
        </div>
      </div>
      {note && <p className="chart-card__note">{note}</p>}
    </div>
  );
}

export function EvidenceRing({
  value,
  note,
  title = "证据可唯一定位",
}: {
  value: number;
  note?: string;
  title?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div className="chart-card" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <span className="tag">原文回指</span>
      </div>
      <div className="ring-wrap">
        <div className="ring" style={{ ["--p" as string]: inView ? value : 0 }}>
          <b>{value}%</b>
        </div>
        <p>{note ?? "每条事实都能回到论文原文的某一句，找不到出处的条目不入库。"}</p>
      </div>
    </div>
  );
}

export function F1Chart({
  title,
  data,
  note,
}: {
  title: string;
  data: { label: string; value: number; display: string; highlight?: boolean }[];
  note?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className="chart-card chart-card--wide" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <span className="tag">越高越好</span>
      </div>
      <div className="f1-bars">
        {data.map((d, i) => (
          <div
            key={d.label}
            className={`f1-row ${d.highlight ? "is-highlight" : ""}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="f1-label">{d.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: inView ? `${d.value * 100}%` : 0,
                  transitionDelay: `${i * 80}ms`,
                }}
              />
            </div>
            <span className="f1-val">{hover === i ? d.display : d.display}</span>
          </div>
        ))}
      </div>
      {note && <p className="chart-card__note">{note}</p>}
    </div>
  );
}

export function ParaphraseChart({
  title,
  groups,
  note,
}: {
  title: string;
  groups: { label: string; main: number; para: number; mainText: string; paraText: string }[];
  note?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<"main" | "para">("main");
  return (
    <div className="chart-card chart-card--wide" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <div className="toggle" role="group" aria-label="数据集切换">
          <button type="button" className={mode === "main" ? "is-on" : ""} onClick={() => setMode("main")}>
            主评测集
          </button>
          <button type="button" className={mode === "para" ? "is-on" : ""} onClick={() => setMode("para")}>
            改述集
          </button>
        </div>
      </div>
      <div className="para-bars">
        {groups.map((g) => {
          const value = mode === "main" ? g.main : g.para;
          return (
            <div className="para-group" key={g.label}>
              <h4>
                {g.label} · {mode === "main" ? "同源表达" : "换一种说法"}
              </h4>
              <div className="para-row">
                <span>F1</span>
                <div className="bar-track">
                  <div
                    className={`bar-fill ${mode === "para" ? "bar-fill--orange" : ""}`}
                    style={{ width: inView ? `${value * 100}%` : 0 }}
                  />
                </div>
                <b>{mode === "main" ? g.mainText : g.paraText}</b>
              </div>
            </div>
          );
        })}
      </div>
      <p className="chart-card__note">
        {note} {mode === "para" ? "切到改述集：规则几乎失效，大模型仍然可用。" : "切到改述集，看「换个说法」之后还剩多少。"}
      </p>
    </div>
  );
}

export function ConfidenceChart({
  title,
  buckets,
  auroc,
  note,
}: {
  title: string;
  buckets: { label: string; count: number }[];
  auroc: number;
  note?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = Math.max(...buckets.map((b) => b.count));
  return (
    <div className="chart-card" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <span className="tag tag--orange">AUROC {auroc}</span>
      </div>
      <div className="conf-buckets">
        {buckets.map((b, i) => (
          <div className="conf-bucket" key={b.label}>
            <b>{b.count}</b>
            <i
              style={{
                height: inView ? `${(b.count / max) * 100}%` : 0,
                transition: `height .9s cubic-bezier(.16,1,.3,1) ${i * 90}ms`,
              }}
            />
            <span>{b.label}</span>
          </div>
        ))}
      </div>
      {note && <p className="chart-card__note">{note}</p>}
    </div>
  );
}

export function RankBars({
  title,
  items,
  note,
  tag = "越高越好",
}: {
  title: string;
  items: { label: string; value: number; display: string; highlight?: boolean }[];
  note?: string;
  tag?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div className="chart-card" ref={ref}>
      <div className="chart-card__head">
        <h3>{title}</h3>
        <span className="tag tag--orange">{tag}</span>
      </div>
      <div className="f1-bars rank-bars">
        {items.map((d, i) => (
          <div key={d.label} className={`f1-row ${d.highlight ? "is-highlight" : ""}`}>
            <span className="f1-label">{d.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: inView ? `${Math.min(100, Math.max(0, d.value))}%` : 0,
                  transitionDelay: `${i * 80}ms`,
                }}
              />
            </div>
            <span className="f1-val">{d.display}</span>
          </div>
        ))}
      </div>
      {note ? <p className="chart-card__note">{note}</p> : null}
    </div>
  );
}
