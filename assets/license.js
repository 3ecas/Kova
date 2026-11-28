/* Kova — Pro licence handling (demo + Lemon Squeezy) */
(function () {
  const CFG = window.KOVA_CONFIG || {};
  const KEY = "kova.license";
  const LS_API = "https://api.lemonsqueezy.com/v1/licenses/";
  const REVALIDATE_MS = 7 * 24 * 60 * 60 * 1000;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  function write(v) {
    try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {}
  }

  async function lsCall(action, params) {
    const body = new URLSearchParams(params);
    const res = await fetch(LS_API + action, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    return res.json();
  }

  const KovaLicense = {
    isPro() {
      const l = read();
      return !!(l && l.key);
    },
    info() { return read(); },

    async activate(rawKey) {
      const key = String(rawKey || "").trim();
      if (!key) return { ok: false, error: "Please enter your licence key." };

      if (CFG.demoMode || CFG.licenseMode === "demo") {
        if (/^DEMO-/i.test(key)) {
          write({ key, plan: "demo", activatedAt: Date.now(), validatedAt: Date.now() });
          return { ok: true };
        }
        if (CFG.licenseMode === "demo") return { ok: false, error: "Invalid key. (Demo mode: use a key starting with DEMO-)" };
      }

      try {
        const r = await lsCall("activate", { license_key: key, instance_name: "Kova web · " + navigator.platform });
        if (r && r.activated) {
          write({
            key,
            instanceId: r.instance && r.instance.id,
            plan: (r.meta && r.meta.variant_name) || "pro",
            email: r.meta && r.meta.customer_email,
            activatedAt: Date.now(),
            validatedAt: Date.now()
          });
          return { ok: true };
        }
        return { ok: false, error: (r && r.error) || "That key couldn't be activated." };
      } catch (e) {
        return { ok: false, error: "Couldn't reach the licence server. Check your connection and try again." };
      }
    },

    deactivate() {
      const l = read();
      write(null);
      if (l && l.instanceId && CFG.licenseMode === "lemonsqueezy") {
        lsCall("deactivate", { license_key: l.key, instance_id: l.instanceId }).catch(() => {});
      }
    },

    /* Re-check a real licence weekly; expired / refunded keys lose Pro.
       Network failures are ignored so offline users keep access. */
    async revalidate() {
      const l = read();
      if (!l || l.plan === "demo" || CFG.licenseMode !== "lemonsqueezy") return;
      if (Date.now() - (l.validatedAt || 0) < REVALIDATE_MS) return;
      try {
        const params = { license_key: l.key };
        if (l.instanceId) params.instance_id = l.instanceId;
        const r = await lsCall("validate", params);
        const status = r && r.license_key && r.license_key.status;
        if (r && r.valid && status !== "expired" && status !== "disabled") {
          l.validatedAt = Date.now(); write(l);
        } else if (r && r.valid === false) {
          write(null); location.reload();
        }
      } catch (e) { /* offline: keep access */ }
    },

    checkout(plan) {
      const url = plan === "lifetime" ? CFG.checkout && CFG.checkout.lifetimeUrl : CFG.checkout && CFG.checkout.monthlyUrl;
      if (url) { window.location.href = url; return true; }
      return false;
    }
  };

  window.KovaLicense = KovaLicense;
  KovaLicense.revalidate();
})();
