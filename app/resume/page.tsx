import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "简历",
  description: "喻诗媛的正式简历 PDF：AI 产品经理实习，中南大学电子信息硕士。",
};

export default function ResumePage() {
  return (
    <div className="resume-page">
      <h1 className="sr-only">喻诗媛的简历</h1>
      <div className="resume-toolbar">
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <Link href="/" className="arrow-link">
            ← 返回首页
          </Link>
          <span style={{ fontSize: 10, opacity: 0.5 }}>正式简历 · 以 PDF 为准 · {site.resume.updated}</span>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn btn--sm" href={site.resume.pdf} target="_blank" rel="noreferrer">
            新窗口打开 ↗
          </a>
          <a className="btn btn--sm btn--ink" href={site.resume.pdf} download>
            下载 PDF ↓
          </a>
        </div>
      </div>

      <div className="resume-pdf">
        <object data={`${site.resume.pdf}#view=FitH`} type="application/pdf" aria-label="喻诗媛的简历 PDF">
          <div className="resume-fallback">
            <b>浏览器没有内嵌显示 PDF。</b>
            <p>手机浏览器常见这种情况，点下面的按钮下载或在新窗口打开即可。</p>
            <a className="btn" href={site.resume.pdf} download>
              下载简历 PDF ↓
            </a>
          </div>
        </object>
      </div>

      <p className="resume-note">
        简历仍在迭代：这一页直接展示正式 PDF，不在站内重写或压缩内容，避免与投递版本不一致。项目页里的数字口径以简历与项目记录为准。
      </p>
    </div>
  );
}
