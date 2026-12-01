/* Google AdSense: activate each ad unit on the page (<ins class="adsbygoogle">, from partials/ad-unit.html).
   The AdSense script itself is loaded in <head> (layouts/base.html) when a publisher ID is set in config.js. */
export function initAds() {
  document.querySelectorAll("ins.adsbygoogle").forEach(() => {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* blocked by an ad blocker */ }
  });
}
