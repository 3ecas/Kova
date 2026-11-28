/* Free tier: Google AdSense if configured, otherwise a "Go Pro" house ad. Pro users see nothing. */
import CONFIG from "../../config.js";
import { $ } from "../lib/dom.js";
import { state } from "./state.js";

let adsenseLoaded = false;

function loadAdsense({ adsenseClient, adsenseSlot }) {
  if (adsenseLoaded) return;
  adsenseLoaded = true;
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

export function renderAds() {
  const ads = CONFIG.ads || {};
  const useAdsense = !!(ads.enabled && ads.adsenseClient && ads.adsenseSlot);
  $("#adSlot").hidden = state.pro;
  $("#houseAd").hidden = state.pro || useAdsense;
  $("#adBox").hidden = state.pro || !useAdsense;
  if (!state.pro && useAdsense) loadAdsense(ads);
}
