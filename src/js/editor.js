/* Entry point for the invoice editor (app.html). */
import { initAnalytics } from "./ui/analytics.js";
import { initAds } from "./ui/ads.js";
import { initEditor } from "./editor/main.js";

initAnalytics();
initAds();
initEditor();
