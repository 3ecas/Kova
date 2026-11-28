/* Entry point for every public page (home, templates, guides, legal). */
import { initNav } from "./ui/nav.js";
import { initAnalytics } from "./ui/analytics.js";
import { initModals } from "./ui/modals.js";
import { license } from "./core/license.js";

initNav();
initAnalytics();
initModals();
license.revalidate();
