// Generate public/qr.png for the resume / contact page.
// Usage: npm run qr -- https://your-domain.com
import QRCode from "qrcode";
import fs from "node:fs";
import path from "node:path";

const url = process.argv[2] || process.env.SITE_URL || "http://localhost:3100";
const out = path.resolve("public", "qr.png");
await QRCode.toFile(out, url, {
  width: 1200,
  margin: 4,
  errorCorrectionLevel: "M",
  color: { dark: "#141414", light: "#FFFFFF" },
});
console.log(`QR -> ${out} (${url})`);
