/* Privacy-friendly analytics (Plausible). Only loads if a domain is set in config.js. */
import CONFIG from "../../config.js";

export function initAnalytics() {
  const domain = CONFIG.analytics && CONFIG.analytics.plausibleDomain;
  if (!domain) return;
  const s = document.createElement("script");
  s.defer = true;
  s.dataset.domain = domain;
  s.src = "https://plausible.io/js/script.js";
  document.head.appendChild(s);
}
