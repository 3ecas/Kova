/* Upgrade and licence pop-ups. Markup: src/partials/modals.html.
   Any element can open them with data-open-upgrade / data-open-license,
   start a checkout with data-buy="lifetime|monthly", or close them with data-close.
   On successful activation a "kova:pro" event is dispatched on document. */
import CONFIG from "../../config.js";
import { license } from "../core/license.js";
import { $ } from "../lib/dom.js";

const open = id => document.getElementById(id).classList.add("open");
export const closeAll = () => document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
export const openUpgrade = () => open("upgradeModal");
export function openLicense() { open("licenseModal"); setTimeout(() => $("#licKey").focus(), 50); }

function showBuyError() {
  const msg = $("#buyMsg");
  msg.className = "msg err";
  msg.textContent = CONFIG.demoMode
    ? "Checkout isn't connected yet. Demo mode: activate with any key starting with DEMO-"
    : "Checkout is temporarily unavailable. Please try again soon.";
}

function onClick(e) {
  const t = e.target.closest("[data-close],[data-open-upgrade],[data-open-license],[data-buy]");
  if (!t) { if (e.target.classList.contains("modal-backdrop")) closeAll(); return; }
  if (t.hasAttribute("data-close")) closeAll();
  if (t.hasAttribute("data-open-upgrade")) { e.preventDefault(); closeAll(); openUpgrade(); }
  if (t.hasAttribute("data-open-license")) { e.preventDefault(); closeAll(); openLicense(); }
  if (t.hasAttribute("data-buy")) {
    e.preventDefault();
    if (!license.checkout(t.dataset.buy)) {
      showBuyError();
      if (!t.closest("#upgradeModal")) openUpgrade();
    }
  }
}

async function onLicenseSubmit(e) {
  e.preventDefault();
  const btn = $("#licBtn"), msg = $("#licMsg");
  btn.disabled = true; btn.textContent = "Checking…"; msg.textContent = "";
  const result = await license.activate($("#licKey").value);
  btn.disabled = false; btn.textContent = "Activate";
  if (result.ok) {
    msg.className = "msg ok"; msg.textContent = "Pro unlocked. Enjoy!";
    setTimeout(() => { closeAll(); document.dispatchEvent(new CustomEvent("kova:pro")); }, 700);
  } else {
    msg.className = "msg err"; msg.textContent = result.error;
  }
}

export function initModals() {
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
  $("#licForm").addEventListener("submit", onLicenseSubmit);
}
