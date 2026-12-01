// Builds the website from src/ into dist/.   Usage: npm run build
//
//   src/pages/**.html     hand-written pages (JSON settings header + HTML body)
//   src/content/*.mjs     data for the 50 template/guide pages
//   src/layouts/          page shells (base.html wraps every page)
//   src/partials/         shared HTML snippets: nav, footer, modals, icons…
//   src/css, js, img      copied as-is
//   src/static/           copied to the site root (vendor libraries, .nojekyll)
//   src/seo/              sitemap.xml + robots.txt templates
//
// GitHub Actions runs this on every push and deploys dist/ (see .github/workflows/static.yml).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRenderer } from "./lib/template.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const DIST = path.join(ROOT, "dist");

const { default: CONFIG } = await import(pathToFileURL(path.join(SRC, "config.js")));
const content = await import(pathToFileURL(path.join(SRC, "content", "index.mjs")));

const SITE = CONFIG.brand.siteUrl.replace(/\/?$/, "/");   // https://3ecas.github.io/Kova/
const SITE_PATH = new URL(SITE).pathname;                  // /Kova/
const BASE_CSS = ["base.css", "components.css"];

// ---------------------------------------------------------------- file helpers
const read = f => fs.readFileSync(f, "utf8");
const write = (rel, data) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const walk = dir => fs.readdirSync(dir, { withFileTypes: true })
  .flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const copyDir = (from, to) => fs.cpSync(from, path.join(DIST, to), { recursive: true });

// ---------------------------------------------------------------- templates
const partials = Object.fromEntries(walk(path.join(SRC, "partials"))
  .map(f => [path.relative(path.join(SRC, "partials"), f).replace(/\\/g, "/").replace(/\.html$/, ""), read(f).replace(/\n$/, "")]));
const render = createRenderer(partials);
const LAYOUT = read(path.join(SRC, "layouts", "base.html"));
const TEMPLATE_PAGE = read(path.join(SRC, "layouts", "template-page.html"));

// ---------------------------------------------------------------- content checks
const REQUIRED = ["slug", "name", "title", "description", "h1", "lede", "cta", "blurb", "preset", "sections", "faq"];
const slugs = new Set();
for (const p of content.pages) {
  for (const k of REQUIRED) if (!p[k]) throw new Error(`content: ${p.slug || "?"} is missing "${k}"`);
  if (slugs.has(p.slug)) throw new Error(`content: duplicate slug "${p.slug}"`);
  slugs.add(p.slug);
}
const bySlug = slug => {
  const p = content.pages.find(x => x.slug === slug);
  if (!p) throw new Error(`content: unknown slug "${slug}"`);
  return p;
};

// ---------------------------------------------------------------- data for every page
const PUBLISHER_ID = (CONFIG.ads && CONFIG.ads.publisherId) || "";
const GLOBAL = {
  config: CONFIG,
  adsense: PUBLISHER_ID ? { publisherId: PUBLISHER_ID, client: "ca-" + PUBLISHER_ID, slots: CONFIG.ads.slots || {} } : null,
  site: { url: SITE },
  year: new Date().getFullYear(),
  groups: content.groups,
  popular: content.popular.map(bySlug),
  templateCount: content.pages.length,
};

const NAMED_SCHEMA = {
  templatesCollection: {
    "@context": "https://schema.org", "@type": "CollectionPage", name: "Free invoice templates", url: `${SITE}templates/`,
    hasPart: content.pages.map(p => ({ "@type": "WebPage", name: p.h1, url: `${SITE}${p.slug}/` })),
  },
};

// ---------------------------------------------------------------- page rendering
const sitemap = [];

/** outFile is relative to dist/, e.g. "index.html" or "plumber-invoice-template/index.html". */
function renderPage({ outFile, page, body, data = {} }) {
  const depth = outFile.split("/").length - 1;
  const base = page.absoluteBase ? SITE_PATH : depth ? "../".repeat(depth) : "./";
  const urlPath = outFile.replace(/index\.html$/, "");
  const canonical = page.canonical === false ? null : SITE + urlPath;
  const ctx = {
    ...GLOBAL, ...data,
    page: { ogTitle: page.title, ...page },
    base,
    homeHref: page.home ? "" : base,   // "#faq" on the home page, "../#faq" elsewhere
    canonical,
    ogType: page.ogType || "website",
  };
  const html = render(LAYOUT, {
    ...ctx,
    content: render(body, ctx, outFile),
    stylesheets: [...BASE_CSS, ...(page.css || [])],
    vendorScripts: page.vendor || [],
    modules: page.modules || ["site.js"],
    schema: (page.schema || []).map(s => JSON.stringify(typeof s === "string" ? NAMED_SCHEMA[s] : s)),
    showNav: page.nav !== false,
    showFooter: page.footer !== false,
  }, "layouts/base.html");
  write(outFile, html);
  if (canonical && page.robots !== "noindex") sitemap.push({ loc: canonical, priority: page.priority || "0.5" });
}

/** A page file = JSON settings between --- lines, then the HTML body. */
function readPageFile(file) {
  const source = read(file);
  const m = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${file}: missing the --- settings header`);
  const page = JSON.parse(render(m[1], GLOBAL, file));
  return { page, body: source.slice(m[0].length) };
}

// ---------------------------------------------------------------- template page helpers
const LOCALE = { USD: "en-US", GBP: "en-GB", EUR: "en-IE", AUD: "en-AU", CAD: "en-CA", NZD: "en-NZ", INR: "en-IN", SGD: "en-SG" };
const money = (n, cur) => new Intl.NumberFormat(LOCALE[cur] || "en-US", { style: "currency", currency: cur }).format(n);

/** The example invoice in each template page's header. */
function mockInvoice(preset) {
  const cur = preset.currency || "USD";
  const lines = preset.items.map(([desc, qty, rate]) => ({ desc, qty, amt: Math.round(qty * rate * 100) / 100 }));
  const sub = lines.reduce((a, l) => a + l.amt, 0);
  const taxes = [[preset.taxLabel, preset.taxRate], [preset.tax2Label, preset.tax2Rate]]
    .map(([label, rate]) => ({ label, rate: Number(rate) || 0 }))
    .filter(t => t.rate)
    .map(t => ({ ...t, value: Math.round(sub * t.rate) / 100 }));
  return {
    title: (preset.docTitle || "Invoice").toUpperCase(),
    rows: lines.slice(0, 3).map(l => ({ desc: l.desc, qty: l.qty, amount: money(l.amt, cur) })),
    taxes: taxes.map(t => ({ label: t.label, rate: t.rate, amount: money(t.value, cur) })),
    total: money(sub + taxes.reduce((a, t) => a + t.value, 0), cur),
  };
}

/** Related pages: same group first, then a guide, then anything else. */
function relatedTo(p) {
  const same = content.pages.filter(x => x.group === p.group && x.slug !== p.slug);
  const other = content.pages.filter(x => x.group !== p.group);
  const guide = other.filter(x => x.group === "guide").slice(0, 1);
  return [...same.slice(0, 3), ...guide, ...other].filter((x, i, a) => a.indexOf(x) === i).slice(0, 6);
}

function templatePageSchema(p) {
  const url = `${SITE}${p.slug}/`;
  return [
    { "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Kova", item: SITE },
      { "@type": "ListItem", position: 2, name: "Templates", item: `${SITE}templates/` },
      { "@type": "ListItem", position: 3, name: p.name, item: url } ] },
  ];
}

// ================================================================ BUILD
fs.rmSync(DIST, { recursive: true, force: true });

// 1. Static files
copyDir(path.join(SRC, "css"), "css");
copyDir(path.join(SRC, "js"), "js");
copyDir(path.join(SRC, "img"), "img");
copyDir(path.join(SRC, "static"), ".");
fs.copyFileSync(path.join(SRC, "config.js"), path.join(DIST, "config.js"));

// 2. Hand-written pages
const pagesDir = path.join(SRC, "pages");
for (const file of walk(pagesDir)) {
  const { page, body } = readPageFile(file);
  renderPage({ outFile: path.relative(pagesDir, file).replace(/\\/g, "/"), page, body });
}

// 3. Template & guide pages
for (const p of content.pages) {
  const related = relatedTo(p);
  renderPage({
    outFile: `${p.slug}/index.html`,
    page: { title: p.title, description: p.description, ogType: "article", css: ["pages/content.css"], schema: templatePageSchema(p), priority: "0.8" },
    body: TEMPLATE_PAGE,
    data: {
      tpl: { ...p, sections: p.sections.map(([h, html]) => ({ h, html: html.trim() })), faq: p.faq.map(([q, a]) => ({ q, a })) },
      mock: mockInvoice(p.preset),
      related,
      sideLinks: related.slice(0, 5),
      appUrl: `../app.html?preset=${p.slug}`,
    },
  });
}

// 4. Editor presets (what each template pre-fills)
const presets = Object.fromEntries(content.pages.map(p => [p.slug, { name: p.name, ...p.preset }]));
write("js/data/presets.js", `/* Generated by tools/build.mjs from src/content/. Do not edit. */\nexport default ${JSON.stringify(presets, null, 1)};\n`);

// 5. SEO files
const lastmod = new Date().toISOString().slice(0, 10);
sitemap.sort((a, b) => b.priority - a.priority);
write("sitemap.xml", render(read(path.join(SRC, "seo", "sitemap.xml")), { urls: sitemap, lastmod }));
write("robots.txt", render(read(path.join(SRC, "seo", "robots.txt")), GLOBAL));
if (PUBLISHER_ID) write("ads.txt", render(read(path.join(SRC, "seo", "ads.txt")), GLOBAL));

console.log(`Built ${sitemap.length} pages (${content.pages.length} templates) for ${SITE} → dist/`);
