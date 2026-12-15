import { NextRequest } from "next/server";
import QRCode from "qrcode";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const url = process.env.SITE_URL || req.nextUrl.origin;
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 1,
    width: 360,
    errorCorrectionLevel: "M",
    color: { dark: "#141414", light: "#FFFFFF" },
  });
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
