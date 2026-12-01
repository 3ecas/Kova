/* Entry point for every public page (home, templates, guides, legal). */
import { initNav } from "./ui/nav.js";
import { initAnalytics } from "./ui/analytics.js";
import { initAds } from "./ui/ads.js";

initNav();
initAnalytics();
initAds();
