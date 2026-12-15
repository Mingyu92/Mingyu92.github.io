import type { Metadata } from "next";
import CopyButton from "@/components/CopyButton";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "联系我",
  description: "邮箱、电话、微信与简历下载。喻诗媛，AI 产品经理实习，可即刻到岗。",
};

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="wrap contact-hero">
        <span className="kicker">CONTACT / 联系我</span>
        <h1 style={{ marginTop: 18 }}>
          LET&apos;S
          <br />
          <span>TALK</span>.
        </h1>
        <div className="contact-grid">
          <div>
            <a className="contact-big" href={`mailto:${site.contact.email}`}>
              <span>Email · 最快回复</span>
              {site.contact.email}
            </a>
            <div className="contact-big" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span style={{ display: "block", fontSize: "inherit", letterSpacing: "inherit", opacity: 1, marginBottom: 0 }}>
                <span>Phone</span>
                {site.contact.phone}
              </span>
              <CopyButton value={site.contact.phone} />
            </div>
            <div className="contact-big" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span style={{ display: "block", fontSize: "inherit", letterSpacing: "inherit", opacity: 1, marginBottom: 0 }}>
                <span>WeChat</span>
                {site.contact.wechat}
              </span>
              <CopyButton value={site.contact.wechat} />
            </div>
            <a className="contact-big" href="https://github.com/Mingyu92" target="_blank" rel="noreferrer">
              <span>GitHub</span>
              github.com/Mingyu92 ↗
            </a>
          </div>

          <aside className="contact-card">
            <h2>先看简历也行。</h2>
            <p>
              当前简历以 PDF 为准，站内直接内嵌；内容仍在迭代。可以直接在这里问数字分身，或贴一段 JD 看匹配分析。
            </p>
            <ul>
              <li>
                <span>求职方向</span>
                <span>AI 产品经理实习</span>
              </li>
              <li>
                <span>到岗时间</span>
                <span>即刻到岗</span>
              </li>
              <li>
                <span>实习天数</span>
                <span>每周 5 天</span>
              </li>
              <li>
                <span>城市</span>
                <span>长沙 / 不限</span>
              </li>
              <li>
                <span>毕业时间</span>
                <span>2028.06</span>
              </li>
            </ul>
            <a className="btn" href={site.resume.pdf} download>
              下载简历 PDF ↓
            </a>
            <a className="btn btn--ink" href="/resume">
              站内查看简历 ↗
            </a>
          </aside>
        </div>

        <div
          style={{
            marginTop: 40,
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) auto",
            gap: 24,
            alignItems: "center",
            borderTop: "2px solid var(--ink)",
            paddingTop: 24,
          }}
        >
          <div>
            <p style={{ fontSize: 13, lineHeight: 1.8, maxWidth: "46em", fontWeight: 600 }}>
              如果是 HR：把 JD 发我，或在 <a href="/ask?mode=jd" style={{ textDecoration: "underline" }}>ASK ME 的 JD 模式</a>
              里先跑一遍匹配分析。我的项目页里写了每个数字的口径和没解决的部分，方便你判断深度。
            </p>
            <p style={{ fontSize: 11, opacity: 0.6, marginTop: 8 }}>
              本站联系方式均为公开求职信息；不展示住址、证件等隐私内容。
            </p>
          </div>
          <figure style={{ textAlign: "center" }}>
            <img
              src="/qr.png"
              alt="扫码打开本站"
              width={132}
              height={132}
              style={{ border: "var(--line-2)", background: "#fff", padding: 4 }}
            />
            <figcaption style={{ fontSize: 9, letterSpacing: ".1em", marginTop: 6 }}>SCAN / 手机打开</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
