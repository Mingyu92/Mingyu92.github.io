import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

const siteUrl = process.env.SITE_URL || "http://localhost:3100";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SHIYUAN — 喻诗媛 · 技术型 AI 产品经理",
    template: "%s — SHIYUAN",
  },
  description:
    "喻诗媛的个人作品集：技术型 AI 产品经理，主攻 Agent 产品与 AI 产品策略，中南大学电子信息硕士（2028 届）。两个 0→1 案例：材料知识图谱完成本地科研 Agent 工具接入、金融营销文案合规审核；含评测、Bad Case 归因与 AI 实践。",
  keywords: [
    "喻诗媛",
    "SHIYUAN",
    "AI 产品经理",
    "Agent 产品经理",
    "AI 产品策略",
    "AI PM",
    "简历",
    "作品集",
    "知识图谱",
    "大模型",
    "AI Builder",
    "大模型应用",
    "算法竞赛教学",
    "中南大学",
  ],
  authors: [{ name: "喻诗媛" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "SHIYUAN",
    title: "SHIYUAN — 喻诗媛 · AI 产品经理",
    description: "用 AI，把想法变成现实。AI 产品作品、项目经历与一个可以追问的数字分身。",
    images: [{ url: "/images/portrait-square.jpg", width: 900, height: 900, alt: "喻诗媛" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHIYUAN — 喻诗媛 · AI 产品经理",
    description: "用 AI，把想法变成现实。",
    images: ["/images/portrait-square.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2448FF",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "喻诗媛",
  alternateName: "SHIYUAN",
  jobTitle: "技术型 AI 产品经理",
  email: "mailto:yushiyuan888@outlook.com",
  url: siteUrl,
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "中南大学" },
    { "@type": "CollegeOrUniversity", name: "广西师范大学" },
  ],
  knowsAbout: ["Agent 产品设计", "AI 评测与策略", "知识图谱", "检索增强生成", "B 端 AI 产品", "金融合规审核", "Python", "算法竞赛教学"],
  sameAs: ["https://github.com/Mingyu92"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preload" href="/fonts/anton.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          跳到正文
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <span className="sr-only">{site.name} · {site.role}</span>
      </body>
    </html>
  );
}
