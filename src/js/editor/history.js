/* Pro: invoice history drawer (open, duplicate, delete, paid/unpaid).
   Card markup: <template id="tpl-history-item"> in app.html. */
import { $, setSlots, cloneTemplate } from "../lib/dom.js";
import { KEYS, load, save } from "../lib/storage.js";
import { money, formatDate, today, addDays, uid } from "../lib/format.js";
import { toast } from "../ui/toast.js";
import { openUpgrade } from "../ui/modals.js";
import { state, setInvoice, nextNumber, reload, changed } from "./state.js";
import { calc } from "./calc.js";

const MAX_ENTRIES = 300;
const copyOf = obj => JSON.parse(JSON.stringify(obj));

/** Save (or update) the current invoice in history. */
export function upsertHistory() {
  const history = load(KEYS.history, []);
  const record = { ...copyOf(state.inv), total: calc(state.inv).total, savedAt: Date.now() };
  delete record.from.logo; // keep storage small; the logo comes back from the business details
  const i = history.findIndex(x => x.id === state.inv.id);
  if (i >= 0) { record.status = history[i].status || record.status; history[i] = record; }
  else history.unshift(record);
  save(KEYS.history, history.slice(0, MAX_ENTRIES));
}

function renderHistory() {
  const history = load(KEYS.history, []);
  const body = $("#historyBody");
  $("#histEmpty").hidden = history.length > 0;
  $("#histSummary").hidden = history.length === 0;

  const unpaid = history.filter(x => x.status !== "paid");
  const outstanding = {};
  unpaid.forEach(x => (outstanding[x.currency] = (outstanding[x.currency] || 0) + (x.total || 0)));
  setSlots($("#histSummary", body), {
    count: history.length,
    outstandingLabel: `Outstanding (${unpaid.length})`,
    outstanding: Object.entries(outstanding).map(([cur, v]) => money(v, cur)).join(" + ") || money(0, state.inv.currency),
  });

  $("#histList").replaceChildren(...history.map(x => {
    const card = cloneTemplate("tpl-history-item");
    card.dataset.id = x.id;
    const paid = x.status === "paid";
    setSlots(card, {
      title: `${x.number} · ${(x.to && x.to.name) || "No client"}`,
      total: money(x.total || 0, x.currency),
      dates: `Issued ${formatDate(x.issueDate)} · Due ${formatDate(x.dueDate)}`,
    });
    const status = $('[data-act="status"]', card);
    status.classList.add(paid ? "paid" : "unpaid");
    status.textContent = paid ? "✓ Paid" : "Unpaid";
    return card;
  }));
}

function openEntry(entry, duplicate) {
  if (state.inv.id !== entry.id) upsertHistory();
  const inv = copyOf(entry);
  delete inv.total; delete inv.savedAt;
  inv.from = load(KEYS.business, inv.from);
  if (duplicate) {
    Object.assign(inv, { id: uid(), number: nextNumber(), status: "unpaid", issueDate: today() });
    inv.dueDate = addDays(inv.issueDate, 14);
    inv.items = inv.items.map(it => ({ ...it, id: uid() }));
  }
  setInvoice(inv);
  reload();
  closeDrawer();
  toast(duplicate ? `Duplicated as ${inv.number}` : `Opened ${inv.number}`);
}

function onAction(e) {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.closest(".hist").dataset.id;
  const history = load(KEYS.history, []);
  const entry = history.find(r => r.id === id);
  if (!entry) return;

  switch (btn.dataset.act) {
    case "status":
      entry.status = entry.status === "paid" ? "unpaid" : "paid";
      save(KEYS.history, history);
      if (state.inv.id === id) { state.inv.status = entry.status; changed(); }
      renderHistory();
      break;
    case "del":
      if (!confirm(`Delete ${entry.number}?`)) return;
      save(KEYS.history, history.filter(r => r.id !== id));
      renderHistory();
      break;
    case "open": openEntry(entry, false); break;
    case "dup": openEntry(entry, true); break;
  }
}

function openDrawer() { renderHistory(); $("#drawer").classList.add("open"); $("#scrim").classList.add("open"); }
function closeDrawer() { $("#drawer").classList.remove("open"); $("#scrim").classList.remove("open"); }

export function initHistory() {
  $("#historyBtn").addEventListener("click", () => (state.pro ? openDrawer() : openUpgrade()));
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);
  $("#histList").addEventListener("click", onAction);
}
