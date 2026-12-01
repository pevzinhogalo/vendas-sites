import { temas } from "./temas.mjs";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const estrelas = (n = 5) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));

export function renderSite(l) {
  const t = temas[l.nicho] || temas.servicos;
  const cta = l.cta || t.cta;
  const msg = encodeURIComponent(l.mensagemWhats || `Olá! Vim pelo site da ${l.nome} e gostaria de mais informações.`);
  const wa = l.whatsapp ? `https://wa.me/${l.whatsapp}?text=${msg}` : `tel:${(l.telefone || "").replace(/\D/g, "")}`;
  const local = [l.endereco, l.bairro, `${l.cidade || ""} - ${l.uf || ""}`].filter(Boolean).join(", ");
  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(l.mapsQuery || `${l.nome}, ${local}`)}&output=embed`;
  const heroTxt = t.heroEscuro ? "#ffffff" : t.texto;
  const heroSuave = t.heroEscuro ? "rgba(255,255,255,.8)" : t.suave;
  const destaque = t.destaque || t.cor;
  const titulo = l.seoTitulo || `${l.nome} | ${l.categoria || ""} em ${l.cidade}`.replace(" |  em", " em");
  const descricao = l.seoDescricao || l.subtitulo || "";

  const schema = {
    "@context": "https://schema.org",
    "@type": l.schemaTipo || "LocalBusiness",
    name: l.nome,
    telephone: l.telefone,
    address: { "@type": "PostalAddress", streetAddress: l.endereco, addressLocality: l.cidade, addressRegion: l.uf, addressCountry: "BR" },
    ...(l.nota && l.avaliacoes ? { aggregateRating: { "@type": "AggregateRating", ratingValue: l.nota, reviewCount: l.avaliacoes } } : {}),
  };

  const servicos = (l.servicos || []).map((s) => `
        <article class="card">
          <h3>${esc(s.nome)}</h3>
          <p>${esc(s.descricao || "")}</p>
          ${s.preco ? `<span class="preco">${esc(s.preco)}</span>` : ""}
        </article>`).join("");

  const diferenciais = (l.diferenciais || []).map((d) => `<li>${esc(d)}</li>`).join("");

  const depoimentos = (l.depoimentos || []).map((d) => `
        <figure class="card depo">
          <div class="stars" aria-label="${d.nota || 5} estrelas">${estrelas(d.nota || 5)}</div>
          <blockquote>“${esc(d.texto)}”</blockquote>
          <figcaption>${esc(d.autor)}</figcaption>
        </figure>`).join("");

  const fotos = (l.fotos || []).map((f) => `<img src="${esc(f)}" alt="${esc(l.nome)}" loading="lazy">`).join("");

  const horario = (l.horario || []).map(([d, h]) => `<tr><td>${esc(d)}</td><td>${esc(h)}</td></tr>`).join("");

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<meta property="og:title" content="${esc(l.nome)}">
<meta property="og:description" content="${esc(descricao)}">
<meta name="theme-color" content="${t.cor}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${t.fontes}&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>
:root{--bg:${t.bg};--bg2:${t.bg2};--tx:${t.texto};--sv:${t.suave};--c:${t.cor};--ct:${t.corTexto};--d:${destaque};--ft:${t.fonteTitulo};--fx:${t.fonteTexto}}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--tx);font-family:var(--fx);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 20px}
header{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid color-mix(in srgb,var(--tx) 8%,transparent)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.logo{font-family:var(--ft);font-weight:800;font-size:1.25rem;text-decoration:none;letter-spacing:.01em}
nav{display:flex;gap:22px;font-size:.95rem}
nav a{text-decoration:none;color:var(--sv)}nav a:hover{color:var(--tx)}
.btn{display:inline-flex;align-items:center;gap:8px;background:var(--c);color:var(--ct);text-decoration:none;font-weight:600;padding:14px 26px;border-radius:999px;transition:transform .15s,box-shadow .15s}
.btn:hover{transform:translateY(-2px);box-shadow:0 10px 24px -10px var(--c)}
.btn.sm{padding:10px 18px;font-size:.9rem}
.btn.ghost{background:transparent;color:inherit;border:1.5px solid currentColor}
.hero{background:${t.heroBg};color:${heroTxt};padding:96px 0 88px}
.hero .tag{display:inline-block;font-size:.85rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${t.heroEscuro ? destaque : "var(--c)"};margin-bottom:18px}
.hero h1{font-family:var(--ft);font-size:clamp(2.2rem,5.5vw,4rem);line-height:1.08;max-width:15ch;margin-bottom:20px}
.hero p{font-size:1.15rem;color:${heroSuave};max-width:52ch;margin-bottom:32px}
.hero .acoes{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.rating{display:flex;align-items:center;gap:10px;margin-top:34px;font-size:.95rem;color:${heroSuave}}
.rating b{color:${heroTxt};font-size:1.1rem}
.stars{color:#f5b301;letter-spacing:2px}
section{padding:84px 0}
section.alt{background:var(--bg2)}
.kicker{color:var(--c);font-weight:600;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase}
${t.heroEscuro && t.destaque ? ".kicker{color:var(--d)}" : ""}
h2{font-family:var(--ft);font-size:clamp(1.8rem,3.6vw,2.6rem);line-height:1.15;margin:8px 0 18px}
.lead{color:var(--sv);font-size:1.08rem;max-width:62ch}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;margin-top:40px}
.card{background:var(--bg);border:1px solid color-mix(in srgb,var(--tx) 10%,transparent);border-radius:18px;padding:28px}
section.alt .card{background:var(--bg)}
.card h3{font-family:var(--ft);font-size:1.2rem;margin-bottom:8px}
.card p{color:var(--sv);font-size:.98rem}
.preco{display:inline-block;margin-top:14px;font-weight:700;color:var(--c)}
.sobre{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.lista{list-style:none;display:grid;gap:12px;margin-top:24px}
.lista li{padding-left:30px;position:relative}
.lista li:before{content:"✓";position:absolute;left:0;top:0;color:var(--c);font-weight:800}
.selo{background:var(--c);color:var(--ct);border-radius:24px;padding:40px;text-align:center}
.selo .num{font-family:var(--ft);font-size:4rem;font-weight:800;line-height:1}
.selo p{opacity:.9;margin-top:10px}
.depo blockquote{margin:12px 0 16px;font-size:1.02rem}
.depo figcaption{font-weight:600;color:var(--sv);font-size:.92rem}
.galeria{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:36px}
.galeria img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px}
.contato{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}
.info p{margin:6px 0;color:var(--sv)}.info strong{color:var(--tx)}
table{width:100%;border-collapse:collapse;margin-top:16px}
td{padding:10px 0;border-bottom:1px solid color-mix(in srgb,var(--tx) 10%,transparent)}
td:last-child{text-align:right;font-weight:600}
iframe{width:100%;height:360px;border:0;border-radius:18px}
.final{text-align:center;background:var(--c);color:var(--ct)}
.final h2{margin-bottom:12px}.final p{opacity:.9;margin-bottom:28px}
.final .btn{background:var(--ct);color:var(--c)}
footer{padding:32px 0;font-size:.88rem;color:var(--sv);text-align:center}
.wa{position:fixed;right:18px;bottom:18px;z-index:20;width:60px;height:60px;border-radius:50%;background:#25d366;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.wa svg{width:32px;height:32px;fill:#fff}
@media (max-width:820px){nav{display:none}.sobre,.contato{grid-template-columns:1fr}.hero{padding:64px 0}section{padding:64px 0}header .btn.sm{display:none}}
</style>
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="#">${esc(l.nome)}</a>
  <nav><a href="#servicos">Serviços</a><a href="#sobre">Sobre</a>${depoimentos ? '<a href="#depoimentos">Avaliações</a>' : ""}<a href="#contato">Contato</a></nav>
  <a class="btn sm" href="${wa}">${esc(cta)}</a>
</div></header>

<section class="hero"><div class="wrap">
  <span class="tag">${esc(l.categoria || "")}${l.bairro ? " · " + esc(l.bairro) : ""} · ${esc(l.cidade || "")}</span>
  <h1>${esc(l.slogan)}</h1>
  <p>${esc(l.subtitulo)}</p>
  <div class="acoes">
    <a class="btn" href="${wa}">${esc(cta)} pelo WhatsApp</a>
    <a class="btn ghost" href="#servicos">Ver serviços</a>
  </div>
  ${l.nota ? `<div class="rating"><span class="stars">${estrelas(l.nota)}</span><b>${String(l.nota).replace(".", ",")}</b>${l.avaliacoes ? `<span>· ${l.avaliacoes} avaliações no Google</span>` : ""}</div>` : ""}
</div></section>

<section id="servicos"><div class="wrap">
  <span class="kicker">O que fazemos</span>
  <h2>${esc(l.tituloServicos || "Nossos serviços")}</h2>
  ${l.introServicos ? `<p class="lead">${esc(l.introServicos)}</p>` : ""}
  <div class="grid">${servicos}</div>
</div></section>

<section id="sobre" class="alt"><div class="wrap sobre">
  <div>
    <span class="kicker">Sobre</span>
    <h2>${esc(l.tituloSobre || `Conheça a ${l.nome}`)}</h2>
    <p class="lead">${esc(l.sobre)}</p>
    ${diferenciais ? `<ul class="lista">${diferenciais}</ul>` : ""}
  </div>
  <div class="selo">
    ${l.nota ? `<div class="num">${String(l.nota).replace(".", ",")}</div><div class="stars" style="color:inherit">${estrelas(l.nota)}</div><p>${l.avaliacoes ? `${l.avaliacoes} clientes avaliaram no Google` : "Avaliação no Google"}</p>` : `<div class="num">${t.icone}</div><p>${esc(l.categoria || "")} em ${esc(l.cidade || "")}</p>`}
  </div>
</div></section>

${fotos ? `<section><div class="wrap"><span class="kicker">Galeria</span><h2>Nosso espaço</h2><div class="galeria">${fotos}</div></div></section>` : ""}

${depoimentos ? `<section id="depoimentos" class="${fotos ? "alt" : ""}"><div class="wrap">
  <span class="kicker">Avaliações</span>
  <h2>O que dizem nossos clientes</h2>
  <div class="grid">${depoimentos}</div>
</div></section>` : ""}

<section id="contato" class="${!fotos && depoimentos ? "alt" : ""}"><div class="wrap contato">
  <div class="info">
    <span class="kicker">Contato</span>
    <h2>Onde estamos</h2>
    <p><strong>Endereço:</strong> ${esc(local)}</p>
    ${l.telefone ? `<p><strong>Telefone:</strong> <a href="tel:${l.telefone.replace(/\D/g, "")}">${esc(l.telefone)}</a></p>` : ""}
    ${l.instagram ? `<p><strong>Instagram:</strong> <a href="https://instagram.com/${esc(l.instagram)}" target="_blank" rel="noopener">@${esc(l.instagram)}</a></p>` : ""}
    ${horario ? `<table>${horario}</table>` : ""}
  </div>
  <iframe src="${mapa}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa"></iframe>
</div></section>

<section class="final"><div class="wrap">
  <h2>${esc(l.chamadaFinal || "Vamos conversar?")}</h2>
  <p>${esc(l.subChamadaFinal || "Atendimento rápido pelo WhatsApp.")}</p>
  <a class="btn" href="${wa}">${esc(cta)}</a>
</div></section>

<footer><div class="wrap">© ${new Date().getFullYear()} ${esc(l.nome)} · ${esc(local)}</div></footer>

<a class="wa" href="${wa}" aria-label="WhatsApp"><svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.2-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.6 1.2 3.2 1.4 3.4.2.2 2.3 3.6 5.7 5 2.8 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a>
</body>
</html>`;
}
