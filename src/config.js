/* =====================================================================
   KOVA — SITE CONFIGURATION
   This is the only file you need to edit to launch.
   It's read twice: by the build (prices, links, email go into the pages)
   and by the site's JavaScript (checkout, licences, ads, analytics).
   After editing, commit and push: GitHub rebuilds and redeploys the site.
   ===================================================================== */
const CONFIG = {
  brand: {
    name: "Kova",
    tagline: "Professional invoices in under a minute.",
    supportEmail: "hello@example.com",        // <-- your support address
    siteUrl: "https://3ecas.github.io/Kova/"   // <-- change to your domain later
  },

  pricing: {
    currencySymbol: "$",
    monthly: 6,          // Pro monthly price
    lifetime: 39         // Pro one-time price
  },

  /* ---- Payments (Lemon Squeezy) ------------------------------------
     1. Create a store at lemonsqueezy.com
     2. Create two products: "Kova Pro Monthly" (subscription) and
        "Kova Pro Lifetime" (single payment). Enable "License keys"
        on both.
     3. Paste each product's checkout link below.
     4. Set licenseMode to "lemonsqueezy" and demoMode to false.     */
  checkout: {
    monthlyUrl: "",      // e.g. https://yourstore.lemonsqueezy.com/buy/xxxx
    lifetimeUrl: ""
  },
  licenseMode: "demo",   // "demo" | "lemonsqueezy"
  demoMode: true,        // true: any key starting with DEMO- unlocks Pro

  /* ---- Ads (Google AdSense) — free users only ---------------------- */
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
