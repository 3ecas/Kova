/* Invoice maths. Every amount is rounded to cents at each step, like an accountant would. */
import { num, round2 } from "../lib/format.js";

export function calc(inv) {
  const lines = inv.items.map(it => round2(num(it.qty) * num(it.rate)));
  const subtotal = round2(lines.reduce((a, b) => a + b, 0));
  let discount = inv.discountType === "fixed" ? num(inv.discount) : subtotal * num(inv.discount) / 100;
  discount = round2(Math.min(Math.max(discount, 0), subtotal));
  const taxable = subtotal - discount;
  const tax = round2(taxable * num(inv.taxRate) / 100);
  const tax2 = round2(taxable * num(inv.tax2Rate) / 100); // e.g. PST/QST in Canada, SGST in India
  return { lines, subtotal, discount, tax, tax2, total: round2(taxable + tax + tax2) };
}
