/* =========================================================================
   PAGE TEMPLATES. Turns the words in js/data.js into each page's HTML.
   Used twice: by build.js, which saves the finished text into the pages so search
   engines can read it, and by the browser, so a page is always up to date.
   ========================================================================= */
window.Pages = (function () {
  const S = window.SITE, P = window.PROJECTS;
  const esc = (t) => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // The title in the browser tab and in Google. "seoTitle" in data.js adds search words to a project's name.
  const title = (p) => `${p.seoTitle || p.title} · ${S.name}`;

  // Puts HTML into an element, unless build.js already saved exactly the same there
  function fill(el, html) {
    if (!el) return;
    const t = document.createElement("template");
    t.innerHTML = html;
    if (el.innerHTML !== t.innerHTML) el.innerHTML = html;
  }

  /* ---------- Header and footer ---------- */
  const header = (page, missing) => `
      <a class="skip" href="#main">Skip to content</a>
      <a class="brand logo" href="/" aria-label="${esc(S.name)}, home"><span class="logo-first" aria-hidden="true"><span>J</span><span>e</span><span>s</span><span>s</span><span>i</span><span>c</span><span>a</span></span><span class="logo-last" aria-hidden="true"><span class="logo-en">Lam</span><span class="logo-zh">林</span></span></a>
      <nav aria-label="Main">
        <a href="/work/"${page === "case" && !missing ? ' aria-current="true"' : ""}>Case studies</a>
        <a href="/process/">How I work</a>
        <a href="/contact/">Contact</a>
        <a href="${S.resume}"${page === "resume" ? ' aria-current="page"' : ""}>Résumé</a>
      </nav>`;
  const footer = () => `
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

  /* ---------- Home page ---------- */
  const tools = () => S.tools.map((t) => `<li>${esc(t)}</li>`).join("");
  function specialRows() {
    const sp = S.special;
    const links = (slugs) => slugs.map((slug) => P.find((p) => p.slug === slug)).filter(Boolean)
      .map((p) => `<a href="/work/${p.slug}/">${esc(p.title)}</a>`).join("");
    return sp.rows.map((r) => `<li>
      <div class="menu-item">
        <h3>${esc(r.item)}</h3>
        <p><strong>${esc(sp.usualLabel)}</strong> ${esc(r.usual)}</p>
        <p class="menu-skills">${esc(r.skills)}</p>
      </div>
      <div class="menu-proof">
        <p class="menu-figure">${esc(r.figure).replace("→", '<span aria-hidden="true">→</span><span class="sr-only">to</span>')}</p>
        <p>${esc(r.label)}</p>
        <p class="menu-links">${links(r.links)}</p>
      </div></li>`).join("");
  }

  /* ---------- Case study ---------- */
  function fmt(n, m) {
    const d = m.decimals || 0;
    const s = Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (m.prefix || "") + s + (m.suffix || "");
  }
  function metricsHTML(metrics) {
    return metrics.map((m, i) => `<div class="metric"><span class="metric-value" data-i="${i}">${fmt(m.value, m)}</span><span class="metric-label">${esc(m.label)}</span></div>`).join("");
  }

  function figure(im, eager) {
    return `<button type="button" class="shot" data-zoom data-caption="${esc(im.caption || im.alt)}" aria-label="Enlarge: ${esc(im.alt)}">
      <img src="${im.src}" alt="${esc(im.alt)}" loading="${eager ? "eager" : "lazy"}" decoding="async"></button>`;
  }

  function caseStudy(p) {
    const shown = P.filter(x => !x.hidden); // "Next project" skips hidden ones
    const next = shown[(shown.indexOf(p) + 1) % shown.length];

    return `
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
        <h2>More UX case studies</h2>
        <ul>${shown.filter(x => x !== p && x !== next).map(x => `<li><a href="/work/${x.slug}/">${esc(x.title)}</a></li>`).join("")}</ul>
      </nav>`;
  }

  return { title, fill, header, footer, tools, specialRows, fmt, caseStudy };
})();
