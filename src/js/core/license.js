/* Kova Pro licences: demo keys while testing, Lemon Squeezy's licence API when live.
   Switch with licenseMode / demoMode in config.js. */
import CONFIG from "../../config.js";
import { KEYS, load, save, remove } from "../lib/storage.js";

const LS_API = "https://api.lemonsqueezy.com/v1/licenses/";
const REVALIDATE_MS = 7 * 24 * 60 * 60 * 1000; // re-check real keys weekly

const read = () => load(KEYS.license, null);
const write = value => (value ? save(KEYS.license, value) : remove(KEYS.license));

async function lemonSqueezy(action, params) {
  const res = await fetch(LS_API + action, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  return res.json();
}

export const license = {
  isPro() { const l = read(); return !!(l && l.key); },
  info: read,

  async activate(rawKey) {
    const key = String(rawKey || "").trim();
    if (!key) return { ok: false, error: "Please enter your licence key." };

    if (CONFIG.demoMode || CONFIG.licenseMode === "demo") {
      if (/^DEMO-/i.test(key)) {
        write({ key, plan: "demo", activatedAt: Date.now(), validatedAt: Date.now() });
        return { ok: true };
      }
      if (CONFIG.licenseMode === "demo") return { ok: false, error: "Invalid key. (Demo mode: use a key starting with DEMO-)" };
    }

    try {
      const r = await lemonSqueezy("activate", { license_key: key, instance_name: "Kova web · " + navigator.platform });
      if (r && r.activated) {
        write({
          key,
          instanceId: r.instance && r.instance.id,
          plan: (r.meta && r.meta.variant_name) || "pro",
          email: r.meta && r.meta.customer_email,
          activatedAt: Date.now(),
          validatedAt: Date.now(),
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
    if (l && l.instanceId && CONFIG.licenseMode === "lemonsqueezy") {
      lemonSqueezy("deactivate", { license_key: l.key, instance_id: l.instanceId }).catch(() => {});
    }
  },

  /** Expired or refunded keys lose Pro. Network failures are ignored so offline users keep access. */
  async revalidate() {
    const l = read();
    if (!l || l.plan === "demo" || CONFIG.licenseMode !== "lemonsqueezy") return;
    if (Date.now() - (l.validatedAt || 0) < REVALIDATE_MS) return;
    try {
      const params = { license_key: l.key };
      if (l.instanceId) params.instance_id = l.instanceId;
      const r = await lemonSqueezy("validate", params);
      const status = r && r.license_key && r.license_key.status;
      if (r && r.valid && status !== "expired" && status !== "disabled") {
        l.validatedAt = Date.now(); write(l);
      } else if (r && r.valid === false) {
        write(null); location.reload();
      }
    } catch (e) { /* offline: keep access */ }
  },

  /** Send the visitor to the Lemon Squeezy checkout. Returns false if no checkout link is configured. */
  checkout(plan) {
    const url = plan === "lifetime" ? CONFIG.checkout.lifetimeUrl : CONFIG.checkout.monthlyUrl;
    if (!url) return false;
    window.location.href = url;
    return true;
  },
};
