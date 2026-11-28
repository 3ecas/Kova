/* PDF export with html2pdf.js (vendor/html2pdf.bundle.min.js, loaded as a classic script). */
import { $ } from "../lib/dom.js";
import { fileSafe } from "../lib/format.js";
import { toast } from "../ui/toast.js";
import { state } from "./state.js";
import { upsertHistory } from "./history.js";

const PDF_OPTIONS = {
  margin: [8, 0, 8, 0],
  image: { type: "jpeg", quality: 0.96 },
  html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff" },
  jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
  pagebreak: { mode: ["css"], avoid: ["tr", ".inv-sum", ".inv-notes"] },
};

async function waitForLibrary() {
  for (let i = 0; i < 50 && !window.html2pdf; i++) await new Promise(r => setTimeout(r, 100));
  return !!window.html2pdf;
}

function fileName(inv) {
  return [fileSafe(inv.docTitle || "Invoice"), fileSafe(inv.number), fileSafe(inv.to.name)].filter(Boolean).join("-") + ".pdf";
}

async function download() {
  const btn = $("#downloadBtn"), label = $("#downloadLabel");
  btn.disabled = true;
  label.textContent = "Preparing PDF…";
  let host;
  try {
    if (!(await waitForLibrary())) throw new Error("PDF library failed to load");
    // Capture an unscaled copy pinned to the top-left, so scroll position and
    // the preview's CSS scaling can't distort the PDF.
    const sheet = $("#sheet");
    const copy = sheet.cloneNode(true);
    copy.removeAttribute("id");
    copy.classList.add("for-pdf");
    // Hidden parts (e.g. the empty logo <img>) aren't printed; removing them also stops
    // the PDF library from trying to load an image that has no source.
    copy.querySelectorAll("[hidden]").forEach(el => el.remove());
    copy.style.setProperty("--accent", sheet.style.getPropertyValue("--accent"));
    host = document.createElement("div");
    host.className = "pdf-host";
    host.appendChild(copy);
    document.body.appendChild(host);

    await window.html2pdf().set({ ...PDF_OPTIONS, filename: fileName(state.inv) }).from(copy).save();

    if (state.pro) { upsertHistory(); toast("PDF downloaded · saved to history"); }
    else toast("PDF downloaded");
  } catch (err) {
    console.error(err);
    toast("Sorry, the PDF couldn't be created. Try Print → Save as PDF.");
  } finally {
    if (host) host.remove();
    btn.disabled = false;
    label.textContent = "Download PDF";
  }
}

export function initPdf() {
  $("#downloadBtn").addEventListener("click", download);
}
