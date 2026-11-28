# Kova

A free online invoice generator with a paid **Pro** tier and an ad-supported free tier.
Static website: HTML, CSS and JavaScript, with a small build step and no server or database.

**Live:** https://3ecas.github.io/Kova/ (built and deployed by GitHub Actions on every push to `main`)

## Quick start

```bash
npm start          # build into dist/ and preview at http://localhost:8000/Kova/
npm run build      # build only
```

Requires Node.js 20+. There are no dependencies to install.

## Project structure

```
src/                          ← everything you edit
├── config.js                 ← ALL settings: prices, checkout links, licence mode, ads, analytics, site URL
├── pages/                    ← one HTML file per page (settings header + page body)
│   ├── index.html            landing page
│   ├── app.html              the invoice editor
│   ├── templates/index.html  templates hub
│   ├── privacy.html, terms.html, 404.html
├── layouts/
│   ├── base.html             the <html>/<head> shell that wraps every page
│   └── template-page.html    layout for the 50 template & guide pages
├── partials/                 ← shared HTML snippets, included with {{> name}}
│   ├── nav.html, footer.html, modals.html (upgrade + licence pop-ups)
│   ├── invoice-sheet.html    the A4 invoice document (preview + PDF)
│   ├── mock-invoice.html, tcard.html
│   └── icons/                small SVG icons
├── content/                  ← text for the 50 template & guide pages
│   ├── index.mjs             groups, page order, field reference
│   ├── professions.mjs, countries.mjs, documents.mjs, guides.mjs
├── css/
│   ├── base.css              design tokens, reset, typography, buttons, forms, utilities
│   ├── components.css        nav, footer, cards, FAQ, call-to-action, pop-ups, example invoice
│   ├── invoice.css           the invoice document (print-safe)
│   └── pages/                home.css, content.css (templates/guides/legal), editor.css
├── js/
│   ├── site.js               entry point for public pages
│   ├── editor.js             entry point for the editor
│   ├── lib/                  dom.js, format.js, storage.js (generic helpers)
│   ├── core/license.js       Pro licences (demo keys or Lemon Squeezy)
│   ├── ui/                   nav, pop-ups, toast, analytics
│   ├── editor/               one module per editor feature: state, calc, form, items, logo,
│   │                         preview, pdf, history, clients, brand, ads, pro, presets, main
│   └── data/                 currencies, colours (+ presets.js, generated)
├── img/                      logo + favicon
├── seo/                      sitemap.xml + robots.txt templates
└── static/                   copied to the site root as-is (vendor/html2pdf.bundle.min.js, .nojekyll)

tools/
├── build.mjs                 builds src/ → dist/
├── serve.mjs                 local preview server
└── lib/template.mjs          tiny template engine ({{var}}, {{#loop}}, {{> partial}})

dist/                         ← generated website (not committed; GitHub builds it)
```

### How the pieces fit together

- **HTML is only in `.html` files.** Pages include shared parts with `{{> nav}}`, `{{> footer}}` and so on, so the nav is written once, not copied into 55 pages.
- **CSS is only in `.css` files.** There are no inline `style=""` attributes. Each page loads `base.css` + `components.css`, plus its own page stylesheet.
- **JavaScript never builds HTML from strings.** The editor's markup (invoice document, item rows, history cards) lives in `app.html` / `partials/invoice-sheet.html`. JS fills in `[data-slot]` elements, toggles `[data-group]` elements, and clones `<template>` elements.
- **JSON-LD structured data** (for Google rich results) is set in each page's settings header and output into the page `<head>` by the build.

### A page file

```html
---
{
  "title": "Page title | Kova",
  "description": "Search result snippet.",
  "css": ["pages/content.css"],
  "priority": "0.5"
}
---
<main class="legal">…page HTML… {{config.brand.supportEmail}} …</main>
```

Settings: `title`, `ogTitle`, `description`, `css`, `modules` (JS entry, default `site.js`), `vendor` (classic scripts), `schema` (JSON-LD), `nav`/`footer` (`false` to hide), `bodyClass`, `robots`, `canonical` (`false` to omit), `priority` (sitemap), `home`, `absoluteBase` (404 page).

## Template & guide pages

The 50 pages such as `/uk-vat-invoice-template/` are generated from `src/content/*.mjs` using `src/layouts/template-page.html`. Each page's **Create** button opens `app.html?preset=<slug>`, which pre-fills the editor (currency, taxes, document type, sample items).

**To add a page:** copy an entry in the right `src/content/*.mjs` file, change it, run `npm run build` to check it, then commit. The sitemap, templates hub, related links and editor presets update automatically.

## Free vs Pro

- **Free:** unlimited invoices and PDFs, logo, 26 currencies, tax (incl. a second tax), discounts, quotes/estimates/receipts, autosaved drafts. Shows a small "Made with Kova" footer and an ad (or a "Go Pro" house ad if AdSense isn't set up).
- **Pro** ($6/mo or $39 lifetime): no branding, no ads, saved clients, invoice history with paid/unpaid tracking and duplication, custom brand colour.

All user data lives in the browser's `localStorage`. Nothing is sent to a server.

## Going live with payments

`src/config.js` is in **demo mode**: any key starting with `DEMO-` unlocks Pro.

1. Create a store at [lemonsqueezy.com](https://www.lemonsqueezy.com). They act as merchant of record, so they handle global sales tax/VAT.
2. Create two products, **Kova Pro Monthly** (subscription, $6) and **Kova Pro Lifetime** (single payment, $39), and turn on **License keys** for both.
3. Copy each product's checkout URL into `checkout.monthlyUrl` / `checkout.lifetimeUrl` in `src/config.js`.
4. Set `licenseMode: "lemonsqueezy"` and `demoMode: false`.
5. Commit and push. GitHub rebuilds and redeploys in about a minute.

Customers receive their licence key by email and paste it into **Have a licence key?** Keys are re-validated weekly, so cancelled or refunded keys lose Pro.

> Licence checks run in the browser, so a determined user could bypass them. That's normal for a low-cost tool. The goal is to make paying easier than cheating.

## Ads

After AdSense approves the site, set `ads.enabled: true` and fill in `adsenseClient` and `adsenseSlot` in `src/config.js`. Ads only show to free users. Before enabling ads for EU/UK visitors, set up a Google-certified consent banner (AdSense → Privacy & messaging).

## Custom domain

1. Buy the domain and point its DNS at GitHub Pages.
2. Create `src/static/CNAME` containing just the domain (e.g. `kova.app`).
3. Set `brand.siteUrl` in `src/config.js` to `https://kova.app/`.
4. In the repo: Settings → Pages → Custom domain.

Canonical links, the sitemap, robots.txt and the 404 page all follow `siteUrl` automatically.
