"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LabDimension, LabImage, LabItem, LabLink } from "@/lib/types";

function ItemLink({ link }: { link: LabLink }) {
  const isExternal = link.external || /^https?:\/\//.test(link.href);
  const isHash = link.href.startsWith("#");
  const arrow = isHash ? " ↓" : " ↗";

  if (isExternal && !isHash) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
        {arrow}
      </a>
    );
  }
  if (isHash) {
    return (
      <a href={link.href}>
        {link.label}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={link.href}>
      {link.label}
      {arrow}
    </Link>
  );
}

function LabBrief({ item }: { item: LabItem }) {
  const rows: { label: string; value?: string }[] = [
    { label: "需求", value: item.need },
    { label: "功能", value: item.func },
    { label: "效果", value: item.effect },
  ];
  if (!rows.some((r) => r.value)) return null;
  return (
    <dl className="lab-brief">
      {rows.map((r) =>
        r.value ? (
          <div className="lab-brief__row" key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}

function LabComparison({ item }: { item: LabItem }) {
  const c = item.comparison;
  if (!c) return null;
  return (
    <div className="lab-compare" aria-label={c.title}>
      <div className="lab-compare__head">
        <b>{c.title}</b>
        <span className="lab-compare__badge">{c.badge}</span>
      </div>
      <div className="lab-compare__grid">
        <div className="lab-compare__col lab-compare__col--before">
          <span>{c.beforeLabel}</span>
          {c.before.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="lab-compare__arrow" aria-hidden="true">
          →
        </div>
        <div className="lab-compare__col lab-compare__col--after">
          <span>{c.afterLabel}</span>
          {c.after.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function LabWorkflow({ item }: { item: LabItem }) {
  const w = item.workflow;
  if (!w) return null;
  return (
    <div className="lab-flow" aria-label={w.title}>
      <div className="lab-flow__head">
        <span className="kicker">WORKFLOW</span>
        <b>{w.title}</b>
      </div>
      <ol className="lab-flow__steps">
        {w.steps.map((step, i) => (
          <li key={step.label}>
            <span className="lab-flow__no">{String(i + 1).padStart(2, "0")}</span>
            <b>{step.label}</b>
            <small>{step.text}</small>
          </li>
        ))}
      </ol>
      {w.note ? <p className="lab-flow__note">{w.note}</p> : null}
    </div>
  );
}

function LabCard({
  item,
  onZoom,
}: {
  item: LabItem;
  onZoom: (image: LabImage, title: string) => void;
}) {
  return (
    <article className={`lab-item lab-item--${item.id}`} id={item.id}>
      <div className="lab-item__top">
        <span className={`lab-kind lab-kind--${item.kindKey}`}>{item.kind}</span>
        <span className="lab-item__status">{item.status}</span>
      </div>

      <h3>{item.title}</h3>
      <p className="lab-item__line">{item.oneLine}</p>

      {item.skillRoleSummary ? (
        <div className="lab-skill-mix">
          <b>Skill 构成</b>
          <span>{item.skillRoleSummary}</span>
        </div>
      ) : null}

      <LabBrief item={item} />
      <LabWorkflow item={item} />
      <LabComparison item={item} />

      {item.image ? (
        <figure className="lab-item__shot">
          <button
            type="button"
            className="lab-item__zoom"
            onClick={() => onZoom(item.image!, item.title)}
            aria-label={`放大查看：${item.image.alt}`}
          >
            <img src={item.image.src} alt={item.image.alt} />
          </button>
          {item.image.caption ? <figcaption>{item.image.caption}</figcaption> : null}
        </figure>
      ) : null}

      {item.skills?.length ? (
        <ul className="lab-skills" aria-label={`${item.title}包含的 Skill`}>
          {item.skills.map((skill) => (
            <li key={skill.name}>
              <code>{skill.name}</code>
              <div className="lab-skill-desc">
                {skill.role ? (
                  <em className={`lab-skill-role ${skill.role === "辅助型" ? "is-aux" : "is-func"}`}>{skill.role}</em>
                ) : null}
                <span>{skill.desc}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="lab-item__foot">
        <div className="lab-item__tags">
          {item.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        {item.links?.length ? (
          <div className="lab-item__links">
            {item.links.map((link) => (
              <ItemLink key={`${item.id}-${link.label}`} link={link} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function LabShowcase({ dimensions }: { dimensions: LabDimension[] }) {
  const [zoomed, setZoomed] = useState<{ image: LabImage; title: string } | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomed]);

  return (
    <div className="lab-showcase">
      <nav className="lab-index" aria-label="AI 实践分类">
        {dimensions.map((dim) => (
          <a key={dim.id} className="lab-index__item" href={`#${dim.id}`}>
            <span>{dim.no}</span>
            <b>{dim.label}</b>
            <small>{dim.navLabel}</small>
          </a>
        ))}
      </nav>

      {dimensions.map((dim) => (
        <section className="lab-dimension" id={dim.id} key={dim.id} aria-labelledby={`${dim.id}-title`}>
          <header className="lab-dimension__head">
            <div className="lab-dimension__top">
              <span className="lab-dimension__no">{dim.no}</span>
              <span className="kicker">{dim.en}</span>
              {dim.navLabel ? <span className="lab-dimension__count">{dim.navLabel}</span> : null}
            </div>
            <div className="lab-dimension__titlewrap">
              <h2 className="lab-dimension__title" id={`${dim.id}-title`}>
                {dim.label}
              </h2>
              {dim.stat ? (
                <div className="lab-stat">
                  <b>{dim.stat.value}</b>
                  <span>{dim.stat.label}</span>
                </div>
              ) : null}
            </div>
            <p className="lab-dimension__summary">{dim.summary}</p>
            {dim.kindLegend ? (
              <ul className="lab-legend" aria-label="类型说明">
                {dim.kindLegend.map((k) => (
                  <li key={k.kindKey}>
                    <span className={`lab-kind lab-kind--${k.kindKey}`}>{k.label}</span>
                    <span>{k.desc}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {dim.note ? <p className="lab-dimension__note">{dim.note}</p> : null}
          </header>

          <div className={`lab-items ${dim.items.length === 3 ? "lab-items--three" : ""}`}>
            {dim.items.map((item) => (
              <LabCard key={item.id} item={item} onZoom={(image, title) => setZoomed({ image, title })} />
            ))}
          </div>
        </section>
      ))}

      {zoomed ? (
        <div
          className="lab-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomed.title} 图片预览`}
          onClick={() => setZoomed(null)}
        >
          <div className="lab-lightbox__inner" onClick={(event) => event.stopPropagation()}>
            <div className="lab-lightbox__bar">
              <span>
                {zoomed.title}
                {zoomed.image.caption ? ` · ${zoomed.image.caption}` : ""}
              </span>
              <button type="button" onClick={() => setZoomed(null)} aria-label="关闭预览">
                关闭 ✕
              </button>
            </div>
            <img src={zoomed.image.src} alt={zoomed.image.alt} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
