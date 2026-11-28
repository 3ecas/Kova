/* localStorage wrapper. Everything a user creates is stored only in their browser. */

export const KEYS = {
  draft: "kova.draft",          // the invoice being edited
  business: "kova.business",    // "Your business" details, reused on every invoice
  clients: "kova.clients",      // Pro: saved clients
  history: "kova.history",      // Pro: past invoices
  settings: "kova.settings",    // brand colour, last currency
  sequence: "kova.nextNumber",  // next invoice number
  license: "kova.license",      // Pro licence
};

let onError = () => {};
/** Called when a save fails (usually storage full). */
export function setStorageErrorHandler(fn) { onError = fn; }

export function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
  catch (e) { return fallback; }
}

export function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (e) { onError(e); return false; }
}

export function remove(key) {
  try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
}
