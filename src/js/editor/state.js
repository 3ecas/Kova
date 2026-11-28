/* The invoice being edited, user settings and Pro status, plus two events:
   changed() -> something changed: re-render the preview and autosave
   reload()  -> the whole invoice was replaced: refresh the form too       */
import { KEYS, load, save } from "../lib/storage.js";
import { today, addDays, uid } from "../lib/format.js";
import { DEFAULT_COLOUR } from "../data/colours.js";
import { guessCurrency } from "../data/currencies.js";

export const state = { inv: null, settings: null, pro: false };

const changeListeners = [];
const reloadListeners = [];
export const onChange = fn => changeListeners.push(fn);
export const onReload = fn => reloadListeners.push(fn);
export function changed() { changeListeners.forEach(fn => fn()); }
export function reload() { reloadListeners.forEach(fn => fn()); changed(); }

export const blankItem = () => ({ id: uid(), desc: "", qty: 1, rate: "" });

/** Reserve the next invoice number (INV-0001, INV-0002, …). */
export function nextNumber() {
  const n = load(KEYS.sequence, 1);
  save(KEYS.sequence, n + 1);
  return "INV-" + String(n).padStart(4, "0");
}

export function blankInvoice() {
  const issue = today();
  return {
    id: uid(), docTitle: "Invoice", number: nextNumber(), issueDate: issue, dueDate: addDays(issue, 14), reference: "",
    currency: load(KEYS.settings, {}).currency || guessCurrency(),
    from: load(KEYS.business, { name: "", email: "", phone: "", address: "", taxId: "", logo: "" }),
    to: { name: "", email: "", address: "" },
    items: [blankItem()],
    taxLabel: "Tax", taxRate: "", tax2Label: "", tax2Rate: "", discount: "", discountType: "pct",
    payment: "", notes: "Thank you for your business!", status: "unpaid",
  };
}

/** True if the user hasn't typed anything meaningful yet. */
export const isEmptyInvoice = inv => !inv.to.name && !inv.items.some(it => it.desc || parseFloat(it.rate));

export const saveDraft = () => save(KEYS.draft, state.inv);
export const saveSettings = () => save(KEYS.settings, state.settings);
export const persistBusiness = () => save(KEYS.business, state.inv.from);
export function setInvoice(inv) { state.inv = inv; saveDraft(); }

export function initState(isPro) {
  const inv = load(KEYS.draft, null) || blankInvoice();
  if (!inv.items || !inv.items.length) inv.items = [blankItem()];
  if (!inv.docTitle) inv.docTitle = "Invoice";
  state.inv = inv;
  state.settings = load(KEYS.settings, { color: DEFAULT_COLOUR });
  state.pro = isPro;
}
