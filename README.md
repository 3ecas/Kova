# Kova

A free online invoice generator with a paid **Pro** tier and ad-supported free tier.
Static site: plain HTML, CSS and JavaScript. No build step, no server, no database.

**Live:** https://3ecas.github.io/Kova/ (deployed automatically by GitHub Pages on every push to `main`)

## What's in it

| File | Purpose |
|---|---|
| `index.html` | Landing page: features, pricing, FAQ, SEO + structured data |
| `app.html` | The invoice editor (live preview, PDF download) |
| `config.js` | **All settings**: prices, checkout links, licence mode, AdSense, analytics |
| `assets/app.js` | Editor logic: calculations, autosave, PDF, history, clients, brand colour |
| `assets/license.js` | Pro licence activation (demo mode or Lemon Squeezy licence API) |
| `assets/site.js` | Shared UI: upgrade / licence modals, prices from config |
| `vendor/html2pdf.bundle.min.js` | Self-hosted PDF library (html2pdf.js 0.10.2, MIT) |
| `privacy.html`, `terms.html`, `404.html` | Legal + error pages |
| `robots.txt`, `sitemap.xml` | SEO |
| `BUSINESS_PLAN.md` | Launch plan, costs, revenue scenarios, traffic strategy |

## Template / SEO pages

The pages under `/templates/` and `/<slug>/` (e.g. `/uk-vat-invoice-template/`) are **generated**. Don't edit their HTML by hand.

- Content lives in `tools/pages.mjs`, `tools/pages-professions-2.mjs` and `tools/pages-batch-2.mjs`: one entry per page (title, intro, sections, FAQ, and the editor preset). `tools/pages.mjs` combines them and sets the hub's section order.
- Run `node tools/build-pages.mjs` to rebuild every page, the templates hub, `assets/presets.js`, `sitemap.xml` and the "Templates" block on the home page.
- Each page's **Create** button opens `app.html?preset=<slug>`, which pre-fills the editor (currency, tax, document type, sample items).
- The site URL used in canonical links and the sitemap comes from `brand.siteUrl` in `config.js`.

To add a page: copy an existing entry in `tools/pages.mjs`, change it, run the build, commit.

## Free vs Pro

- **Free:** unlimited invoices and PDFs, logo, 26 currencies, tax, discounts, autosaved drafts. Shows a small "Made with Kova" footer and an ad (or a "Go Pro" house ad if AdSense isn't set up).
- **Pro** ($6/mo or $39 lifetime): no branding, no ads, saved clients, invoice history with paid/unpaid tracking and duplication, custom brand colour.

All user data lives in the browser's `localStorage`. Nothing is sent to a server.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Going live with payments

Right now `config.js` is in **demo mode**: any key starting with `DEMO-` unlocks Pro.

1. Create a store at [lemonsqueezy.com](https://www.lemonsqueezy.com) (they act as merchant of record, so they handle global sales tax/VAT).
2. Create two products, **Kova Pro Monthly** (subscription, $6) and **Kova Pro Lifetime** (single payment, $39), and turn on **License keys** for both.
3. Copy each product's checkout URL into `checkout.monthlyUrl` / `checkout.lifetimeUrl` in `config.js`.
4. Set `licenseMode: "lemonsqueezy"` and `demoMode: false`.
5. Commit and push. GitHub Pages redeploys in about a minute.

Customers receive their licence key by email and paste it into **Have a licence key?** Keys are re-validated weekly, so cancelled or refunded keys lose Pro.

> Note: licence checks run in the browser, so a determined user could bypass them. That's normal for a low-cost tool like this. The goal is to make paying easier than cheating.

## Ads

After AdSense approves the site, set `ads.enabled: true` and fill in `adsenseClient` and `adsenseSlot`. Ads only show to free users. Before enabling ads for EU/UK visitors, set up a Google-certified consent banner (AdSense → Privacy & messaging).

## Custom domain

Buy a domain, add a `CNAME` file containing it (e.g. `kova.app`), point DNS at GitHub Pages, then replace `https://3ecas.github.io/Kova/` in `config.js`, `index.html`, `app.html`, `robots.txt` and `sitemap.xml`, and the `/Kova/` prefixes in `404.html`.
