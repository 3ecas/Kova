/* Live preview: fills the invoice document (partials/invoice-sheet.html) and the mini totals. */
import { $, setSlot, setSlots, showGroup, cloneTemplate } from "../lib/dom.js";
import { money, num, formatDate } from "../lib/format.js";
import { DEFAULT_COLOUR } from "../data/colours.js";
import { state } from "./state.js";
import { calc } from "./calc.js";
import { labels } from "./labels.js";

const A4_WIDTH = 794; // px at 96 dpi

function renderRows(sheet, inv, c, fmt) {
  const rows = inv.items
    .map((it, i) => ({ it, amount: c.lines[i] }))
    .filter(({ it }) => it.desc || num(it.rate))
    .map(({ it, amount }) => {
      const tr = cloneTemplate("tpl-invoice-row");
      setSlots(tr, { desc: it.desc, qty: it.qty, rate: fmt(num(it.rate)), amount: fmt(amount) });
      return tr;
    });
  $('[data-slot="rows"]', sheet).replaceChildren(...(rows.length ? rows : [cloneTemplate("tpl-invoice-empty-row")]));
}

function renderMiniTotals(inv, c, fmt) {
  const box = $("#totalsMini");
  setSlots(box, {
    subtotal: fmt(c.subtotal), discount: "−" + fmt(c.discount),
    taxLabel: inv.taxLabel || "Tax", tax: fmt(c.tax),
    tax2Label: inv.tax2Label || "Tax 2", tax2: fmt(c.tax2),
    total: fmt(c.total),
  });
  showGroup(box, "discount", !!c.discount);
  showGroup(box, "tax", !!num(inv.taxRate));
  showGroup(box, "tax2", !!num(inv.tax2Rate));
}

export function renderPreview() {
  const { inv, pro, settings } = state;
  const c = calc(inv);
  const LB = labels(inv);
  const fmt = n => money(n, inv.currency || "USD");
  const sheet = $("#sheet");

  sheet.style.setProperty("--accent", pro ? (settings.color || DEFAULT_COLOUR) : DEFAULT_COLOUR);

  const logo = $('[data-slot="logo"]', sheet);
  if (inv.from.logo) logo.src = inv.from.logo; else logo.removeAttribute("src");
  logo.hidden = !inv.from.logo;

  setSlots(sheet, {
    fromName: inv.from.name,
    fromAddress: inv.from.address,
    fromContact: [inv.from.email, inv.from.phone].filter(Boolean).join(" · "),
    fromTax: inv.from.taxId,
    docTitle: (inv.docTitle || "Invoice").toUpperCase(),
    noLabel: LB.no, number: inv.number,
    issuedLabel: LB.issued, issueDate: formatDate(inv.issueDate),
    dueLabel: LB.due, dueDate: formatDate(inv.dueDate),
    reference: inv.reference,
    toLabel: LB.to, toName: inv.to.name, toAddress: inv.to.address, toEmail: inv.to.email,
    amountLabel: LB.amount, total: fmt(c.total),
    subtotal: fmt(c.subtotal),
    discountLabel: "Discount" + (inv.discountType === "pct" ? ` (${inv.discount}%)` : ""), discount: "−" + fmt(c.discount),
    taxLabel: `${inv.taxLabel || "Tax"} (${inv.taxRate}%)`, tax: fmt(c.tax),
    tax2Label: `${inv.tax2Label || "Tax 2"} (${inv.tax2Rate}%)`, tax2: fmt(c.tax2),
    totalLabel: `Total (${inv.currency})`,
    payment: inv.payment, notes: inv.notes,
  });
  setSlot(sheet, "footer", pro ? "" : "Made with Kova · free invoice generator");

  showGroup(sheet, "paid", pro && inv.status === "paid");
  showGroup(sheet, "fromTax", !!inv.from.taxId);
  showGroup(sheet, "due", !!(LB.due && inv.dueDate));
  showGroup(sheet, "reference", !!inv.reference);
  showGroup(sheet, "discount", !!c.discount);
  showGroup(sheet, "tax", !!num(inv.taxRate));
  showGroup(sheet, "tax2", !!num(inv.tax2Rate));
  showGroup(sheet, "payment", !!inv.payment);
  showGroup(sheet, "notes", !!inv.notes);
  showGroup(sheet, "notesBlock", !!(inv.payment || inv.notes));

  renderRows(sheet, inv, c, fmt);
  renderMiniTotals(inv, c, fmt);
  fitPreview();
}

/** Scale the A4 sheet down to fit the preview column. */
export function fitPreview() {
  const stage = $("#stage");
  const width = stage.clientWidth;
  if (!width) return;
  const scale = Math.min(1, width / A4_WIDTH);
  $("#sheetHolder").style.setProperty("--scale", scale);
  stage.style.height = Math.ceil($("#sheet").offsetHeight * scale) + "px";
}
