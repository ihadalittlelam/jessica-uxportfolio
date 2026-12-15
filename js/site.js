/* =========================================================================
   SITE BEHAVIOUR. You shouldn't need to edit this file to change content.
   Content lives in js/data.js; prototypes in js/prototype.js.
   ========================================================================= */
(function () {
  const S = window.SITE, P = window.PROJECTS;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header and footer (shared by every page) ---------- */
  function chrome() {
    const header = $("#site-header");
    if (header) header.innerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <a class="brand logo" href="/" aria-label="${esc(S.name)}, home"><span class="logo-first" aria-hidden="true"><span>J</span><span>e</span><span>s</span><span>s</span><span>i</span><span>c</span><span>a</span></span><span class="logo-last" aria-hidden="true"><span class="logo-en">Lam</span><span class="logo-zh">林</span></span></a>
      <nav aria-label="Main">
        <a href="/#work"${document.body.dataset.page === "case" && !("missing" in document.body.dataset) ? ' aria-current="true"' : ""}>Case studies</a>
        <a href="/#process">How I work</a>
        <a href="/#about">Contact</a>
        <a href="${S.resume}"${document.body.dataset.page === "resume" ? ' aria-current="page"' : ""}>Résumé</a>
      </nav>`;
    const footer = $("#site-footer");
    if (footer) footer.innerHTML = `
      <div class="footer-inner">
        <h2>Got a flow people keep abandoning? Let's look at it together.</h2>
        <p class="footer-links">
          <a class="button" href="mailto:${S.email}">Email me</a>
          <a href="${S.linkedin}" rel="noopener">LinkedIn</a>
          <a href="${S.resume}">View résumé</a>
          <a href="${S.resumePdf}" download="Jessica-Lam-Resume.pdf">Download résumé (PDF)</a>
        </p>
        <p class="fine">© ${new Date().getFullYear()} ${esc(S.name)}. Based in ${esc(S.location)}.</p>
      </div>`;
  }

  /* ---------- Numbers that count up once when they scroll into view ---------- */
  function fmt(n, m) {
    const d = m.decimals || 0;
    const s = Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (m.prefix || "") + s + (m.suffix || "");
  }
  function metricsHTML(metrics) {
    return metrics.map((m, i) => `<div class="metric"><span class="metric-value" data-i="${i}">${fmt(m.value, m)}</span><span class="metric-label">${esc(m.label)}</span></div>`).join("");
  }
  function animateMetrics(root, metrics) {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const els = root.querySelectorAll(".metric-value");
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const m = metrics[en.target.dataset.i], from = m.from != null ? m.from : 0, t0 = performance.now(), dur = 1100;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        en.target.textContent = fmt(from + (m.value - from) * e, m);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Lightbox for any image with data-zoom ---------- */
  function lightbox() {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.innerHTML = `<button type="button" class="lightbox-close" aria-label="Close image">Close</button><figure><img alt=""><figcaption></figcaption></figure>`;
    document.body.appendChild(dlg);
    document.addEventListener("click", e => {
      const z = e.target.closest("[data-zoom]");
      if (z) {
        const i = z.querySelector("img");
        $("img", dlg).src = i.src; $("img", dlg).alt = i.alt;
        $("figcaption", dlg).textContent = z.dataset.caption || i.alt;
        dlg.showModal();
      }
    });
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".lightbox-close")) dlg.close(); });
  }

  function figure(im, eager) {
    return `<button type="button" class="shot" data-zoom data-caption="${esc(im.caption || im.alt)}" aria-label="Enlarge: ${esc(im.alt)}">
      <img src="${im.src}" alt="${esc(im.alt)}" loading="${eager ? "eager" : "lazy"}" decoding="async"></button>`;
  }

  /* ---------- User flow diagram ---------- */
  function renderFlow(host, flow, onPick) {
    host.classList.add("flow");
    host.innerHTML = `<div class="flow-cols">${flow.columns.map(col => `<div class="flow-col">${col.map(n =>
      `<button type="button" class="flow-node${n.isNew ? " is-new" : ""}" data-node="${n.id}">${esc(n.label)}${n.isNew ? `<span class="flow-new">New</span>` : ""}</button>`).join("")}</div>`).join("")}</div>
      <svg class="flow-lines" aria-hidden="true"></svg>`;
    const svg = $("svg", host);
    function draw() {
      const box = host.getBoundingClientRect();
      svg.setAttribute("width", box.width); svg.setAttribute("height", box.height);
      const vertical = getComputedStyle($(".flow-cols", host)).flexDirection === "column";
      svg.innerHTML = `<defs><marker id="arrow-${host.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>` +
        flow.edges.map(([a, b]) => {
          const A = $(`[data-node="${a}"]`, host).getBoundingClientRect(), B = $(`[data-node="${b}"]`, host).getBoundingClientRect();
          let x1, y1, x2, y2, d;
          const sameRow = Math.abs(A.top - B.top) < 4;
          if (vertical && sameRow) {
            x1 = A.right - box.left; y1 = A.top + A.height / 2 - box.top; x2 = B.left - box.left - 2; y2 = B.top + B.height / 2 - box.top;
            d = `M${x1} ${y1} L${x2} ${y2}`;
          } else if (vertical) {
            x1 = A.left + A.width / 2 - box.left; y1 = A.bottom - box.top; x2 = B.left + B.width / 2 - box.left; y2 = B.top - box.top - 2;
            const my = (y1 + y2) / 2; d = `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
          } else {
            x1 = A.right - box.left; y1 = A.top + A.height / 2 - box.top; x2 = B.left - box.left - 2; y2 = B.top + B.height / 2 - box.top;
            const mx = (x1 + x2) / 2; d = `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
          }
          return `<path d="${d}" data-edge="${a} ${b}" marker-end="url(#arrow-${host.id})"/>`;
        }).join("");
    }
    new ResizeObserver(draw).observe(host);
    document.fonts && document.fonts.ready.then(draw);
    host.addEventListener("click", e => {
      const n = e.target.closest("[data-node]");
      if (!n) return;
      host.querySelectorAll(".flow-node").forEach(x => x.setAttribute("aria-pressed", x === n));
      svg.querySelectorAll("path[data-edge]").forEach(p => p.classList.toggle("on", p.dataset.edge.split(" ").includes(n.dataset.node)));
      onPick && onPick(n.dataset.node);
    });
    return {
      select(id) {
        host.querySelectorAll(".flow-node").forEach(x => x.setAttribute("aria-pressed", x.dataset.node === id));
        svg.querySelectorAll("path[data-edge]").forEach(p => p.classList.toggle("on", p.dataset.edge.split(" ").includes(id)));
      }
    };
  }

  /* ================= HOME PAGE ================= */
  function home() {
    $("#hero-title").textContent = S.heroTitle;
    $("#hero-intro").innerHTML = S.heroIntro;
    $("#hero-try").textContent = S.heroTryLabel;
    window.Prototype($("#hero-proto"), "giftcard", { showStates: false });

    // Wrap the phone in an inspector-style selection (like a selected frame in Figma)
    const device = $("#hero-proto .proto-device");
    const sel = document.createElement("div");
    sel.className = "inspect";
    sel.innerHTML = `<span class="inspect-label" aria-hidden="true"></span>
      <span class="inspect-handle tl"></span><span class="inspect-handle tr"></span><span class="inspect-handle bl"></span><span class="inspect-handle br"></span>
      <span class="inspect-size" aria-hidden="true">375 × 812</span>`;
    device.before(sel); sel.prepend(device);
    const label = $(".inspect-label", sel);
    label.textContent = "Frame: " + $("#hero-proto .proto-where").textContent;
    $("#hero-proto").addEventListener("proto:change", () => { label.textContent = "Frame: " + $("#hero-proto .proto-where").textContent; });

    // Cursor coordinate readout over the hero canvas
    const band = $("#hero-band"), coords = $("#coords");
    if (band && coords && matchMedia("(hover: hover)").matches) {
      band.addEventListener("pointermove", e => {
        const r = band.getBoundingClientRect(), x = Math.round(e.clientX - r.left), y = Math.round(e.clientY - r.top);
        coords.style.left = x + "px"; coords.style.top = y + "px";
        coords.textContent = `X ${x}  Y ${y}`;
      });
    }

    // Infinite ticker: every metric from every case study, looped
    const items = [];
    P.forEach(p => (p.metrics || []).slice(0, 2).forEach(m => items.push(
      `<li><span class="ticker-value">${fmt(m.value, m)}</span><span class="ticker-label">${esc(m.label)} · <a href="/work/${p.slug}/">${esc(p.title.replace("Decathlon ", ""))}</a></span></li>`)));
    const tickerList = `<ul class="ticker-list">${items.join("")}</ul>`;
    $("#ticker-track").innerHTML = tickerList + tickerList.replace('<ul class="ticker-list">', '<ul class="ticker-list" aria-hidden="true">').replace(/<a /g, '<a tabindex="-1" ');

    // Work list with filters
    const filters = ["All", "Research", "A/B tested", "Prototype", "App", "Food & beverage"];
    const fl = $("#work-filters");
    fl.innerHTML = filters.map((f, i) => `<button type="button" aria-pressed="${i === 0}" data-filter="${f}">${f}</button>`).join("");
    const list = $("#work-list");
    list.innerHTML = P.map((p, i) => `
      <li class="work-row" data-tags="${esc(p.tags.join("|"))}">
        <a href="/work/${p.slug}/">
          <span class="work-index">${String(i + 1).padStart(2, "0")}</span>
          <span class="work-text">
            <span class="work-title">${esc(p.title)}</span>
            <span class="work-summary">${esc(p.summary)}</span>
            <span class="work-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</span>
          </span>
          <span class="work-thumb"><img src="${p.cover.src}" alt="" loading="lazy"></span>
        </a>
      </li>`).join("");
    fl.addEventListener("click", e => {
      const b = e.target.closest("[data-filter]"); if (!b) return;
      fl.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      const f = b.dataset.filter; let shown = 0;
      list.querySelectorAll(".work-row").forEach(r => {
        const on = f === "All" || r.dataset.tags.split("|").includes(f);
        r.hidden = !on; if (on) shown++;
      });
      $("#work-count").textContent = `${shown} project${shown === 1 ? "" : "s"}`;
    });
    $("#work-count").textContent = `${P.length} projects`;

    // Process stepper
    const steps = $("#process-steps"), panel = $("#process-panel");
    steps.innerHTML = S.process.map((s, i) => `<li><button type="button" role="tab" id="tab-${i}" aria-controls="process-panel" aria-selected="${i === 0}">
      <span class="step-n">${i + 1}</span><span class="step-name">${s.name}</span></button></li>`).join("");
    const showStep = (i) => {
      const s = S.process[i];
      steps.querySelectorAll("[role=tab]").forEach((t, j) => { t.setAttribute("aria-selected", j === i); t.tabIndex = j === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "tab-" + i);
      panel.innerHTML = `<p class="process-lede">${esc(s.text)}</p>
        <div class="process-cols"><div><h3>Methods I use</h3><ul>${s.methods.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>
        <div><h3>See it in</h3><ul class="process-links">${s.projects.map(slug => { const p = P.find(x => x.slug === slug); return p ? `<li><a href="/work/${slug}/#${s.name === "Measure" ? "results" : s.name === "Design" ? "design" : "research"}">${esc(p.title)}</a></li>` : ""; }).join("")}</ul></div></div>`;
    };
    steps.addEventListener("click", e => { const t = e.target.closest("[role=tab]"); if (t) showStep([...steps.querySelectorAll("[role=tab]")].indexOf(t)); });
    steps.addEventListener("keydown", e => {
      const tabs = [...steps.querySelectorAll("[role=tab]")], i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const n = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % tabs.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + tabs.length) % tabs.length : null;
      if (n != null) { e.preventDefault(); tabs[n].focus(); showStep(n); }
    });
    showStep(0);

    // Branding gallery
    // Infinite gallery: the list is drawn twice so the loop is seamless; the copy is hidden from screen readers
    const strip = S.branding.map(b => `<li>${figure(b, true)}<span>${esc(b.caption)}</span></li>`).join("");
    $("#gallery-track").innerHTML = `<ul class="brand-strip">${strip}</ul><ul class="brand-strip" aria-hidden="true">${strip.replace(/<button /g, '<button tabindex="-1" ')}</ul>`;

    // About
    $("#about-body").innerHTML = S.about;
    $("#about-tools").innerHTML = S.tools.map(t => `<li>${esc(t)}</li>`).join("");
  }

  /* ================= PASSWORD-PROTECTED CASE STUDY =================
     The case study is AES-encrypted in work/<slug>/locked.json. The password is never stored
     on the site: it only turns the file back into readable text here, in the visitor's browser. */
  async function unlock(p, password) {
    const box = await (await fetch(`/work/${p.slug}/locked.json`)).json();
    const bytes = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const raw = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(box.salt), iterations: box.iterations },
      raw, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(box.iv) }, key, bytes(box.data));
    Object.assign(p, JSON.parse(new TextDecoder().decode(plain)), { locked: false });
  }
  function showLock(p, main) {
    const store = "unlock:" + p.slug; // remembered until the tab is closed
    main.innerHTML = `
      <section class="wrap lock">
        <p class="cs-client">${esc(p.client)}, ${esc(p.year)}</p>
        <h1>${esc(p.title)}</h1>
        <form class="lock-card">
          <h2>This one's behind the counter</h2>
          <p>The work is private, so it needs a password. Don't have one? <a href="mailto:${S.email}?subject=${encodeURIComponent("Password for " + p.title)}">Email me</a> and I'll help.</p>
          <label for="lock-pw">Password</label>
          <div class="lock-row"><input id="lock-pw" type="password" autocomplete="off" required aria-describedby="lock-msg"><button class="button" type="submit">Unlock</button></div>
          <p id="lock-msg" class="lock-msg" role="alert"></p>
        </form>
        <p><a href="/#work">Back to the other case studies</a></p>
      </section>`;
    const form = $(".lock-card", main), input = $("#lock-pw", main), msg = $("#lock-msg", main), btn = $("button", form);
    const open = async (password, quiet) => {
      btn.disabled = true; msg.textContent = quiet ? "" : "Checking…";
      try {
        await unlock(p, password);
      } catch (err) {
        btn.disabled = false;
        sessionStorage.removeItem(store);
        msg.textContent = quiet ? "" : err.name === "OperationError" ? "That password didn't work. Check it and try again." : "Something went wrong loading this page. Refresh and try again.";
        if (!quiet) input.select();
        return;
      }
      sessionStorage.setItem(store, password);
      caseStudy();
      const h1 = $("h1", main); h1.tabIndex = -1; h1.focus({ preventScroll: true });
      if (!location.hash) scrollTo(0, 0);
    };
    form.addEventListener("submit", e => { e.preventDefault(); open(input.value.trim()); });
    const saved = sessionStorage.getItem(store);
    if (saved) open(saved, true);
  }

  /* ================= CASE STUDY PAGE ================= */
  function caseStudy() {
    const slug = location.pathname.split("/").filter(Boolean).pop() || new URLSearchParams(location.search).get("p");
    const idx = P.findIndex(p => p.slug === slug);
    const p = P[idx];
    const main = $("#main");
    if (!p) { main.innerHTML = `<section class="wrap"><h1>That page isn't here.</h1><p><a href="/#work">Go to the home page</a></p></section>`; return; }
    document.title = `${p.title} · ${S.name}`;
    if (p.locked) return showLock(p, main);
    const shown = P.filter(x => !x.hidden); // "Next project" skips hidden ones
    const next = shown[(shown.indexOf(p) + 1) % shown.length];

    main.innerHTML = `
      <header class="cs-head wrap">
        <p class="cs-client">${esc(p.client)}, ${esc(p.year)}</p>
        <h1>${esc(p.title)}</h1>
        <p class="cs-summary">${esc(p.summary)}</p>
        <dl class="cs-meta">${Object.entries(p.meta).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      </header>
      <div class="cs-cover wrap">${figure(p.cover)}</div>
      ${p.metrics && p.metrics.length ? `<section class="cs-outcomes wrap" aria-label="Outcomes"><h2 class="sr-only">Outcomes</h2><div class="metrics">${metricsHTML(p.metrics)}</div></section>` : ""}
      ${p.owned ? `<section class="cs-owned wrap" aria-labelledby="owned-h"><h2 id="owned-h">What I owned</h2>
        <dl>${["Took the initiative", "Studied the evidence", "Made the decision"].map((t, i) => `<div><dt>${t}</dt><dd>${esc(p.owned[i])}</dd></div>`).join("")}</dl></section>` : ""}
      <div class="cs-body wrap">
        <nav class="cs-toc" aria-label="On this page"><ol>${p.sections.map(s => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join("")}</ol>
          <div class="cs-progress" aria-hidden="true"><span></span></div></nav>
        <div class="cs-sections">
          ${p.sections.map(s => `
            <section id="${s.id}" class="cs-section">
              <h2>${esc(s.title)}</h2>
              <div class="prose">${s.body}</div>
              ${s.extra || ""}
              ${s.notes ? `<ul class="stickies" aria-label="What we heard">${s.notes.map(n => `<li>“${esc(n)}”</li>`).join("")}</ul>` : ""}
              ${s.flow && p.flow ? `<div class="flow-host" id="flow-${p.slug}"></div>` : ""}
              ${s.prototype && p.prototype ? `<div class="cs-proto" id="cs-proto"></div>` : ""}
              ${s.id === "design" && p.externalPrototypes ? `<p class="ext-protos">${p.externalPrototypes.map(x => `<a class="button ghost" href="${x.url}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join("")}</p>` : ""}
              ${s.images && s.images.length ? `<div class="shots shots-${Math.min(s.images.length, 3)}">${s.images.map(figure).join("")}</div>` : ""}
            </section>`).join("")}
        </div>
      </div>
      <nav class="cs-next wrap" aria-label="Next project">
        <a href="/work/${next.slug}/"><span>Next project</span><strong>${esc(next.title)}</strong></a>
      </nav>`;

    animateMetrics(main, p.metrics || []);

    let proto = null, flow = null;
    if (p.prototype && $("#cs-proto")) proto = window.Prototype($("#cs-proto"), p.prototype);
    const flowHost = $(".flow-host");
    if (flowHost) flow = renderFlow(flowHost, p.flow, (id) => {
      if (proto && proto.flowMap[id]) {
        proto.go(proto.flowMap[id]);
        $("#cs-proto").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    });
    if (proto && flow) {
      const reverse = {}; Object.entries(proto.flowMap).forEach(([node, scr]) => { if (!reverse[scr]) reverse[scr] = node; });
      $("#cs-proto").addEventListener("proto:change", e => reverse[e.detail.screen] && flow.select(reverse[e.detail.screen]));
    }

    // Table of contents: highlight current section and show reading progress
    const links = [...document.querySelectorAll(".cs-toc a")];
    const bar = $(".cs-progress span");
    const sections = p.sections.map(s => document.getElementById(s.id));
    const onScroll = () => {
      const body = $(".cs-sections").getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.4 - body.top) / body.height));
      bar.style.transform = `scaleY(${k})`;
      let cur = sections[0];
      sections.forEach(sec => { if (sec.getBoundingClientRect().top < innerHeight * 0.4) cur = sec; });
      links.forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + cur.id));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    // Arriving on a link to one section: jump to it, and keep it lined up for a few seconds while
    // images load and push things down. Stops as soon as the visitor does anything.
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      const jump = () => target.scrollIntoView({ behavior: "instant" });
      const settle = new ResizeObserver(jump);
      const stop = () => settle.disconnect();
      setTimeout(() => { jump(); settle.observe(main); }, 50);
      ["wheel", "touchstart", "keydown", "pointerdown"].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
      setTimeout(stop, 5000);
    }
  }

  chrome();
  lightbox();
  const page = document.body.dataset.page;
  if (page === "home") home();
  if (page === "case") caseStudy();
})();
