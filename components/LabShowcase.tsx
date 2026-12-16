"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LabDimension, LabImage, LabItem, LabLink } from "@/lib/types";

function ItemLink({ link }: { link: LabLink }) {
  const isExternal = link.external || /^https?:\/\//.test(link.href);
  const isHash = link.href.startsWith("#");
  const arrow = isHash ? " ↓" : " ↗";

  if (isExternal) {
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

function LabCard({
  item,
  onZoom,
}: {
  item: LabItem;
  onZoom: (image: LabImage, title: string) => void;
}) {
  return (
    <article className="lab-item" id={item.id}>
      <div className="lab-item__top">
        <span className={`lab-kind lab-kind--${item.kindKey}`}>{item.kind}</span>
        <span className="lab-item__status">{item.status}</span>
      </div>

      <h3>{item.title}</h3>
      <p className="lab-item__line">{item.oneLine}</p>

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
              <span>{skill.desc}</span>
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
