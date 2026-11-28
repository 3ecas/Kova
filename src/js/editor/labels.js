/* Wording that changes with the document type (quotes are "valid until", receipts are "paid"). */
const DEFAULTS = { due: "Due", amount: "Amount due", no: "Invoice no.", issued: "Issued", to: "Billed to" };

const BY_TYPE = {
  "Quote":            { due: "Valid until", amount: "Quote total", no: "Quote no.", to: "Prepared for" },
  "Estimate":         { due: "Valid until", amount: "Estimated total", no: "Estimate no.", to: "Prepared for" },
  "Receipt":          { due: null, amount: "Amount paid", no: "Receipt no.", issued: "Date paid", to: "Received from" },
  "Proforma Invoice": { due: "Payment due", amount: "Amount payable", no: "Proforma no." },
};

export const labels = inv => ({ ...DEFAULTS, ...(BY_TYPE[inv.docTitle] || {}) });
