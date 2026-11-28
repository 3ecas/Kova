/* Logo upload: resized to max 480px and stored with the business details. */
import { $ } from "../lib/dom.js";
import { toast } from "../ui/toast.js";
import { state, changed, persistBusiness } from "./state.js";

const MAX_SIDE = 480;
const MAX_BYTES = 5 * 1024 * 1024;

export function renderLogo() {
  const logo = state.inv.from.logo;
  const img = $("#logoThumbImg");
  if (logo) img.src = logo; else img.removeAttribute("src");
  img.hidden = !logo;
  $("#logoThumbIcon").hidden = !!logo;
  $("#logoRemove").hidden = !logo;
}

function setLogo(dataUrl) {
  state.inv.from.logo = dataUrl;
  persistBusiness();
  renderLogo();
  changed();
}

function readFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale) || 1;
      canvas.height = Math.round(img.height * scale) || 1;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      setLogo(canvas.toDataURL("image/png"));
    };
    img.onerror = () => toast("That image couldn't be read");
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

export function initLogo() {
  $("#logoInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > MAX_BYTES) toast("Logo must be under 5 MB");
    else readFile(file);
    e.target.value = "";
  });
  $("#logoRemove").addEventListener("click", e => { e.preventDefault(); setLogo(""); });
}
