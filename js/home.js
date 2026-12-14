/* =========================================================================
   Home page "Design Shop" interactions. All words and images come from js/data.js,
   so editing content there updates this page too.
   ========================================================================= */
(function () {
  const S = window.SITE, P = window.PROJECTS;
  const $ = (s, el = document) => el.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  $("#hero-intro").innerHTML = S.heroIntro;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Drag helper: stickers and prints ---------- */
  // Moves an element with the pointer. Calls onTap if it barely moved (a click).
  function makeDraggable(el, onTap) {
    let sx, sy, ox = 0, oy = 0, moved = false, id = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      id = e.pointerId; el.setPointerCapture(id); moved = false;
      sx = e.clientX - ox; sy = e.clientY - oy;
      el.classList.add("dragging");
    });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const nx = e.clientX - sx, ny = e.clientY - sy;
      if (Math.abs(nx - ox) + Math.abs(ny - oy) > 4) moved = true;
      ox = nx; oy = ny; el.style.translate = `${ox}px ${oy}px`;
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null; el.classList.remove("dragging");
      if (!moved && onTap) onTap();
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  document.querySelectorAll("[data-drag]").forEach((el) => makeDraggable(el));

  /* ---------- 1. Roller shutter ---------- */
  const shutter = $("#shutter"), handle = $("#shutter-btn"), win = $("#shop-window");
  shutter.removeAttribute("aria-hidden"); handle.tabIndex = 0;
  const openShop = () => { shutter.classList.add("open"); shutter.style.transform = ""; shutter.setAttribute("aria-hidden", "true"); handle.tabIndex = -1; };
  if (reduced) openShop();
  // Drag the handle up, or just click it.
  let startY = null, lastDy = 0;
  handle.addEventListener("pointerdown", (e) => { startY = e.clientY; lastDy = 0; handle.setPointerCapture(e.pointerId); shutter.classList.add("dragging"); });
  handle.addEventListener("pointermove", (e) => {
    if (startY === null) return;
    lastDy = Math.min(0, e.clientY - startY);
    shutter.style.transform = `translateY(${lastDy}px)`;
  });
  handle.addEventListener("pointerup", () => {
    shutter.classList.remove("dragging");
    startY = null;
    // A click (no real drag) or a pull past 15% opens it; otherwise it falls back down.
    if (lastDy > -8 || -lastDy > win.offsetHeight * 0.15) openShop();
    else shutter.style.transform = "";
  });
  // Clicks that don't come from a pointer (keyboard, assistive tech) still open it.
  handle.addEventListener("click", (e) => { if (e.detail === 0) openShop(); });
  handle.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openShop(); } });
  win.addEventListener("focusin", (e) => { if (e.target !== handle) openShop(); });
  // Don't make people scroll past a closed shutter.
  addEventListener("scroll", function once() { if (scrollY > 200) { openShop(); removeEventListener("scroll", once); } }, { passive: true });

  /* ---------- 2. Vending machine ---------- */
  const letters = "ABCDEFG";
  const codeOf = (i) => letters[Math.floor(i / 3)] + ((i % 3) + 1);
  const slots = $("#slots");
  slots.innerHTML = P.map((p, i) => `
    <li class="slot" data-i="${i}">
      <span class="slot-code" aria-hidden="true">${codeOf(i)}</span>
      <button aria-label="${esc(codeOf(i))}: ${esc(p.title)}">
        <img src="${p.cover.src}" alt="" loading="lazy">
        <span class="slot-title">${esc(p.title)}</span>
        <span class="slot-meta">${esc(p.client)}, ${esc(p.year)}</span>
      </button>
    </li>`).join("");

  // Keypad: one letter per shelf, numbers 1–3.
  const rows = Math.ceil(P.length / 3);
  const keys = [...letters.slice(0, rows)].map((l) => `<button data-k="${l}">${l}</button>`).join("")
    + ["1", "2", "3"].map((n) => `<button data-k="${n}">${n}</button>`).join("")
    + `<button data-k="clear" class="k-wide">Clear</button>`;
  $("#keypad").innerHTML = keys;

  const dCode = $("#display-code"), dMsg = $("#display-msg"), tray = $("#tray");
  let typed = "";
  function setDisplay(code, msg) { dCode.textContent = code || "--"; dMsg.textContent = msg; }

  function fmt(m) {
    const n = m.decimals ? m.value.toFixed(m.decimals) : Number(m.value).toLocaleString("en");
    return (m.prefix || "") + n + (m.suffix || "");
  }

  function vend(i) {
    const p = P[i], slot = slots.children[i];
    setDisplay(codeOf(i), `Vending: ${p.title}`);
    const show = () => {
      slot.classList.remove("vending");
      const stats = (p.metrics || []).slice(0, 2).map((m) => `<li><b>${fmt(m)}</b>${esc(m.label)}</li>`).join("");
      tray.innerHTML = `
        <article class="pick">
          <img src="${p.cover.src}" alt="${esc(p.cover.alt)}">
          <div>
            <h3>${esc(p.title)}</h3>
            <p class="pick-client">${esc(p.client)}, ${esc(p.year)}</p>
            <p>${esc(p.summary)}</p>
            ${stats ? `<ul class="pick-stats">${stats}</ul>` : ""}
            <a class="btn btn-red" href="/work/${p.slug}/">Read the case study</a>
          </div>
        </article>`;
      setDisplay(codeOf(i), "Enjoy! Pick another any time.");
    };
    if (reduced) return show();
    slot.classList.add("vending");
    setTimeout(show, 650);
  }

  slots.addEventListener("click", (e) => {
    const li = e.target.closest(".slot");
    if (li) vend(+li.dataset.i);
  });

  function press(k) {
    const btn = $(`#keypad [data-k="${k}"]`);
    if (btn) { btn.classList.add("pressed"); setTimeout(() => btn.classList.remove("pressed"), 120); }
    if (k === "clear") { typed = ""; return setDisplay("", "Make a selection"); }
    if (/[A-G]/.test(k)) typed = k;
    else if (typed.length === 1) typed += k;
    else return setDisplay("", "Start with a letter");
    if (typed.length === 2) {
      const i = letters.indexOf(typed[0]) * 3 + (+typed[1] - 1);
      if (P[i]) vend(i); else setDisplay(typed, "Sold out. Try another code.");
      typed = "";
    } else setDisplay(typed + "_", "Now a number");
  }
  $("#keypad").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) press(b.dataset.k); });

  // Filters dim the slots that don't match.
  const filters = ["All", "Research", "E-commerce", "Food & beverage", "Prototype", "A/B tested"];
  const fWrap = $("#filters");
  fWrap.innerHTML = filters.map((f, i) => `<button aria-pressed="${i === 0}">${esc(f)}</button>`).join("");
  fWrap.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    fWrap.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const f = b.textContent;
    let count = 0;
    P.forEach((p, i) => {
      const on = f === "All" || p.tags.includes(f);
      slots.children[i].classList.toggle("dim", !on);
      if (on) count++;
    });
    setDisplay("", f === "All" ? "Make a selection" : `${count} in stock: ${f}`);
  });

  /* ---------- 3. Queue tickets (process) ---------- */
  const steps = S.process, counters = $("#counters"), ticket = $("#ticket");
  const pad = (n) => String(n).padStart(2, "0");
  counters.innerHTML = steps.map((s, i) => `<li><button data-i="${i}"><span>${pad(i + 1)}</span>${esc(s.name)}</button></li>`).join("");
  const titleOf = (slug) => (P.find((p) => p.slug === slug) || {}).title;
  let current = 0;
  function serve(i, animate) {
    current = i;
    const s = steps[i];
    $("#ns-num").textContent = pad(i + 1);
    $("#ns-name").textContent = s.name;
    counters.querySelectorAll("button").forEach((b, j) => {
      if (j === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    ticket.innerHTML = `
      <p class="ticket-num">${pad(i + 1)}</p>
      <h3>${esc(s.name)}</h3>
      <p class="lede">${esc(s.text)}</p>
      <ul>${s.methods.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      <p class="seen">See it in: ${s.projects.map((slug) => `<a href="/work/${slug}/">${esc(titleOf(slug))}</a>`).join("")}</p>`;
    if (animate && !reduced) { ticket.classList.remove("printing"); void ticket.offsetWidth; ticket.classList.add("printing"); }
  }
  serve(0, false);
  $("#take-ticket").addEventListener("click", () => serve((current + 1) % steps.length, true));
  counters.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) serve(+b.dataset.i, true); });

  /* ---------- 4. Branding wall ---------- */
  const board = $("#wall-board"), lb = $("#lightbox");
  // Scatter the prints in a loose grid so they never fully cover each other.
  board.innerHTML = S.branding.map((b, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 3 + col * 19 + ((i * 37) % 5), y = 6 + row * 31 + ((i * 53) % 7), r = ((i * 47) % 15) - 7;
    return `<figure class="print" style="--x:${x}%; --y:${y}%; --r:${r}deg" tabindex="0" data-i="${i}">
      <img src="${b.src}" alt="${esc(b.alt)}" loading="lazy"><figcaption>${esc(b.caption)}</figcaption></figure>`;
  }).join("");
  function openPrint(i) {
    const b = S.branding[i];
    $("#lb-img").src = b.src; $("#lb-img").alt = b.alt; $("#lb-cap").textContent = b.caption;
    lb.showModal();
  }
  const wide = matchMedia("(min-width: 861px)");
  board.querySelectorAll(".print").forEach((el) => {
    const i = +el.dataset.i;
    if (wide.matches) makeDraggable(el, () => openPrint(i));
    else el.addEventListener("click", () => openPrint(i));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPrint(i); } });
  });
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  /* ---------- 5. Counter ---------- */
  $("#about-body").innerHTML = S.about;
  $("#tools").innerHTML = S.tools.map((t) => `<li>${esc(t)}</li>`).join("");
  $("#contact").innerHTML = `
    <li><a class="btn btn-red" href="mailto:${S.email}">Email ${esc(S.email)}</a></li>
    <li><a class="btn" href="${S.linkedin}">LinkedIn</a></li>
    <li><a class="btn" href="${S.resume}">Résumé</a></li>`;

  // The bell: a small "ding" made in the browser, no sound file needed.
  const bell = $("#bell");
  bell.addEventListener("click", () => {
    bell.classList.remove("ring"); void bell.offsetWidth; bell.classList.add("ring");
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [1318, 1760].forEach((f, k) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f; o.type = "sine";
        g.gain.setValueAtTime(0.0001, ctx.currentTime + k * 0.12);
        g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + k * 0.12 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + k * 0.12 + 1.2);
        o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + k * 0.12); o.stop(ctx.currentTime + 1.5);
      });
    } catch (e) { /* no sound support: the bell still wiggles */ }
    bell.querySelector("span").textContent = "Ding! I'll be right with you. Email is fastest.";
  });
})();
