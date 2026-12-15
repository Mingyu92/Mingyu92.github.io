// Compile content/knowledge/*.md into lib/knowledge-data.json (imported statically by the app).
// Run `npm run build:knowledge` after editing any knowledge file. dev/build run it automatically.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "content", "knowledge");
const outFile = path.join(root, "lib", "knowledge-data.json");

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
const chunks = files.map((file) => {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter: ${file}`);
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return {
    id: meta.id || file.replace(/\.md$/, ""),
    title: meta.title || meta.id || file,
    tags: (meta.tags || "").split(",").map((s) => s.trim()).filter(Boolean),
    type: meta.type || "note",
    href: meta.href || "/",
    weight: Number(meta.weight || 1),
    body: match[2].trim(),
    source: file,
  };
});

chunks.sort((a, b) => a.id.localeCompare(b.id));
fs.writeFileSync(outFile, JSON.stringify(chunks, null, 2) + "\n", "utf8");
console.log(`knowledge: ${chunks.length} chunks -> ${path.relative(root, outFile)}`);
