import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SHIYUAN — 喻诗媛 · AI 产品经理",
    short_name: "SHIYUAN",
    description: "AI Native 个人简历与作品集",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F6F2",
    theme_color: "#2448FF",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
