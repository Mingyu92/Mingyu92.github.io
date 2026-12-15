import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              SHIYUAN<span>✳</span>
              <br />
              AI × HUMAN
            </div>
          </div>
          <div className="footer__cols">
            <div>
              <h4>Pages</h4>
              {site.nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
              <Link href="/resume">RESUME</Link>
            </div>
            <div>
              <h4>Contact</h4>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              <a href={`tel:${site.contact.phone.replace(/-/g, "")}`}>{site.contact.phone}</a>
              <p>微信 {site.contact.wechat}</p>
              <p>{site.location} · {site.availability}</p>
            </div>
            <div>
              <h4>Elsewhere</h4>
              {site.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
              <a href={site.resume.pdf} download>
                简历 PDF ↓
              </a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} SHIYUAN · 喻诗媛</span>
          <span>Designed &amp; built with Claude Code</span>
          <span>Bold type · No template</span>
        </div>
      </div>
    </footer>
  );
}
