// Builds the SEO template pages, the /templates/ hub, editor presets and sitemap.
// Usage (from the repo root):  node tools/build-pages.mjs
import fs from "node:fs";
import path from "node:path";
import { pages, groups } from "./pages.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

// Site URL comes from config.js so there's one place to change it.
const window = {}; eval(read("config.js")); // eslint-disable-line no-eval
const SITE = window.KOVA_CONFIG.brand.siteUrl.replace(/\/?$/, "/");

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LOCALE = { USD: "en-US", GBP: "en-GB", EUR: "en-IE", AUD: "en-AU", CAD: "en-CA", NZD: "en-NZ", INR: "en-IN", SGD: "en-SG" };
const money = (n, cur) => new Intl.NumberFormat(LOCALE[cur] || "en-US", { style: "currency", currency: cur }).format(n);
const TICK = '<svg class="check" viewBox="0 0 20 20" fill="currentColor"><path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"/></svg>';

// Check every page entry has what the template needs, so a typo fails loudly.
const slugs = new Set();
for (const p of pages) {
  for (const k of ["slug", "group", "name", "title", "description", "h1", "lede", "cta", "blurb", "preset", "sections", "faq"])
    if (!p[k]) throw new Error(`${p.slug || "?"}: missing "${k}"`);
  if (!groups[p.group]) throw new Error(`${p.slug}: unknown group ${p.group}`);
  if (slugs.has(p.slug)) throw new Error(`duplicate slug ${p.slug}`);
  slugs.add(p.slug);
}

function head({ title, description, canonical, base, schema = [] }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#4338ca">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/site.css">
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n")}
<script src="${base}config.js"></script>
</head>
<body>
<nav class="nav"><div class="container nav-inner">
  <a class="logo" href="${base}"><img class="logo-mark" src="${base}assets/logo.svg" alt="">Kova</a>
  <div class="nav-links">
    <a href="${base}templates/">Templates</a>
    <a href="${base}#pricing">Pricing</a>
    <a class="btn btn-primary btn-sm" href="${base}app.html">Create invoice</a>
  </div>
</div></nav>`;
}

function foot(base) {
  return `
<footer><div class="container foot">
  <a class="logo" href="${base}"><img class="logo-mark" src="${base}assets/logo.svg" alt="">Kova</a>
  <div class="foot-links">
    <a href="${base}app.html">Invoice generator</a><a href="${base}templates/">Templates</a><a href="${base}#pricing">Pricing</a>
    <a href="${base}privacy.html">Privacy</a><a href="${base}terms.html">Terms</a><a data-support-email href="#">Contact</a>
  </div>
  <div>© <span data-year></span> Kova</div>
</div></footer>
<script src="${base}assets/license.js"></script>
<script src="${base}assets/site.js"></script>
</body>
</html>
`;
}

function mock(p) {
  const pr = p.preset, cur = pr.currency || "USD";
  const lines = pr.items.map(([d, q, r]) => ({ d, q, amt: Math.round(q * r * 100) / 100 }));
  const sub = lines.reduce((a, l) => a + l.amt, 0);
  const rate = Number(pr.taxRate) || 0, tax = Math.round(sub * rate) / 100;
  const rate2 = Number(pr.tax2Rate) || 0, tax2 = Math.round(sub * rate2) / 100;
  const shown = lines.slice(0, 3);
  return `<div class="mock" aria-label="Example ${esc(p.name)} invoice">
      <div class="mock-top">
        <div class="mock-brand"><i></i><div>Your Business<div class="muted" style="font-weight:400">you@business.com</div></div></div>
        <div style="text-align:right"><h4>${esc((pr.docTitle || "Invoice").toUpperCase())}</h4><div class="muted">#INV-0001</div></div>
      </div>
      <table><thead><tr><th>Description</th><th class="r">Qty</th><th class="r">Amount</th></tr></thead><tbody>
        ${shown.map(l => `<tr><td>${esc(l.d)}</td><td class="r">${l.q}</td><td class="r">${money(l.amt, cur)}</td></tr>`).join("")}
      </tbody></table>
      ${rate ? `<div style="display:flex;justify-content:space-between" class="muted"><span>${esc(pr.taxLabel)} (${rate}%)</span><span>${money(tax, cur)}</span></div>` : ""}
      ${rate2 ? `<div style="display:flex;justify-content:space-between" class="muted"><span>${esc(pr.tax2Label)} (${rate2}%)</span><span>${money(tax2, cur)}</span></div>` : ""}
      <div class="mock-total"><span>Total</span><span>${money(sub + tax + tax2, cur)}</span></div>
      <div class="mock-badge">${TICK.replace('class="check"', 'class="check" style="color:#a5f3c4"')}Free · no sign-up</div>
    </div>`;
}

function related(p) {
  const same = pages.filter(x => x.group === p.group && x.slug !== p.slug);
  const other = pages.filter(x => x.group !== p.group);
  return [...same.slice(0, 3), ...other.filter(x => x.group === "guide" && x.slug !== p.slug).slice(0, 1), ...other].filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
}

function pageHtml(p) {
  const base = "../";
  const url = `${SITE}${p.slug}/`;
  const appUrl = `${base}app.html?preset=${p.slug}`;
  const schema = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Kova", item: SITE },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${SITE}templates/` },
      { "@type": "ListItem", position: 3, name: p.name, item: url } ] },
  ];
  const rel = related(p);
  return head({ title: p.title, description: p.description, canonical: url, base, schema }) + `

<header class="page-hero">
  <div class="container">
    <div class="crumbs"><a href="${base}">Kova</a><span>›</span><a href="${base}templates/">Templates</a><span>›</span><span>${esc(p.name)}</span></div>
    <div class="hero-grid">
      <div>
        <h1>${esc(p.h1)}</h1>
        <p class="lede">${esc(p.lede)}</p>
        <div class="hero-cta">
          <a class="btn btn-primary" href="${appUrl}">${esc(p.cta)} — free</a>
          <a class="btn btn-ghost" href="#guide">Read the guide</a>
        </div>
        <div class="hero-meta"><span>${TICK}No sign-up</span><span>${TICK}Instant PDF</span><span>${TICK}Private: stays on your device</span></div>
      </div>
      ${mock(p)}
    </div>
  </div>
</header>

<section id="guide" style="padding-top:64px">
  <div class="container prose-wrap">
    <article class="prose">
      ${p.sections.map(([h, html]) => `<h2>${esc(h)}</h2>\n${html.trim()}`).join("\n\n      ")}

      <h2>Frequently asked questions</h2>
      <div class="faq" style="margin:0">
        ${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </div>
    </article>
    <aside class="side">
      <div class="side-card">
        <h3>Use this template</h3>
        <p>Opens the editor pre-filled with this template: sample items, currency and tax. Change anything, then download your PDF.</p>
        <a class="btn btn-primary btn-block" href="${appUrl}">${esc(p.cta)}</a>
      </div>
      <div class="side-card">
        <h3>More templates</h3>
        <ul>${rel.slice(0, 5).map(r => `<li><a href="${base}${r.slug}/">${esc(r.name)}</a></li>`).join("")}<li><a href="${base}templates/">All templates →</a></li></ul>
      </div>
    </aside>
  </div>
</section>

<section class="soft">
  <div class="container">
    <div class="section-head" style="margin-bottom:32px"><h2 style="font-size:30px">Related templates &amp; guides</h2></div>
    <div class="tcards">
      ${rel.map(r => `<a class="tcard" href="${base}${r.slug}/"><b>${esc(r.name)}</b><span>${esc(r.blurb)}</span></a>`).join("\n      ")}
    </div>
  </div>
</section>

<section>
  <div class="container">
    <div class="cta">
      <h2>Ready to send your invoice?</h2>
      <p>Free, private and ready in under a minute. No sign-up required.</p>
      <a class="btn btn-primary" href="${appUrl}">${esc(p.cta)}</a>
    </div>
  </div>
</section>
` + foot(base);
}

function hubHtml() {
  const base = "../";
  const url = `${SITE}templates/`;
  const schema = [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Free invoice templates", url,
    hasPart: pages.map(p => ({ "@type": "WebPage", name: p.h1, url: `${SITE}${p.slug}/` })) }];
  return head({ title: "Free Invoice Templates by Profession & Country | Kova",
    description: "Free invoice templates for freelancers, designers, photographers, contractors and more, plus UK VAT, EU VAT and Australian GST templates. Download as PDF.",
    canonical: url, base, schema }) + `

<header class="page-hero">
  <div class="container">
    <div class="crumbs"><a href="${base}">Kova</a><span>›</span><span>Templates</span></div>
    <h1>Free invoice templates</h1>
    <p class="lede">Pick a template for your profession or country. It opens pre-filled in the editor, ready to customise and download as a PDF. Free, no sign-up.</p>
  </div>
</header>
<section style="padding-top:24px">
  <div class="container">
    ${Object.entries(groups).map(([g, label]) => `<h2 class="tcat">${esc(label)}</h2>
    <div class="tcards">
      ${pages.filter(p => p.group === g).map(p => `<a class="tcard" href="${base}${p.slug}/"><b>${esc(p.name)}</b><span>${esc(p.blurb)}</span></a>`).join("\n      ")}
    </div>`).join("\n    ")}
    <div class="cta" style="margin-top:64px">
      <h2>Don't see your profession?</h2>
      <p>The blank editor works for any kind of invoice.</p>
      <a class="btn btn-primary" href="${base}app.html">Start a blank invoice</a>
    </div>
  </div>
</section>
` + foot(base);
}

// ---- write pages ----
for (const p of pages) write(`${p.slug}/index.html`, pageHtml(p));
write("templates/index.html", hubHtml());

// ---- editor presets ----
const presets = Object.fromEntries(pages.map(p => [p.slug, { name: p.name, ...p.preset }]));
write("assets/presets.js", `/* Generated by tools/build-pages.mjs. Do not edit by hand. */\nwindow.KOVA_PRESETS = ${JSON.stringify(presets, null, 1)};\n`);

// ---- sitemap ----
const today = new Date().toISOString().slice(0, 10);
const urls = [["", "1.0"], ["app.html", "0.9"], ["templates/", "0.8"], ...pages.map(p => [`${p.slug}/`, "0.8"]), ["privacy.html", "0.2"], ["terms.html", "0.2"]];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`);

// ---- popular templates block on the home page ----
const START = "<!-- TEMPLATES:START -->", END = "<!-- TEMPLATES:END -->";
let home = read("index.html");
if (home.includes(START)) {
  const pick = ["freelance-invoice-template", "graphic-design-invoice-template", "photography-invoice-template", "contractor-invoice-template", "uk-vat-invoice-template", "how-to-write-an-invoice"]
    .map(s => pages.find(p => p.slug === s)).filter(Boolean);
  const block = `${START}
    <div class="tcards">
      ${pick.map(p => `<a class="tcard" href="${p.slug}/"><b>${esc(p.name)}</b><span>${esc(p.blurb)}</span></a>`).join("\n      ")}
    </div>
    ${END}`;
  home = home.slice(0, home.indexOf(START)) + block + home.slice(home.indexOf(END) + END.length);
  write("index.html", home);
}

console.log(`Built ${pages.length} pages + templates hub, presets.js and sitemap.xml (${urls.length} URLs) for ${SITE}`);
