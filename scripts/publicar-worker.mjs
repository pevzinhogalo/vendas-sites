// Uso: node scripts/publicar-worker.mjs <slug>
// Publica sites/<slug>/index.html como um Worker em <projeto>.pevzinhogalo.workers.dev (só usa o token da API).
import { readFileSync, writeFileSync } from "node:fs";

const ACCOUNT = "90ed5d1511f2810364386cab7cfd0764";
const API = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/workers`;
const slug = process.argv[2];
const arq = `leads/${slug}.json`;
const lead = JSON.parse(readFileSync(arq, "utf8"));
const nome = (lead.projeto || slug).slice(0, 58);
const html = readFileSync(`sites/${slug}/index.html`, "utf8");
const robots = readFileSync(`sites/${slug}/robots.txt`, "utf8");

const code = `const HTML = ${JSON.stringify(html)};
const ROBOTS = ${JSON.stringify(robots)};
export default { fetch(req) {
  const p = new URL(req.url).pathname;
  if (p === "/robots.txt") return new Response(ROBOTS, { headers: { "content-type": "text/plain" } });
  return new Response(HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" } });
} };`;

const fd = new FormData();
fd.append("metadata", new Blob([JSON.stringify({ main_module: "index.js", compatibility_date: "2025-01-01" })], { type: "application/json" }));
fd.append("index.js", new Blob([code], { type: "application/javascript+module" }), "index.js");

const r = await (await fetch(`${API}/scripts/${nome}`, { method: "PUT", body: fd, headers: { Authorization: "Bearer proxy-injected" } })).json();
if (!r.success) { console.error(JSON.stringify(r.errors)); process.exit(1); }
const s = await (await fetch(`${API}/scripts/${nome}/subdomain`, { method: "POST", headers: { Authorization: "Bearer proxy-injected", "content-type": "application/json" }, body: JSON.stringify({ enabled: true, previews_enabled: false }) })).json();
if (!s.success) { console.error(JSON.stringify(s.errors)); process.exit(1); }

const url = `https://${nome}.pevzinhogalo.workers.dev`;
Object.assign(lead, { projeto: nome, previa: url, publicadoEm: lead.publicadoEm || new Date().toISOString() });
writeFileSync(arq, JSON.stringify(lead, null, 2) + "\n");
console.log(url);
