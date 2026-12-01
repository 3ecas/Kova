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
     publisherId: your AdSense publisher ID (the same for all your sites).
       With it set, every page loads the AdSense code (needed for Google's
       review, and it runs Auto ads, which you switch on inside AdSense)
       and ads.txt is generated.
     slots: optional ad units (AdSense → Ads → By ad unit → Display ads).
       Paste a unit's ID to place an ad there; leave empty to rely on Auto ads. */
  ads: {
    publisherId: "pub-7211056990644207",
    slots: {
      editor: "",    // invoice editor, under the form
      article: "",   // template & guide pages, after the article
      sidebar: ""    // template & guide pages, in the sidebar
    }
  },

  /* ---- Analytics (optional, privacy-friendly) ---------------------- */
  analytics: {
    plausibleDomain: ""  // e.g. kova.app  (leave blank to disable)
  }
};

export default CONFIG;
