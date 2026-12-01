// Uso: node scripts/gerar.mjs <slug>   (lê leads/<slug>.json e cria sites/<slug>/index.html)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { renderSite } from "../templates/site.mjs";

const slug = process.argv[2];
if (!slug) { console.error("Informe o slug do lead"); process.exit(1); }
const lead = JSON.parse(readFileSync(`leads/${slug}.json`, "utf8"));
mkdirSync(`sites/${slug}`, { recursive: true });
writeFileSync(`sites/${slug}/index.html`, renderSite(lead));
writeFileSync(`sites/${slug}/robots.txt`, lead.status === "cliente" ? "User-agent: *\nAllow: /\n" : "User-agent: *\nDisallow: /\n");
console.log(`Gerado: sites/${slug}/index.html`);
