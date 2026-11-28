/* Show or hide Pro features depending on the licence. */
import { $, $$ } from "../lib/dom.js";
import { license } from "../core/license.js";
import { toast } from "../ui/toast.js";
import { openUpgrade } from "../ui/modals.js";
import { state } from "./state.js";
import { renderAds } from "./ads.js";
import { renderPreview } from "./preview.js";

const LOCKED_SECTIONS = ["#clientPickWrap", "#brandCard"];

export function applyPro() {
  state.pro = license.isPro();
  $("#proPill").hidden = !state.pro;
  $("#upgradeBtn").hidden = state.pro;
  $$("[data-pro-badge]").forEach(b => (b.hidden = state.pro));
  LOCKED_SECTIONS.forEach(s => $(s).classList.toggle("locked", !state.pro));
  renderAds();
  renderPreview();
}

export function initPro() {
  // Clicking a locked Pro section opens the upgrade pop-up instead.
  LOCKED_SECTIONS.forEach(s => $(s).addEventListener("click", e => {
    if (!state.pro) { e.preventDefault(); openUpgrade(); }
  }, true));
  document.addEventListener("kova:pro", () => { applyPro(); toast("Welcome to Kova Pro ✦"); });
}
