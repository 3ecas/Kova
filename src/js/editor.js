/* Entry point for the invoice editor (app.html). */
import { initAnalytics } from "./ui/analytics.js";
import { initModals } from "./ui/modals.js";
import { license } from "./core/license.js";
import { initEditor } from "./editor/main.js";

initAnalytics();
initModals();
license.revalidate();
initEditor();
