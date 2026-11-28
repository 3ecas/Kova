/* Google AdSense. The ad space only appears once AdSense is enabled in config.js. */
import CONFIG from "../../config.js";
import { $ } from "../lib/dom.js";

export function renderAds() {
  const { enabled, adsenseClient, adsenseSlot } = CONFIG.ads || {};
  const slot = $("#adSlot");
  slot.hidden = !(enabled && adsenseClient && adsenseSlot);
  if (slot.hidden || slot.dataset.loaded) return;
  slot.dataset.loaded = "1";

  const ins = document.createElement("ins");
  ins.className = "adsbygoogle";
  ins.dataset.adClient = adsenseClient;
  ins.dataset.adSlot = adsenseSlot;
  ins.dataset.adFormat = "auto";
  ins.dataset.fullWidthResponsive = "true";
  $("#adBox").appendChild(ins);

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(adsenseClient);
  script.onload = () => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ad blocked */ } };
  document.head.appendChild(script);
}
