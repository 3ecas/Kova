/* Kova — shared UI: prices, nav, upgrade + licence modals, analytics */
(function () {
  const CFG = window.KOVA_CONFIG || {};
  const P = CFG.pricing || { currencySymbol: "$", monthly: 6, lifetime: 39 };
  const $ = (s, r = document) => r.querySelector(s);

  // Prices + brand text from config
  document.querySelectorAll("[data-price='monthly']").forEach(el => (el.textContent = P.currencySymbol + P.monthly));
  document.querySelectorAll("[data-price='lifetime']").forEach(el => (el.textContent = P.currencySymbol + P.lifetime));
  document.querySelectorAll("[data-support-email]").forEach(el => {
    el.textContent = CFG.brand.supportEmail; if (el.tagName === "A") el.href = "mailto:" + CFG.brand.supportEmail;
  });
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  // Sticky nav border
  const nav = $(".nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Analytics (Plausible) — only if configured
  if (CFG.analytics && CFG.analytics.plausibleDomain) {
    const s = document.createElement("script");
    s.defer = true; s.dataset.domain = CFG.analytics.plausibleDomain;
    s.src = "https://plausible.io/js/script.js";
    document.head.appendChild(s);
  }

  // ---- Modals --------------------------------------------------------
  const tick = '<svg class="check" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"/></svg>';
  const wrap = document.createElement("div");
  wrap.innerHTML = `
  <div class="modal-backdrop" id="upgradeModal" role="dialog" aria-modal="true" aria-labelledby="upTitle">
    <div class="modal">
      <button class="x" data-close aria-label="Close">×</button>
      <span class="kicker">Kova Pro</span>
      <h3 id="upTitle">Look established. Get paid faster.</h3>
      <ul style="list-style:none;padding:0;margin:14px 0 22px;display:grid;gap:9px;font-size:15px">
        <li style="display:flex;gap:9px">${tick}Remove “Made with Kova” from your invoices</li>
        <li style="display:flex;gap:9px">${tick}No ads, ever</li>
        <li style="display:flex;gap:9px">${tick}Saved clients — fill details in one click</li>
        <li style="display:flex;gap:9px">${tick}Invoice history with paid / unpaid tracking</li>
        <li style="display:flex;gap:9px">${tick}Custom brand colour on every invoice</li>
      </ul>
      <div style="display:grid;gap:10px">
        <button class="btn btn-primary btn-block" data-buy="lifetime">Get lifetime access · ${P.currencySymbol}${P.lifetime} once</button>
        <button class="btn btn-ghost btn-block" data-buy="monthly">Or ${P.currencySymbol}${P.monthly} / month</button>
      </div>
      <p class="msg" id="buyMsg"></p>
      <p style="text-align:center;font-size:14px;color:var(--muted);margin:6px 0 0">Already bought? <a href="#" data-open-license>Enter your licence key</a></p>
    </div>
  </div>
  <div class="modal-backdrop" id="licenseModal" role="dialog" aria-modal="true" aria-labelledby="licTitle">
    <div class="modal">
      <button class="x" data-close aria-label="Close">×</button>
      <h3 id="licTitle">Activate Kova Pro</h3>
      <p style="color:var(--muted);font-size:15px">Paste the licence key from your purchase email.</p>
      <form id="licForm">
        <div class="field"><label for="licKey">Licence key</label>
          <input class="input" id="licKey" autocomplete="off" spellcheck="false" placeholder="XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX"></div>
        <button class="btn btn-primary btn-block" type="submit" id="licBtn">Activate</button>
        <p class="msg" id="licMsg"></p>
      </form>
    </div>
  </div>`;
  document.body.appendChild(wrap);

  const open = id => { document.getElementById(id).classList.add("open"); };
  const closeAll = () => document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-close],[data-open-upgrade],[data-open-license],[data-buy]");
    if (!t) { if (e.target.classList.contains("modal-backdrop")) closeAll(); return; }
    if (t.hasAttribute("data-close")) closeAll();
    if (t.hasAttribute("data-open-upgrade")) { e.preventDefault(); closeAll(); open("upgradeModal"); }
    if (t.hasAttribute("data-open-license")) { e.preventDefault(); closeAll(); open("licenseModal"); setTimeout(() => $("#licKey").focus(), 50); }
    if (t.hasAttribute("data-buy")) {
      e.preventDefault();
      if (!window.KovaLicense.checkout(t.dataset.buy)) {
        const m = $("#buyMsg"); m.className = "msg err";
        m.textContent = CFG.demoMode
          ? "Checkout isn't connected yet. Demo mode: activate with any key starting with DEMO-"
          : "Checkout is temporarily unavailable. Please try again soon.";
        if (!t.closest("#upgradeModal")) open("upgradeModal");
      }
    }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  $("#licForm").addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $("#licBtn"), msg = $("#licMsg");
    btn.disabled = true; btn.textContent = "Checking…"; msg.textContent = "";
    const r = await window.KovaLicense.activate($("#licKey").value);
    btn.disabled = false; btn.textContent = "Activate";
    if (r.ok) {
      msg.className = "msg ok"; msg.textContent = "Pro unlocked. Enjoy!";
      setTimeout(() => { closeAll(); document.dispatchEvent(new CustomEvent("kova:pro")); }, 700);
    } else { msg.className = "msg err"; msg.textContent = r.error; }
  });

  window.KovaUI = { openUpgrade: () => open("upgradeModal"), openLicense: () => open("licenseModal"), closeAll };
})();
