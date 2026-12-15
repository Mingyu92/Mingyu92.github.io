import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";

export const dynamic = "force-static";

const base = process.env.SITE_URL || "http://localhost:3100";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/works", "/lab", "/honors", "/ask", "/contact", "/resume"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const cases = projects.map((p) => ({
    url: `${base}/works/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  return [...pages, ...cases];
}
