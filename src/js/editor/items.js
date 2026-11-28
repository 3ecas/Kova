/* Line items in the form. Row markup: <template id="tpl-item-row"> in app.html. */
import { $, $$, cloneTemplate } from "../lib/dom.js";
import { money } from "../lib/format.js";
import { state, changed, blankItem } from "./state.js";
import { calc } from "./calc.js";

const fmt = n => money(n, state.inv.currency || "USD");

export function renderItems() {
  const c = calc(state.inv);
  $("#items").replaceChildren(...state.inv.items.map((it, i) => {
    const row = cloneTemplate("tpl-item-row");
    row.dataset.id = it.id;
    $("[data-f=desc]", row).value = it.desc ?? "";
    $("[data-f=qty]", row).value = it.qty ?? "";
    $("[data-f=rate]", row).value = it.rate ?? "";
    $(".amt", row).textContent = fmt(c.lines[i]);
    return row;
  }));
}

function onRowInput(e) {
  const row = e.target.closest(".item");
  if (!row) return;
  const item = state.inv.items.find(x => x.id === row.dataset.id);
  item[e.target.dataset.f] = e.target.value;
  $(".amt", row).textContent = fmt(calc(state.inv).lines[state.inv.items.indexOf(item)]);
  changed();
}

function onRowClick(e) {
  const removeBtn = e.target.closest(".rm");
  if (!removeBtn) return;
  const id = removeBtn.closest(".item").dataset.id;
  state.inv.items = state.inv.items.filter(x => x.id !== id);
  if (!state.inv.items.length) state.inv.items.push(blankItem());
  renderItems();
  changed();
}

function addRow() {
  state.inv.items.push(blankItem());
  renderItems();
  changed();
  const rows = $$("#items .item");
  $("input", rows[rows.length - 1]).focus();
}

export function initItems() {
  $("#items").addEventListener("input", onRowInput);
  $("#items").addEventListener("click", onRowClick);
  $("#addItem").addEventListener("click", addRow);
}
