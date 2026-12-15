/* =========================================================================
   VISITOR TRACKING. Sends anonymous page views, clicks, scrolling and speed
   to the database that the /dashboard/ page reads.

   What it never collects: anything typed into a form, names, emails, IP
   addresses or cookies. A random visit number lives in the tab and is gone
   when the tab closes. Visitors who send "Do Not Track" or "Global Privacy
   Control" are skipped, and so is any browser that has signed in to /dashboard/.
   ========================================================================= */
(function () {
  /* A "Back office" link in the footer, only in browsers signed in to the dashboard. Visitors never see it. */
  try {
    const foot = document.querySelector(".footer p, .site-footer .fine");
    if (foot && window.top === window && localStorage.getItem("visits:login")) {
      const a = document.createElement("a");
      a.href = "/dashboard/"; a.textContent = "Back office"; a.style.cssText = "color:inherit;margin-left:1em";
      foot.append(a);
    }
  } catch (e) { /* storage blocked: no link */ }

  const C = window.VISITS_CONFIG || {};
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (!C.url || !C.key || (local && !C.trackLocal)) return;
  if (window.top !== window) return; // the dashboard shows pages in a frame: don't count those
  if (/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent)) return;
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  let visit;
  try {
    if (localStorage.getItem("visits:me")) return;
    // Same tab within 30 minutes = same visit
    const [id, at] = (sessionStorage.getItem("visits:id") || "").split("|");
    visit = id && Date.now() - at < 18e5 ? id : crypto.randomUUID();
  } catch (e) { return; }
  const keepVisit = () => { try { sessionStorage.setItem("visits:id", visit + "|" + Date.now()); } catch (e) { /* storage full or blocked */ } };
  keepVisit();

  const missing = "missing" in document.body.dataset;
  const isPrivate = !!document.querySelector('meta[name="robots"][content*="noindex"]'); // locked pages: visits and time only
  const path = missing ? "/404/" : location.pathname.replace(/index\.html$/, "").replace(/^\/(work|process|branding|contact)\/$/, "/"); // the home page's sections count as Home
  const cut = (t, n) => String(t || "").replace(/\s+/g, " ").trim().slice(0, n);

  /* ---------- Sending ---------- */
  let view, queue = [];
  const add = (type, data) => { queue.push({ visit, view, type, path, vw: innerWidth, small: innerWidth <= C.smallScreen, data: data || {} }); };
  function send() {
    while (queue.length) {
      fetch(C.url + "/rest/v1/rpc/record_visits", {
        method: "POST", keepalive: true, // keepalive: still arrives if the page is closing
        headers: { "Content-Type": "application/json", apikey: C.key },
        body: JSON.stringify({ events: queue.splice(0, 40) })
      }).catch(() => { /* never let tracking disturb the page */ });
    }
  }
  setInterval(send, 8000);

  /* ---------- Page views ---------- */
  let secs, depth, zones, speed, lastInput;
  function startView() {
    view = crypto.randomUUID();
    secs = 0; depth = 0; zones = {}; speed = {}; lastInput = Date.now();
    const q = new URLSearchParams(location.search);
    let from = "";
    try { if (document.referrer) from = new URL(document.referrer).host; } catch (e) { /* unreadable referrer */ }
    add("view", {
      from: from === location.host ? "" : cut(from, 80),
      campaign: cut(q.get("utm_source") || q.get("utm_campaign"), 60),
      ...(missing ? { wanted: cut(location.pathname, 120) } : {})
    });
    send();
  }

  /* ---------- Time, scrolling and which sections were seen ---------- */
  const zoneKey = (el) => el.id ? "#" + el.id : "." + (el.classList[0] || el.tagName.toLowerCase());
  function look() {
    const doc = document.documentElement;
    depth = Math.max(depth, Math.min(100, Math.round((scrollY + innerHeight) / doc.scrollHeight * 100)));
    document.querySelectorAll(C.zones).forEach((z) => {
      const r = z.getBoundingClientRect();
      const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      // "Seen" = half of the section is on screen, or it fills half of the screen
      if (seen > 0 && (seen >= r.height / 2 || seen >= innerHeight / 2)) zones[zoneKey(z)] = (zones[zoneKey(z)] || 0) + 1;
    });
  }
  setInterval(() => {
    if (document.hidden || Date.now() - lastInput > 30000) return; // away or idle: stop the clock
    secs++;
    if (!isPrivate) look();
  }, 1000);
  ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"].forEach((t) => addEventListener(t, () => { lastInput = Date.now(); }, { passive: true, capture: true }));

  // Sent each time the page is hidden or closed, with running totals; the dashboard keeps the latest.
  const leave = () => { keepVisit(); add("leave", { secs, ...(isPrivate ? {} : { depth, zones }), speed }); send(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) leave(); });
  addEventListener("pageshow", (e) => { if (e.persisted) startView(); }); // came back with the Back button

  /* ---------- Clicks ---------- */
  const CLICKABLE = 'a, button, input, select, textarea, label, summary, canvas, dialog, [role="button"], [tabindex]:not([tabindex="-1"]), [data-drag], .proto-device';
  function selectorFor(el) {
    const parts = [];
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.id) { parts.unshift("#" + CSS.escape(el.id)); return parts.join(" > "); }
      const same = [...el.parentElement.children].filter((x) => x.tagName === el.tagName);
      parts.unshift(el.tagName.toLowerCase() + (same.length > 1 ? `:nth-of-type(${same.indexOf(el) + 1})` : ""));
    }
    return ["body", ...parts].join(" > ");
  }
  function labelFor(el) {
    if (el.matches("input, select, textarea")) return "Field: " + cut(el.name || el.type, 40);
    // Text inside the form can repeat what someone typed, so only its fixed labels and buttons are named
    if (el.closest("form") && !el.matches("button, label")) return "Form area";
    if (el.matches("label")) return cut((el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.textContent : el.textContent), 60);
    const img = el.matches("img") ? el : el.querySelector("img");
    return cut(el.getAttribute("aria-label") || el.innerText || (img && img.alt) || (el.classList[0] || el.tagName.toLowerCase()).replace(/-/g, " "), 60);
  }
  let recent = [], lastLabel = null;
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    // Clicking a label also "clicks" its checkbox: count that once
    const lab = t.closest("label"), now = Date.now();
    if (lab && t.matches("input") && lastLabel && lastLabel.el === lab && now - lastLabel.at < 60) return;
    lastLabel = lab ? { el: lab, at: now } : null;

    const link = t.closest("a[href]");
    if (link) {
      const goal = /^mailto:/i.test(link.href) ? "email" : /linkedin\.com/i.test(link.href) ? "linkedin" : /\.pdf($|[?#])/i.test(link.href) ? "resume" : "";
      if (goal) add("goal", { name: goal });
    }
    if (isPrivate) return;

    const hit = t.closest(CLICKABLE), el = hit || t;
    if (!hit && String(getSelection())) return; // selecting text, not clicking
    const r = el.getBoundingClientRect(), zone = t.closest(C.zones);
    const part = (v, start, size) => e.detail === 0 || !size ? 0.5 : Math.round(Math.min(1, Math.max(0, (v - start) / size)) * 1000) / 1000;
    const calm = t.closest("button, label, input, textarea, canvas, [data-drag], .proto-device"); // fine to press quickly
    recent = recent.filter((c) => now - c.at < 1000 && Math.hypot(c.x - e.clientX, c.y - e.clientY) < 30);
    recent.push({ at: now, x: e.clientX, y: e.clientY });
    add("click", {
      el: selectorFor(el).slice(0, 300), label: labelFor(el),
      x: part(e.clientX, r.left, r.width), y: part(e.clientY, r.top, r.height),
      zone: zone ? zoneKey(zone) : "",
      ...(hit ? {} : { dead: true }),                              // clicked something that isn't clickable
      ...(!calm && recent.length === 3 ? { rage: true } : {})      // three quick clicks in one spot
    });
  }, true);

  // Order slip delivered (home.js adds "sent" to the slip on success)
  const slip = document.getElementById("slip");
  if (slip) {
    let was = false;
    new MutationObserver(() => {
      const is = slip.classList.contains("sent");
      if (is && !was) { add("goal", { name: "slip" }); send(); }
      was = is;
    }).observe(slip, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- Speed (Google's Core Web Vitals) ---------- */
  const watch = (type, fn, extra) => {
    try { new PerformanceObserver((l) => l.getEntries().forEach(fn)).observe({ type, buffered: true, ...extra }); } catch (e) { /* not in this browser */ }
  };
  const startedHidden = document.hidden;
  startView();
  if (!startedHidden) watch("largest-contentful-paint", (e) => { speed.lcp = Math.round(e.startTime); });
  watch("event", (e) => { if (e.interactionId) speed.inp = Math.max(speed.inp || 0, Math.round(e.duration)); }, { durationThreshold: 40 });
  let win = 0, first = 0, last = 0;
  speed.cls = 0;
  watch("layout-shift", (e) => {
    if (e.hadRecentInput) return;
    if (e.startTime - last < 1000 && e.startTime - first < 5000) win += e.value; else { win = e.value; first = e.startTime; }
    last = e.startTime;
    speed.cls = Math.max(speed.cls || 0, Math.round(win * 1000) / 1000);
  });

  /* ---------- Script errors ---------- */
  let errors = 0;
  addEventListener("error", (e) => {
    if (!e.message || ++errors > 5) return;
    add("error", { message: isPrivate ? "Error on a private page" : cut(e.message, 160), file: cut((e.filename || "").split("/").pop(), 60), line: e.lineno || 0 });
  });
})();
