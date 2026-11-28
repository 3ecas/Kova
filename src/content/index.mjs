// Content for the SEO template & guide pages (one page per entry).
//
// Each entry becomes /<slug>/index.html, built with layouts/template-page.html.
//
//   slug        URL: /<slug>/
//   name        short label for cards, links and the editor's "template loaded" message
//   title       <title> (search result headline)
//   description meta description (search result snippet)
//   h1, lede    page heading and intro
//   cta         button text, e.g. "Create a plumbing invoice"
//   blurb       one-liner shown on template cards
//   preset      what the editor is pre-filled with (currency, taxLabel, taxRate,
//               tax2Label, tax2Rate, docTitle, dueDays, notes, payment,
//               items: [description, quantity, rate])
//   sections    [heading, html] pairs: the article body
//   faq         [question, answer] pairs (also emitted as FAQPage schema)
//
// To add a page: add an entry to the right file, run `npm run build`, commit.

import professions from "./professions.mjs";
import countries from "./countries.mjs";
import documents from "./documents.mjs";
import guides from "./guides.mjs";

// Order here = order of sections on the /templates/ hub.
export const groups = [
  { key: "profession", label: "Invoice templates by profession", pages: professions },
  { key: "country", label: "Invoice templates by country & tax", pages: countries },
  { key: "document", label: "Receipts, quotes & other documents", pages: documents },
  { key: "guide", label: "Invoicing guides", pages: guides },
];

export const pages = groups.flatMap(g => g.pages.map(p => ({ ...p, group: g.key })));

// Shown in the "Templates" section of the home page.
export const popular = [
  "freelance-invoice-template", "graphic-design-invoice-template", "photography-invoice-template",
  "contractor-invoice-template", "uk-vat-invoice-template", "how-to-write-an-invoice",
];
