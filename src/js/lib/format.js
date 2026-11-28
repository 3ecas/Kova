/* Number, money and date helpers. */

export const num = value => { const n = parseFloat(value); return isFinite(n) ? n : 0; };
export const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
export const capitalize = s => s.replace(/^./, c => c.toUpperCase());

export const today = () => new Date().toISOString().slice(0, 10);

export function addDays(iso, days) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function money(amount, currency = "USD") {
  try { return new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount); }
  catch (e) { return `${currency} ${amount.toFixed(2)}`; }
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

/** Make a string safe for a file name, e.g. "Acme Corp." -> "Acme_Corp". */
export const fileSafe = s => String(s || "").replace(/[^\w\-]+/g, "_").replace(/^_+|_+$/g, "");
