"use client";

import { useEffect, useRef, useState } from "react";

type TocItem = { id: string; label: string };

export default function CaseToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const linksRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + 170;
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = it.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const box = linksRef.current;
    if (!box) return;
    const current = box.querySelector<HTMLElement>("a.is-on");
    if (!current) return;
    const left = current.offsetLeft - box.clientWidth / 2 + current.clientWidth / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <nav className="case-toc" aria-label="本页目录">
      <div className="wrap case-toc__inner">
        <span className="case-toc__label">ON THIS PAGE</span>
        <div className="case-toc__links" ref={linksRef}>
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={active === it.id ? "is-on" : ""}
              aria-current={active === it.id ? "location" : undefined}
            >
              {it.label}
            </a>
          ))}
        </div>
        <button type="button" className="case-toc__print" onClick={() => window.print()}>
          打印 / 存 PDF
        </button>
      </div>
    </nav>
  );
}
