# Kova

A free online invoice generator, supported by ads. No accounts, no paid plans, no branding on users' invoices.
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
├── config.js                 ← ALL settings: site URL, contact email, ads, analytics
├── pages/                    ← one HTML file per page (settings header + page body)
│   ├── index.html            landing page
│   ├── app.html              the invoice editor
│   ├── templates/index.html  templates hub
│   ├── privacy.html, terms.html, 404.html
├── layouts/
│   ├── base.html             the <html>/<head> shell that wraps every page
│   └── template-page.html    layout for the 50 template & guide pages
├── partials/                 ← shared HTML snippets, included with {{> name}}
│   ├── nav.html, footer.html, ad-unit.html
│   ├── invoice-sheet.html    the A4 invoice document (preview + PDF)
│   ├── mock-invoice.html, tcard.html
│   └── icons/                small SVG icons
├── content/                  ← text for the 50 template & guide pages
│   ├── index.mjs             groups, page order, field reference
│   ├── professions.mjs, countries.mjs, documents.mjs, guides.mjs
├── css/
│   ├── base.css              design tokens, reset, typography, buttons, forms, utilities
│   ├── components.css        nav, footer, cards, FAQ, call-to-action, example invoice
│   ├── invoice.css           the invoice document (print-safe)
│   └── pages/                home.css, content.css (templates/guides/legal), editor.css
├── js/
│   ├── site.js               entry point for public pages
│   ├── editor.js             entry point for the editor
│   ├── lib/                  dom.js, format.js, storage.js (generic helpers)
│   ├── ui/                   nav, toast, analytics, ads
│   ├── editor/               one module per editor feature: state, calc, form, items, logo,
│   │                         preview, pdf, history, clients, brand, presets, main
│   └── data/                 currencies, colours (+ presets.js, generated)
├── img/                      logo + favicon
├── seo/                      sitemap.xml, robots.txt and ads.txt templates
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

## Features (all free)

Unlimited invoices and PDFs, logo, brand colour, 26 currencies, tax (incl. a second tax), discounts, quotes / estimates / receipts / proforma / commercial invoices, autosaved drafts, saved clients, and invoice history with paid/unpaid tracking and duplication. Invoices never show Kova branding.

All user data lives in the browser's `localStorage`. Nothing is sent to a server.

## Ads

Kova earns money from Google AdSense on the website (never on invoices). Set up in `src/config.js`:

- `ads.publisherId` (already set): every page loads the AdSense code, and `ads.txt` is generated with your ID. AdSense needs both to review and approve the site. **Auto ads** are switched on inside AdSense, not in the code.
- `ads.slots` (optional): to place ads in fixed spots, create display ad units in AdSense (Ads → By ad unit) and paste their IDs: `editor` (under the editor form), `article` (after each template/guide article), `sidebar` (template/guide sidebar). Empty means no fixed ad there.

AdSense only accepts sites on your own domain (not `*.github.io`), and `ads.txt` must be at the domain root, so set up the custom domain first. For EU/UK visitors, turn on Google's consent message in AdSense (Privacy & messaging → European regulations).

## Custom domain

1. Buy the domain and point its DNS at GitHub Pages.
2. Create `src/static/CNAME` containing just the domain (e.g. `kova.app`).
3. Set `brand.siteUrl` in `src/config.js` to `https://kova.app/`.
4. In the repo: Settings → Pages → Custom domain.

Canonical links, the sitemap, robots.txt and the 404 page all follow `siteUrl` automatically.
