/* Pro: brand colour swatches. The colour is applied to the invoice via --accent. */
import { $, $$ } from "../lib/dom.js";
import { COLOURS, DEFAULT_COLOUR } from "../data/colours.js";
import { state, saveSettings } from "./state.js";
import { renderPreview } from "./preview.js";

function setColour(colour) {
  state.settings.color = colour;
  saveSettings();
  markActive();
  renderPreview();
}

function markActive() {
  const current = state.settings.color || DEFAULT_COLOUR;
  $$("#swatches .swatch").forEach(b => b.classList.toggle("active", b.dataset.c === current));
  $("#customColor").value = current;
}

export function renderSwatches() {
  const picker = $("#customColor");
  for (const colour of COLOURS) {
    const b = document.createElement("button");
    b.className = "swatch";
    b.dataset.c = colour;
    b.style.setProperty("--swatch", colour);
    b.setAttribute("aria-label", `Colour ${colour}`);
    picker.before(b);
  }
  markActive();
}

export function initBrand() {
  $("#swatches").addEventListener("click", e => { const c = e.target.dataset.c; if (c && state.pro) setColour(c); });
  $("#customColor").addEventListener("input", e => {
    if (!state.pro) return;
    state.settings.color = e.target.value;
    saveSettings();
    renderPreview();
  });
}
