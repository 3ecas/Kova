/* Two-way binding between form fields ([data-bind="from.name"]) and the invoice. */
import { $, $$ } from "../lib/dom.js";
import { addDays, num, capitalize } from "../lib/format.js";
import { CURRENCIES } from "../data/currencies.js";
import { state, changed, onReload, saveSettings, persistBusiness } from "./state.js";
import { labels } from "./labels.js";
import { renderItems } from "./items.js";
import { renderLogo } from "./logo.js";

const getPath = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
const setPath = (obj, path, value) => {
  const keys = path.split("."), last = keys.pop();
  keys.reduce((o, k) => (o[k] = o[k] || {}), obj)[last] = value;
};

function fillCurrencies() {
  const select = $("#f-currency");
  for (const [code, name] of CURRENCIES) select.add(new Option(`${code} — ${name}`, code));
}

/** The due-date label follows the document type ("Valid until" for quotes, hidden on receipts). */
export function syncDueLabel() {
  const due = labels(state.inv).due;
  $('label[for="f-due"]').textContent = due ? capitalize(due) : "Due date (not shown on receipts)";
}

export function syncForm() {
  $$("[data-bind]").forEach(el => { const v = getPath(state.inv, el.dataset.bind); el.value = v == null ? "" : v; });
  renderItems();
  renderLogo();
  syncDueLabel();
  if (num(state.inv.tax2Rate)) $("#tax2Box").open = true;
}

function onInput(e) {
  const el = e.target, path = el.dataset.bind;
  if (!path) return;
  const inv = state.inv;
  setPath(inv, path, el.value);
  if (path.startsWith("from.")) persistBusiness();
  if (path === "issueDate" && inv.issueDate && (!inv.dueDate || inv.dueDate < inv.issueDate)) {
    inv.dueDate = addDays(inv.issueDate, 14);
    $("#f-due").value = inv.dueDate;
  }
  changed();
}

function onSelectChange(e) {
  const path = e.target.dataset.bind;
  if (path === "docTitle") syncDueLabel();
  if (path === "currency") { state.settings.currency = state.inv.currency; saveSettings(); renderItems(); changed(); }
  if (path === "discountType") changed();
}

export function initForm() {
  fillCurrencies();
  document.addEventListener("input", onInput);
  document.addEventListener("change", onSelectChange);
  onReload(syncForm);
}
