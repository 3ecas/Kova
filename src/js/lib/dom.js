/* DOM helpers. Markup lives in the HTML; JavaScript only fills it in.
   [data-slot="name"]  -> an element whose text is set from data
   [data-group="name"] -> elements shown or hidden together
   <template id="tpl-…"> -> repeated markup (rows, cards), cloned as needed */

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/** Set the text of every [data-slot=name] inside root. Empty values show the element's data-empty placeholder. */
export function setSlot(root, name, value) {
  const text = value == null ? "" : String(value);
  for (const el of root.querySelectorAll(`[data-slot="${name}"]`)) {
    const empty = !text && el.dataset.empty;
    el.textContent = empty ? el.dataset.empty : text;
    el.classList.toggle("empty-line", !!empty);
  }
}

export function setSlots(root, values) {
  for (const [name, value] of Object.entries(values)) setSlot(root, name, value);
}

export function showGroup(root, name, visible) {
  for (const el of root.querySelectorAll(`[data-group="${name}"]`)) el.hidden = !visible;
}

/** Clone the first element inside <template id="…">. */
export function cloneTemplate(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}
