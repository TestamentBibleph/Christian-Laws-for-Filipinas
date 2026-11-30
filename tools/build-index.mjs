// Builds data/index.json (contents and title search) and data/search/<id>.json (word index for full-text search)
// from data/site.json, data/placeholders.json and every work in data/texts/. Needs Node 18+, no packages.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const nz = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/v/g, "u").replace(/j/g, "i");
const site = read("data/site.json");
const texts = {};
mkdirSync(join(root, "data/search"), { recursive: true });

for (const f of readdirSync(join(root, "data/texts")).filter((f) => f.endsWith(".json") && !/\.c\d+\.json$/.test(f))) {
  const t = read("data/texts/" + f);
  const id = f.slice(0, -5);
  if (t.id !== id) throw new Error(`${f}: "id" must equal the file name`);
  for (const k of ["title", "date", "kind", "status", "lang", "summary"]) if (!t[k]) throw new Error(`${f}: missing "${k}"`);
  const parts = t.parts || [];
  const cache = {};
  const words = new Map();
  const unitIds = [];
  let k = 0;
  for (const p of parts) for (const u of p.units) {
    const cf = `data/texts/${id}.c${u.f}.json`;
    if (!existsSync(join(root, cf))) throw new Error(`${id}: missing content file c${u.f}`);
    cache[u.f] ??= read(cf).u;
    const provs = cache[u.f][u.id];
    if (!provs) throw new Error(`${id}: unit ${u.id} not found in c${u.f}`);
    const txt = provs.map((pv) => pv.b.filter((b) => b[0] !== "pg").map((b) => b[1]).join(" ")).join(" ");
    for (const w of new Set(nz(txt).match(/[a-z0-9]{3,}/g) || [])) { if (!words.has(w)) words.set(w, []); words.get(w).push(k); }
    unitIds.push(u.id); k++;
  }
  if (parts.length) writeFileSync(join(root, `data/search/${id}.json`), JSON.stringify({ d: unitIds, w: Object.fromEntries(words) }));
  texts[id] = { ...t, parts, h: [t.title, t.date, t.summary, ...parts.flatMap((p) => [p.title, ...p.units.map((u) => u.t)])].join(" ") };
}
for (const g of site.groups) for (const id of g.texts) if (!texts[id]) throw new Error(`group ${g.id}: unknown text "${id}"`);
writeFileSync(join(root, "data/index.json"), JSON.stringify({ groups: site.groups, glossary: site.glossary, texts, placeholders: read("data/placeholders.json") }));
console.log(`index.json: ${Object.keys(texts).length} works`);
