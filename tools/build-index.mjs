// Builds data/index.json (search index and tables of contents) from data/site.json,
// data/placeholders.json and the metadata file of every text (data/texts/<id>.json).
// Content files (data/texts/<id>.c1.json, .c2.json ...) are not read here. Needs Node 18+, no packages.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const site = read("data/site.json");
const texts = {};

for (const f of readdirSync(join(root, "data/texts")).filter((f) => f.endsWith(".json") && !/\.c\d+\.json$/.test(f))) {
  const t = read("data/texts/" + f);
  const id = f.slice(0, -5);
  if (t.id !== id) throw new Error(`${f}: "id" must equal the file name`);
  for (const k of ["title", "date", "kind", "status", "lang", "summary"]) if (!t[k]) throw new Error(`${f}: missing "${k}"`);
  if (!["text", "sample", "awaiting", "placeholder"].includes(t.status)) throw new Error(`${f}: bad status`);
  const parts = t.parts || [];
  for (const p of parts) for (const u of p.units) {
    if (!existsSync(join(root, `data/texts/${id}.c${u.f}.json`))) throw new Error(`${id}: missing content file c${u.f}`);
  }
  texts[id] = { ...t, parts, h: [t.title, t.date, t.summary, ...parts.flatMap((p) => [p.title, ...p.units.map((u) => u.t)])].join(" ") };
}
const listed = new Set();
for (const g of site.groups) for (const id of g.texts) {
  if (!texts[id]) throw new Error(`group ${g.id}: unknown text "${id}"`);
  listed.add(id);
}
for (const id of Object.keys(texts)) if (!listed.has(id)) console.warn(`warning: "${id}" is in no group`);
writeFileSync(join(root, "data/index.json"), JSON.stringify({ groups: site.groups, glossary: site.glossary, texts, placeholders: read("data/placeholders.json") }));
console.log(`index.json: ${Object.keys(texts).length} texts`);
