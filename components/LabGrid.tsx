"use client";

import { useEffect, useMemo, useState } from "react";

type LabCase = {
  id: string;
  no: string;
  category: string;
  title: string;
  year: string;
  oneLine: string;
  problem: string;
  aiRole: string;
  myRole: string;
  result: string;
  tools: string[];
  tags: string[];
  status: string;
};

type Category = { id: string; label: string };

export default function LabGrid({ cases, categories }: { cases: LabCase[]; categories: Category[] }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && cases.some((c) => c.id === hash)) {
      setOpen(hash);
      const t = setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [cases]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: cases.length };
    for (const c of cases) map[c.category] = (map[c.category] ?? 0) + 1;
    return map;
  }, [cases]);

  const filtered = cat === "all" ? cases : cases.filter((c) => c.category === cat);

  return (
    <>
      <div className="lab-toolbar">
        <div className="filters" role="group" aria-label="按类别筛选">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filter ${cat === c.id ? "is-on" : ""}`}
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
            >
              {c.label}
              <b>{counts[c.id] ?? 0}</b>
            </button>
          ))}
        </div>
        <span className="lab-count">
          {filtered.length} / {cases.length} CASES
        </span>
      </div>

      <div className="lab-grid">
        {filtered.map((c) => {
          const isOpen = open === c.id;
          return (
            <article className={`lab-card ${isOpen ? "is-open" : ""}`} id={c.id} key={c.id}>
              <div className="lab-card__top">
                <span className="lab-card__no">LAB / {c.no}</span>
                <span className="tag">{categories.find((x) => x.id === c.category)?.label ?? c.category}</span>
              </div>
              <h2>{c.title}</h2>
              <p className="lab-card__one">{c.oneLine}</p>
              <div className="lab-card__meta">
                {c.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
                <span className="tag">{c.year}</span>
              </div>
              <button
                type="button"
                className="lab-card__toggle"
                onClick={() => setOpen(isOpen ? null : c.id)}
                aria-expanded={isOpen}
                aria-controls={`${c.id}-detail`}
              >
                {isOpen ? "收起 −" : "AI 做了什么 +"}
              </button>
              {isOpen && (
                <div className="lab-detail" id={`${c.id}-detail`}>
                  <div className="lab-detail__block">
                    <b>问题</b>
                    <p>{c.problem}</p>
                  </div>
                  <div className="lab-detail__block">
                    <b>AI 做的</b>
                    <p>{c.aiRole}</p>
                  </div>
                  <div className="lab-detail__block">
                    <b>我的判断</b>
                    <p>{c.myRole}</p>
                  </div>
                  <div className="lab-detail__result">{c.result}</div>
                  <div className="lab-detail__block">
                    <b>工具</b>
                    <p>{c.tools.join(" · ")}</p>
                  </div>
                  <div className="lab-detail__block">
                    <b>状态</b>
                    <p>{c.status}</p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
