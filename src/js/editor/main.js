/* Wires the editor together. Each feature lives in its own module in this folder. */
import { $, $$ } from "../lib/dom.js";
import { setStorageErrorHandler } from "../lib/storage.js";
import { license } from "../core/license.js";
import { toast } from "../ui/toast.js";
import { state, initState, onChange, setInvoice, blankInvoice, reload, saveDraft } from "./state.js";
import { initForm, syncForm } from "./form.js";
import { initItems } from "./items.js";
import { initLogo } from "./logo.js";
import { renderPreview, fitPreview } from "./preview.js";
import { initPdf } from "./pdf.js";
import { initHistory, upsertHistory } from "./history.js";
import { initClients, renderClients } from "./clients.js";
import { initBrand, renderSwatches } from "./brand.js";
import { initPro, applyPro } from "./pro.js";
import { applyPreset } from "./presets.js";

/* Autosave: "Saving…" while typing, then store the draft. */
let saveTimer;
function scheduleSave() {
  $("#saveState").textContent = "Saving…";
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { if (saveDraft()) $("#saveState").textContent = "Draft saved"; }, 350);
}

function startNewInvoice() {
  if (state.pro) upsertHistory();
  setInvoice(blankInvoice());
  reload();
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast(state.pro ? "New invoice started · previous one is in history" : "New invoice started");
}

/* Mobile: switch between the form and the preview. */
function initTabs() {
  const tabs = $$(".mtabs button");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    document.body.dataset.tab = tab.dataset.tab;
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    if (tab.dataset.tab === "preview") requestAnimationFrame(fitPreview);
  }));
}

export function initEditor() {
  setStorageErrorHandler(() => toast("Storage is full. Try a smaller logo."));
  initState(license.isPro());
  applyPreset();

  onChange(renderPreview);
  onChange(scheduleSave);

  initForm();
  initItems();
  initLogo();
  initPdf();
  initHistory();
  initClients();
  initBrand();
  initPro();
  initTabs();
  $("#newBtn").addEventListener("click", startNewInvoice);

  syncForm();
  renderClients();
  renderSwatches();
  applyPro();
  saveDraft();

  window.addEventListener("resize", fitPreview);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPreview);
}
