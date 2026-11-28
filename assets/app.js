/* Kova — invoice editor */
(function () {
  const CFG = window.KOVA_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = window.KovaLicense;

  const K = { draft: "kova.draft", biz: "kova.business", clients: "kova.clients", hist: "kova.history", settings: "kova.settings", seq: "kova.nextNumber" };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("Storage is full. Try a smaller logo."); return false; } };

  const CURRENCIES = [
    ["USD","US Dollar"],["EUR","Euro"],["GBP","British Pound"],["CAD","Canadian Dollar"],["AUD","Australian Dollar"],
    ["NZD","New Zealand Dollar"],["CHF","Swiss Franc"],["JPY","Japanese Yen"],["CNY","Chinese Yuan"],["INR","Indian Rupee"],
    ["SGD","Singapore Dollar"],["HKD","Hong Kong Dollar"],["SEK","Swedish Krona"],["NOK","Norwegian Krone"],["DKK","Danish Krone"],
    ["PLN","Polish Złoty"],["CZK","Czech Koruna"],["BRL","Brazilian Real"],["MXN","Mexican Peso"],["ZAR","South African Rand"],
    ["AED","UAE Dirham"],["SAR","Saudi Riyal"],["TRY","Turkish Lira"],["KRW","South Korean Won"],["PHP","Philippine Peso"],["NGN","Nigerian Naira"]
  ];
  const COLOURS = ["#4338ca","#0ea5e9","#0f766e","#16a34a","#ea580c","#dc2626","#db2777","#7c3aed","#0b1020"];

  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = (iso, n) => { const d = new Date(iso + "T00:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;

  function guessCurrency() {
    const loc = navigator.language || "en-US";
    const map = { "en-GB": "GBP", "en-CA": "CAD", "en-AU": "AUD", "en-NZ": "NZD", "en-IN": "INR", "ja": "JPY", "de-CH": "CHF", "sv": "SEK", "pl": "PLN", "pt-BR": "BRL", "es-MX": "MXN", "en-ZA": "ZAR", "ko": "KRW" };
    if (map[loc]) return map[loc];
    if (map[loc.split("-")[0]]) return map[loc.split("-")[0]];
    if (/^(de|fr|es|it|nl|pt|fi|el|sk|sl|et|lv|lt)/.test(loc)) return "EUR";
    return "USD";
  }
  function nextNumber(peek) {
    const n = load(K.seq, 1);
    if (!peek) save(K.seq, n + 1);
    return "INV-" + String(n).padStart(4, "0");
  }
  function blankInvoice() {
    const issue = today();
    return {
      id: uid(), docTitle: "Invoice", number: nextNumber(), issueDate: issue, dueDate: addDays(issue, 14), reference: "",
      currency: load(K.settings, {}).currency || guessCurrency(),
      from: load(K.biz, { name: "", email: "", phone: "", address: "", taxId: "", logo: "" }),
      to: { name: "", email: "", address: "" },
      items: [{ id: uid(), desc: "", qty: 1, rate: "" }],
      taxLabel: "Tax", taxRate: "", tax2Label: "", tax2Rate: "", discount: "", discountType: "pct",
      payment: "", notes: "Thank you for your business!", status: "unpaid"
    };
  }

  let inv = load(K.draft, null) || blankInvoice();
  if (!inv.items || !inv.items.length) inv.items = [{ id: uid(), desc: "", qty: 1, rate: "" }];
  if (!inv.docTitle) inv.docTitle = "Invoice";
  let settings = load(K.settings, { color: COLOURS[0] });
  let pro = L.isPro();

  // ---------- money ----------
  function fmt(n) {
    try { return new Intl.NumberFormat(undefined, { style: "currency", currency: inv.currency || "USD" }).format(n); }
    catch (e) { return (inv.currency || "") + " " + n.toFixed(2); }
  }
  function calc() {
    const lines = inv.items.map(it => round2(num(it.qty) * num(it.rate)));
    const subtotal = round2(lines.reduce((a, b) => a + b, 0));
    let discount = inv.discountType === "fixed" ? num(inv.discount) : subtotal * num(inv.discount) / 100;
    discount = round2(Math.min(Math.max(discount, 0), subtotal));
    const taxable = subtotal - discount;
    const tax = round2(taxable * num(inv.taxRate) / 100);
    const tax2 = round2(taxable * num(inv.tax2Rate) / 100); // e.g. PST/QST in Canada, SGST in India
    return { lines, subtotal, discount, tax, tax2, total: round2(taxable + tax + tax2) };
  }

  // ---------- binding ----------
  const getPath = (o, p) => p.split(".").reduce((a, k) => (a ? a[k] : undefined), o);
  const setPath = (o, p, v) => { const ks = p.split("."); const last = ks.pop(); ks.reduce((a, k) => (a[k] = a[k] || {}), o)[last] = v; };

  function fillCurrencies() {
    $("#f-currency").innerHTML = CURRENCIES.map(([c, n]) => `<option value="${c}">${c} — ${n}</option>`).join("");
  }
  function syncForm() {
    $$("[data-bind]").forEach(el => { const v = getPath(inv, el.dataset.bind); el.value = v == null ? "" : v; });
    renderItems(); renderLogo(); syncDueLabel();
    const t2 = document.getElementById("tax2Box"); if (t2 && num(inv.tax2Rate)) t2.open = true;
  }
  document.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.bind) {
      setPath(inv, el.dataset.bind, el.value);
      if (el.dataset.bind.startsWith("from.")) persistBusiness();
      if (el.dataset.bind === "issueDate" && inv.issueDate && (!inv.dueDate || inv.dueDate < inv.issueDate)) { inv.dueDate = addDays(inv.issueDate, 14); $("#f-due").value = inv.dueDate; }
      changed();
    }
  });
  function syncDueLabel() {
    const l = labels(), lab = document.querySelector('label[for="f-due"]');
    if (lab) lab.textContent = l.due ? l.due.replace(/^./, ch => ch.toUpperCase()) : "Due date (not shown on receipts)";
  }
  document.addEventListener("change", e => {
    if (e.target.dataset.bind === "docTitle") syncDueLabel();
    if (e.target.dataset.bind === "currency") { settings.currency = inv.currency; save(K.settings, settings); renderItems(); changed(); }
    if (e.target.dataset.bind === "discountType") changed();
  });

  function persistBusiness() { save(K.biz, inv.from); }

  // ---------- items ----------
  function renderItems() {
    const c = calc();
    $("#items").innerHTML = inv.items.map((it, i) => `
      <div class="item" data-id="${it.id}">
        <input class="input sm d" placeholder="Item or service" value="${esc(it.desc)}" data-f="desc" aria-label="Description">
        <input class="input sm q" type="number" min="0" step="any" value="${esc(it.qty)}" data-f="qty" aria-label="Quantity">
        <input class="input sm r" type="number" min="0" step="0.01" placeholder="0.00" value="${esc(it.rate)}" data-f="rate" aria-label="Rate">
        <div class="amt">${fmt(c.lines[i])}</div>
        <button class="rm" title="Remove line" aria-label="Remove line">×</button>
      </div>`).join("");
  }
  $("#items").addEventListener("input", e => {
    const row = e.target.closest(".item"); if (!row) return;
    const it = inv.items.find(x => x.id === row.dataset.id);
    it[e.target.dataset.f] = e.target.value;
    const c = calc(); const i = inv.items.indexOf(it);
    row.querySelector(".amt").textContent = fmt(c.lines[i]);
    changed();
  });
  $("#items").addEventListener("click", e => {
    if (!e.target.classList.contains("rm")) return;
    const id = e.target.closest(".item").dataset.id;
    inv.items = inv.items.filter(x => x.id !== id);
    if (!inv.items.length) inv.items.push({ id: uid(), desc: "", qty: 1, rate: "" });
    renderItems(); changed();
  });
  $("#addItem").addEventListener("click", () => {
    inv.items.push({ id: uid(), desc: "", qty: 1, rate: "" });
    renderItems(); changed();
    const rows = $$("#items .item"); rows[rows.length - 1].querySelector("input").focus();
  });

  // ---------- logo ----------
  function renderLogo() {
    const t = $("#logoThumb");
    if (inv.from.logo) { t.innerHTML = `<img src="${inv.from.logo}" alt="Logo">`; $("#logoRemove").hidden = false; }
    else { t.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>'; $("#logoRemove").hidden = true; }
  }
  $("#logoInput").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 5 * 1024 * 1024) { toast("Logo must be under 5 MB"); return; }
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 480, s = Math.min(1, max / Math.max(img.width, img.height));
        const cv = document.createElement("canvas");
        cv.width = Math.round(img.width * s) || 1; cv.height = Math.round(img.height * s) || 1;
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        inv.from.logo = cv.toDataURL("image/png");
        persistBusiness(); renderLogo(); changed();
      };
      img.onerror = () => toast("That image couldn't be read");
      img.src = r.result;
    };
    r.readAsDataURL(f);
    e.target.value = "";
  });
  $("#logoRemove").addEventListener("click", e => { e.preventDefault(); inv.from.logo = ""; persistBusiness(); renderLogo(); changed(); });

  // ---------- preview ----------
  const fmtDate = iso => { if (!iso) return ""; const d = new Date(iso + "T00:00:00"); return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }); };
  const nl = s => esc(s).replace(/\n/g, "<br>");

  // Labels change with the document type (quotes are "valid until", receipts are "paid").
  const DOC_LABELS = {
    "Quote": { due: "Valid until", amount: "Quote total", no: "Quote no.", to: "Prepared for" },
    "Estimate": { due: "Valid until", amount: "Estimated total", no: "Estimate no.", to: "Prepared for" },
    "Receipt": { due: null, amount: "Amount paid", no: "Receipt no.", issued: "Date paid", to: "Received from" },
    "Proforma Invoice": { due: "Payment due", amount: "Amount payable", no: "Proforma no." }
  };
  function labels() { return Object.assign({ due: "Due", amount: "Amount due", no: "Invoice no.", issued: "Issued", to: "Billed to" }, DOC_LABELS[inv.docTitle] || {}); }

  function renderPreview() {
    const c = calc();
    const LB = labels();
    const accent = pro ? (settings.color || COLOURS[0]) : COLOURS[0];
    const sheet = $("#sheet");
    sheet.style.setProperty("--accent", accent);
    const rows = inv.items.filter(it => it.desc || num(it.rate)).map(it => {
      const i = inv.items.indexOf(it);
      return `<tr><td>${nl(it.desc) || '<span class="empty-line">Item</span>'}</td><td class="n">${esc(it.qty)}</td><td class="n">${fmt(num(it.rate))}</td><td class="n">${fmt(c.lines[i])}</td></tr>`;
    }).join("") || `<tr><td colspan="4" class="empty-line">Your line items will appear here</td></tr>`;

    sheet.innerHTML = `
      ${pro && inv.status === "paid" ? '<div class="inv-status">PAID</div>' : ""}
      <div class="inv-top">
        <div class="inv-from">
          ${inv.from.logo ? `<img class="inv-logo" src="${inv.from.logo}" alt="">` : ""}
          <b>${esc(inv.from.name) || '<span class="empty-line">Your business name</span>'}</b>
          <div class="inv-muted">${nl(inv.from.address)}</div>
          <div class="inv-muted">${[esc(inv.from.email), esc(inv.from.phone)].filter(Boolean).join(" · ")}</div>
          ${inv.from.taxId ? `<div class="inv-muted">Tax ID: ${esc(inv.from.taxId)}</div>` : ""}
        </div>
        <div class="inv-title">
          <h1>${esc((inv.docTitle || "Invoice").toUpperCase())}</h1>
          <dl class="inv-meta">
            <dt>${LB.no}</dt><dd>${esc(inv.number)}</dd>
            <dt>${LB.issued}</dt><dd>${fmtDate(inv.issueDate)}</dd>
            ${LB.due && inv.dueDate ? `<dt>${LB.due}</dt><dd>${fmtDate(inv.dueDate)}</dd>` : ""}
            ${inv.reference ? `<dt>Reference</dt><dd>${esc(inv.reference)}</dd>` : ""}
          </dl>
        </div>
      </div>
      <div class="inv-parties">
        <div><div class="inv-label">${LB.to}</div><b>${esc(inv.to.name) || '<span class="empty-line">Client name</span>'}</b>
          <div class="inv-muted">${nl(inv.to.address)}</div><div class="inv-muted">${esc(inv.to.email)}</div></div>
        <div style="text-align:right"><div class="inv-label">${LB.amount}</div><div style="font-size:24px;font-weight:800">${fmt(c.total)}</div>
          ${LB.due && inv.dueDate ? `<div class="inv-muted">${LB.due} ${fmtDate(inv.dueDate)}</div>` : ""}</div>
      </div>
      <table class="inv-table">
        <thead><tr><th>Description</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="inv-sum">
        <div><span class="inv-muted">Subtotal</span><span>${fmt(c.subtotal)}</span></div>
        ${c.discount ? `<div><span class="inv-muted">Discount${inv.discountType === "pct" ? ` (${esc(inv.discount)}%)` : ""}</span><span>−${fmt(c.discount)}</span></div>` : ""}
        ${num(inv.taxRate) ? `<div><span class="inv-muted">${esc(inv.taxLabel || "Tax")} (${esc(inv.taxRate)}%)</span><span>${fmt(c.tax)}</span></div>` : ""}
        ${num(inv.tax2Rate) ? `<div><span class="inv-muted">${esc(inv.tax2Label || "Tax 2")} (${esc(inv.tax2Rate)}%)</span><span>${fmt(c.tax2)}</span></div>` : ""}
        <div class="total"><span>Total (${esc(inv.currency)})</span><span>${fmt(c.total)}</span></div>
      </div>
      ${(inv.payment || inv.notes) ? `<div class="inv-notes">
        <div>${inv.payment ? `<div class="inv-label">Payment details</div><div>${esc(inv.payment)}</div>` : ""}</div>
        <div>${inv.notes ? `<div class="inv-label">Notes</div><div>${esc(inv.notes)}</div>` : ""}</div>
      </div>` : ""}
      <div class="inv-foot">${pro ? "" : "Made with Kova · free invoice generator"}</div>`;

    $("#totalsMini").innerHTML = `
      <div><span>Subtotal</span><span>${fmt(c.subtotal)}</span></div>
      ${c.discount ? `<div><span>Discount</span><span>−${fmt(c.discount)}</span></div>` : ""}
      ${num(inv.taxRate) ? `<div><span>${esc(inv.taxLabel || "Tax")}</span><span>${fmt(c.tax)}</span></div>` : ""}
      ${num(inv.tax2Rate) ? `<div><span>${esc(inv.tax2Label || "Tax 2")}</span><span>${fmt(c.tax2)}</span></div>` : ""}
      <div class="grand"><span>Total</span><span>${fmt(c.total)}</span></div>`;
    fitPreview();
  }

  function fitPreview() {
    const stage = $("#stage"), holder = $("#sheetHolder"), sheet = $("#sheet");
    const w = stage.clientWidth; if (!w) return;
    const s = Math.min(1, w / 794);
    holder.style.transform = `scale(${s})`;
    stage.style.height = Math.ceil(sheet.offsetHeight * s) + "px";
  }
  window.addEventListener("resize", fitPreview);

  // ---------- autosave ----------
  let saveT;
  function changed() {
    renderPreview();
    $("#saveState").textContent = "Saving…";
    clearTimeout(saveT);
    saveT = setTimeout(() => { if (save(K.draft, inv)) $("#saveState").textContent = "Draft saved"; }, 350);
  }

  // ---------- PDF ----------
  async function waitForLib() {
    for (let i = 0; i < 50 && !window.html2pdf; i++) await new Promise(r => setTimeout(r, 100));
    return !!window.html2pdf;
  }
  $("#downloadBtn").addEventListener("click", async () => {
    const btn = $("#downloadBtn"); const label = btn.innerHTML;
    btn.disabled = true; btn.textContent = "Preparing PDF…";
    try {
      if (!(await waitForLib())) throw new Error("PDF library failed to load");
      // Render an unscaled copy at the top-left of the page so the capture
      // isn't affected by scroll position or the preview's CSS transform.
      const host = document.createElement("div");
      host.style.cssText = "position:fixed;left:0;top:0;width:794px;z-index:-1;opacity:1;pointer-events:none;background:#fff";
      const clone = $("#sheet").cloneNode(true);
      clone.classList.add("for-pdf"); clone.removeAttribute("id");
      clone.style.setProperty("--accent", $("#sheet").style.getPropertyValue("--accent"));
      host.appendChild(clone); document.body.appendChild(host);
      const safe = s => String(s || "").replace(/[^\w\-]+/g, "_").replace(/^_+|_+$/g, "");
      const name = [safe(inv.docTitle || "Invoice"), safe(inv.number), safe(inv.to.name)].filter(Boolean).join("-") + ".pdf";
      await window.html2pdf().set({
        margin: [8, 0, 8, 0], filename: name,
        image: { type: "jpeg", quality: 0.96 },
        html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css"], avoid: ["tr", ".inv-sum", ".inv-notes"] }
      }).from(clone).save();
      host.remove();
      if (pro) { upsertHistory(); toast("PDF downloaded · saved to history"); }
      else toast("PDF downloaded");
    } catch (err) {
      console.error(err); toast("Sorry, the PDF couldn't be created. Try Print → Save as PDF.");
    } finally { btn.disabled = false; btn.innerHTML = label; }
  });

  // ---------- new invoice ----------
  $("#newBtn").addEventListener("click", () => {
    if (pro) upsertHistory();
    inv = blankInvoice(); save(K.draft, inv); syncForm(); changed();
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast(pro ? "New invoice started · previous one is in history" : "New invoice started");
  });

  // ---------- Pro: history ----------
  function upsertHistory() {
    const h = load(K.hist, []);
    const c = calc();
    const rec = Object.assign(JSON.parse(JSON.stringify(inv)), { total: c.total, savedAt: Date.now() });
    delete rec.from.logo; // keep storage small; logo is re-applied from business details
    const i = h.findIndex(x => x.id === inv.id);
    if (i >= 0) { rec.status = h[i].status || rec.status; h[i] = rec; } else h.unshift(rec);
    save(K.hist, h.slice(0, 300));
  }
  function money(n, cur) { try { return new Intl.NumberFormat(undefined, { style: "currency", currency: cur }).format(n); } catch (e) { return n.toFixed(2); } }
  function renderHistory() {
    const h = load(K.hist, []);
    const body = $("#historyBody");
    if (!h.length) { body.innerHTML = `<p style="color:var(--muted);margin-top:20px">No invoices yet. Every invoice you download is saved here automatically.</p>`; return; }
    const unpaid = h.filter(x => x.status !== "paid"), byCur = {};
    unpaid.forEach(x => (byCur[x.currency] = (byCur[x.currency] || 0) + (x.total || 0)));
    const out = Object.entries(byCur).map(([c, v]) => money(v, c)).join(" + ") || money(0, inv.currency);
    body.innerHTML = `<div class="hist-summary"><div><small>Invoices</small><b>${h.length}</b></div><div><small>Outstanding (${unpaid.length})</small><b>${out}</b></div></div>` +
      h.map(x => `<div class="hist" data-id="${x.id}">
        <div class="hist-top"><b>${esc(x.number)} · ${esc(x.to && x.to.name) || "No client"}</b><b>${money(x.total || 0, x.currency)}</b></div>
        <div class="meta">Issued ${fmtDate(x.issueDate)} · Due ${fmtDate(x.dueDate)}</div>
        <div class="hist-actions">
          <button class="status ${x.status === "paid" ? "paid" : "unpaid"}" data-act="status">${x.status === "paid" ? "✓ Paid" : "Unpaid"}</button>
          <button class="link-btn" data-act="open">Open</button>
          <button class="link-btn" data-act="dup">Duplicate</button>
          <button class="link-btn danger" data-act="del">Delete</button>
        </div></div>`).join("");
  }
  $("#historyBody").addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const id = b.closest(".hist").dataset.id; const h = load(K.hist, []); const x = h.find(r => r.id === id); if (!x) return;
    const act = b.dataset.act;
    if (act === "status") { x.status = x.status === "paid" ? "unpaid" : "paid"; save(K.hist, h); if (inv.id === id) { inv.status = x.status; changed(); } renderHistory(); }
    if (act === "del") { if (!confirm(`Delete ${x.number}?`)) return; save(K.hist, h.filter(r => r.id !== id)); renderHistory(); }
    if (act === "open" || act === "dup") {
      if (inv.id !== id) upsertHistory();
      const copy = JSON.parse(JSON.stringify(x)); delete copy.total; delete copy.savedAt;
      copy.from = load(K.biz, copy.from);
      if (act === "dup") {
        copy.id = uid(); copy.number = nextNumber(); copy.status = "unpaid";
        copy.issueDate = today(); copy.dueDate = addDays(copy.issueDate, 14);
        copy.items = copy.items.map(it => Object.assign({}, it, { id: uid() }));
      }
      inv = copy; save(K.draft, inv); syncForm(); changed(); closeDrawer();
      toast(act === "dup" ? `Duplicated as ${inv.number}` : `Opened ${inv.number}`);
    }
  });
  function openDrawer() { renderHistory(); $("#drawer").classList.add("open"); $("#scrim").classList.add("open"); }
  function closeDrawer() { $("#drawer").classList.remove("open"); $("#scrim").classList.remove("open"); }
  $("#historyBtn").addEventListener("click", () => (pro ? openDrawer() : window.KovaUI.openUpgrade()));
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#scrim").addEventListener("click", closeDrawer);

  // ---------- Pro: clients ----------
  function renderClients() {
    const cl = load(K.clients, []);
    $("#clientPick").innerHTML = `<option value="">${cl.length ? "Choose a saved client…" : "No saved clients yet"}</option>` +
      cl.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("");
  }
  $("#saveClientBtn").addEventListener("click", () => {
    if (!pro) return window.KovaUI.openUpgrade();
    if (!inv.to.name) return toast("Add a client name first");
    const cl = load(K.clients, []);
    const ex = cl.find(c => c.name.toLowerCase() === inv.to.name.toLowerCase());
    if (ex) Object.assign(ex, inv.to); else cl.push(Object.assign({ id: uid() }, inv.to));
    cl.sort((a, b) => a.name.localeCompare(b.name));
    save(K.clients, cl); renderClients(); toast(ex ? "Client updated" : "Client saved");
  });
  $("#clientPick").addEventListener("change", e => {
    const c = load(K.clients, []).find(x => x.id === e.target.value); if (!c) return;
    inv.to = { name: c.name, email: c.email || "", address: c.address || "" };
    syncForm(); changed(); e.target.value = "";
  });

  // ---------- Pro: brand colour ----------
  function renderSwatches() {
    const cur = settings.color || COLOURS[0];
    $("#swatches").innerHTML = COLOURS.map(c => `<button class="swatch ${c === cur ? "active" : ""}" style="background:${c}" data-c="${c}" aria-label="Colour ${c}"></button>`).join("") +
      `<input type="color" id="customColor" value="${cur}" aria-label="Custom colour">`;
  }
  $("#swatches").addEventListener("click", e => { const c = e.target.dataset.c; if (c && pro) { settings.color = c; save(K.settings, settings); renderSwatches(); renderPreview(); } });
  $("#swatches").addEventListener("input", e => { if (e.target.id === "customColor" && pro) { settings.color = e.target.value; save(K.settings, settings); renderPreview(); } });

  // ---------- Pro gating + ads ----------
  function applyPro() {
    pro = L.isPro();
    $("#proPill").hidden = !pro;
    $("#upgradeBtn").hidden = pro;
    $$("[data-pro-badge]").forEach(b => (b.hidden = pro));
    ["#clientPickWrap", "#brandCard"].forEach(s => $(s).classList.toggle("locked", !pro));
    renderAds(); renderPreview();
  }
  ["#clientPickWrap", "#brandCard"].forEach(s => $(s).addEventListener("click", e => { if (!pro) { e.preventDefault(); window.KovaUI.openUpgrade(); } }, true));
  document.addEventListener("kova:pro", () => { applyPro(); toast("Welcome to Kova Pro ✦"); });

  function renderAds() {
    const slot = $("#adSlot");
    if (pro) { slot.hidden = true; slot.innerHTML = ""; return; }
    slot.hidden = false;
    const a = CFG.ads || {};
    if (a.enabled && a.adsenseClient && a.adsenseSlot) {
      if (slot.dataset.loaded) return;
      slot.dataset.loaded = "1";
      slot.innerHTML = `<div style="width:100%"><div class="ad-label">Advertisement</div><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(a.adsenseClient)}" data-ad-slot="${esc(a.adsenseSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
      const s = document.createElement("script"); s.async = true; s.crossOrigin = "anonymous";
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(a.adsenseClient);
      s.onload = () => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} };
      document.head.appendChild(s);
    } else {
      slot.innerHTML = `<div class="house-ad"><img src="assets/logo.svg" width="40" height="40" alt=""><div style="flex:1"><b>Remove ads &amp; branding</b><span>Kova Pro: saved clients, history, brand colours.</span></div><button class="btn btn-primary btn-sm" data-open-upgrade>Go Pro</button></div>`;
    }
  }

  // ---------- mobile tabs ----------
  $$(".mtabs button").forEach(b => b.addEventListener("click", () => {
    document.body.dataset.tab = b.dataset.tab;
    $$(".mtabs button").forEach(x => x.classList.toggle("active", x === b));
    if (b.dataset.tab === "preview") requestAnimationFrame(fitPreview);
  }));

  // ---------- toast ----------
  let tt;
  function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); }

  // ---------- template presets (from /templates pages: app.html?preset=slug) ----------
  function applyPreset() {
    const slug = new URLSearchParams(location.search).get("preset");
    const P = slug && (window.KOVA_PRESETS || {})[slug];
    if (!P) return;
    history.replaceState(null, "", location.pathname);
    const isEmpty = !inv.to.name && !inv.items.some(it => it.desc || num(it.rate));
    if (!isEmpty) {
      if (!confirm(`Start a new invoice from the "${P.name}" template?\nYour current draft will be replaced.`)) return;
      if (pro) upsertHistory();
      inv = blankInvoice();
    }
    if (P.currency) { inv.currency = P.currency; }
    ["docTitle", "taxLabel", "taxRate", "tax2Label", "tax2Rate", "notes", "payment"].forEach(k => { if (P[k] != null) inv[k] = P[k]; });
    if (P.dueDays != null) inv.dueDate = addDays(inv.issueDate, P.dueDays);
    if (P.items) inv.items = P.items.map(([desc, qty, rate]) => ({ id: uid(), desc, qty, rate }));
    save(K.draft, inv);
    setTimeout(() => toast(`${P.name} template loaded. Edit anything.`), 400);
  }

  // ---------- init ----------
  applyPreset();
  fillCurrencies(); syncForm(); renderClients(); renderSwatches(); applyPro(); save(K.draft, inv);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPreview);
})();
