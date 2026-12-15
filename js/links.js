/* =========================================================================
   CLEAN ADDRESSES. Keeps "#" out of the address bar.
   - The home page's sections have real addresses (/work/, /process/ …). They all
     show the home page (see "rewrites" in vercel.json), scrolled to that section.
   - Links to one part of a case study scroll there and leave the address alone.
   - Old links with a "#" still land in the right place, then the "#" is removed.
   ========================================================================= */
window.Links = (function () {
  // Address → the id of the section on the home page. Add new ones to vercel.json and js/visits.js too.
  const SECTIONS = { "/work/": "work", "/process/": "process", "/branding/": "branding", "/contact/": "about" };
  const isHome = document.body.dataset.page === "home";
  const KEY = "jump"; // remembers which part of the next page to open, for this tab only
  const byId = (id) => id && document.getElementById(id);

  // The part of THIS page a link points to, if any
  function targetOf(a) {
    if (a.origin !== location.origin) return null;
    if (isHome && !a.hash) return byId(a.pathname === "/" ? "top" : SECTIONS[a.pathname]);
    return a.pathname === location.pathname ? byId(a.hash.slice(1)) : null;
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
    const el = targetOf(a);
    if (el) {
      e.preventDefault();
      if (!a.hash && a.pathname !== location.pathname) history.pushState(null, "", a.pathname);
      el.scrollIntoView();
      // Move keyboard focus too, as a normal "#" link would
      el.tabIndex = -1; el.style.outline = "none"; el.focus({ preventScroll: true });
      el.addEventListener("blur", () => el.removeAttribute("tabindex"), { once: true });
    } else if (a.hash && a.origin === location.origin && a.pathname !== location.pathname) {
      try { sessionStorage.setItem(KEY, a.pathname + a.hash); } catch (err) { return; } // storage blocked: follow the link as it is
      e.preventDefault();
      location.href = a.pathname + a.search;
    }
  });

  // The part of the page this visit should open at, if any
  function arriving() {
    if (location.hash) return byId(location.hash.slice(1));
    try {
      const [path, id] = (sessionStorage.getItem(KEY) || "").split("#");
      if (id && path === location.pathname) return byId(id);
    } catch (e) { /* storage blocked */ }
    return isHome ? byId(SECTIONS[location.pathname]) : null;
  }

  // Call once the page's content is in place
  function arrive() {
    const el = arriving(), hadHash = !!location.hash;
    try { sessionStorage.removeItem(KEY); } catch (e) { /* storage blocked */ }
    if (hadHash) {
      const path = isHome && el && Object.keys(SECTIONS).find((k) => SECTIONS[k] === el.id);
      history.replaceState(null, "", (path || location.pathname) + location.search);
    }
    const nav = performance.getEntriesByType("navigation")[0];
    if (!el || (!hadHash && nav && /reload|back_forward/.test(nav.type))) return; // the browser goes back to where they were
    // Jump there, and keep it lined up for a few seconds while images load and push things down.
    // Stops as soon as the visitor does anything.
    const jump = () => el.scrollIntoView({ behavior: "instant" });
    const settle = new ResizeObserver(jump);
    let stopped = false;
    const stop = () => { stopped = true; settle.disconnect(); };
    setTimeout(() => { if (stopped) return; jump(); settle.observe(document.querySelector("main")); }, 50);
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
    setTimeout(stop, 5000);
  }

  return { targetOf, arriving, arrive };
})();
