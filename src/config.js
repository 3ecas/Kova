/* =====================================================================
   KOVA — SITE CONFIGURATION
   The only file you need to edit to launch.
   It's read twice: by the build (site URL, email go into the pages)
   and by the site's JavaScript (ads, analytics).
   After editing, commit and push: GitHub rebuilds and redeploys the site.
   ===================================================================== */
const CONFIG = {
  brand: {
    name: "Kova",
    tagline: "Professional invoices in under a minute.",
    supportEmail: "hello@example.com",        // <-- your contact address
    siteUrl: "https://3ecas.github.io/Kova/"   // <-- change to your domain later
  },

  /* ---- Ads (Google AdSense) --------------------------------------
     After AdSense approves the site, set enabled: true and paste your
     publisher ID and ad slot ID. Until then no ad space is shown.     */
  ads: {
    enabled: false,
    adsenseClient: "",   // e.g. ca-pub-1234567890123456
    adsenseSlot: ""      // e.g. 1234567890
  },

  /* ---- Analytics (optional, privacy-friendly) ---------------------- */
  analytics: {
    plausibleDomain: ""  // e.g. kova.app  (leave blank to disable)
  }
};

export default CONFIG;
