"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/content";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="nav">
        <div className="wrap nav__inner">
          <Link href="/" className="brand" aria-label="SHIYUAN 首页">
            SY<span className="brand__mark">✳</span>
            <span className="brand__meta">/ 2026</span>
          </Link>
          <nav className="nav__links" aria-label="主导航">
            {site.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav__link ${isActive(item.href) ? "is-active" : ""}`}
              >
                <span>0{i + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/resume" className="nav__cta">
            看简历 ↗
          </Link>
          <button
            type="button"
            className={`nav__burger ${open ? "is-open" : ""}`}
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </header>
      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
            <span>{item.cn}</span>
          </Link>
        ))}
        <Link href="/resume" onClick={() => setOpen(false)}>
          RESUME
          <span>简历</span>
        </Link>
        <div className="mobile-menu__foot">
          {site.contact.email}
          <br />
          {site.contact.phone}
        </div>
      </div>
    </>
  );
}
