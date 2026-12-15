/* =========================================================================
   Home page "Design Shop" interactions. All words and images come from js/data.js,
   so editing content there updates this page too.
   ========================================================================= */
(function () {
  const S = window.SITE;
  const P = window.PROJECTS.filter((p) => !p.hidden); // projects marked "hidden" in data.js stay off the home page
  const $ = (s, el = document) => el.querySelector(s);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  $("#hero-intro").innerHTML = S.heroIntro;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Top bar: underline the section you're in ---------- */
  const navLinks = [...document.querySelectorAll(".topbar ul a")], zones = [...document.querySelectorAll("main > section")];
  const markSection = () => {
    const here = zones.filter((z) => z.getBoundingClientRect().top < innerHeight * 0.4).pop();
    navLinks.forEach((a) => {
      if (here && here.id && Links.targetOf(a) === here) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", markSection, { passive: true });
  addEventListener("resize", markSection);
  markSection();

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
  // The closed shop is shorter on desktop, so grow it to full height as the gate rises.
  const growShop = (instant) => {
    if (!win.classList.contains("closed")) return;
    const from = win.offsetHeight;
    win.classList.remove("closed");
    const to = win.offsetHeight;
    if (instant || reduced || from === to) return;
    win.style.height = `${from}px`;
    win.offsetHeight; // apply the starting height before animating
    win.classList.add("growing");
    win.style.height = `${to}px`;
    setTimeout(() => { win.classList.remove("growing"); win.style.height = ""; }, 950);
  };
  const openShop = (instant = false) => { growShop(instant); [shutter, handle].forEach((el) => { el.classList.add("open"); el.style.transform = ""; }); shutter.setAttribute("aria-hidden", "true"); handle.tabIndex = -1; };
  if (reduced) openShop();
  // Drag the handle up, or just click it.
  let startY = null, lastDy = 0;
  handle.addEventListener("pointerdown", (e) => { startY = e.clientY; lastDy = 0; handle.setPointerCapture(e.pointerId); [shutter, handle].forEach((el) => el.classList.add("dragging")); });
  handle.addEventListener("pointermove", (e) => {
    if (startY === null) return;
    lastDy = Math.min(0, e.clientY - startY);
    shutter.style.transform = handle.style.transform = `translateY(${lastDy}px)`;
  });
  handle.addEventListener("pointerup", () => {
    [shutter, handle].forEach((el) => el.classList.remove("dragging"));
    startY = null;
    // A click (no real drag) or a pull past 15% opens it; otherwise it falls back down.
    if (lastDy > -8 || -lastDy > win.offsetHeight * 0.15) openShop();
    else shutter.style.transform = handle.style.transform = "";
  });
  // Clicks that don't come from a pointer (keyboard, assistive tech) still open it.
  handle.addEventListener("click", (e) => { if (e.detail === 0) openShop(); });
  handle.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openShop(); } });
  win.addEventListener("focusin", (e) => { if (e.target !== handle) openShop(); });
  // Jumping to a section: open at full height first, so the page doesn't shift and land in the wrong place.
  document.addEventListener("click", (e) => { const a = e.target.closest("a[href]"), to = a && Links.targetOf(a); if (to && to.id !== "top") openShop(true); }, true);
  if (Links.arriving()) openShop(true);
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
  // With two shelves, Clear fills the gap beside A and B so the keys stay in full rows.
  const clearFits = rows % 3 === 2;
  const clearKey = `<button data-k="clear" class="k-wide${clearFits ? " k-fit" : ""}">Clear</button>`;
  const keys = [...letters.slice(0, rows)].map((l) => `<button data-k="${l}">${l}</button>`).join("")
    + (clearFits ? clearKey : "")
    + ["1", "2", "3"].map((n) => `<button data-k="${n}">${n}</button>`).join("")
    + (clearFits ? "" : clearKey);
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
  const filters = ["All", "Research", "E-commerce", "Food & beverage", "Prototype", "A/B tested"]
    .filter((f) => f === "All" || P.some((p) => p.tags.includes(f))); // no empty filters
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

  /* ---------- House special: the menu board ---------- */
  const sp = S.special;
  if (sp) {
    $("#special-h").textContent = sp.title;
    $("#special-intro").textContent = sp.intro;
    const links = (slugs) => slugs.map((slug) => window.PROJECTS.find((p) => p.slug === slug)).filter(Boolean)
      .map((p) => `<a href="/work/${p.slug}/">${esc(p.title)}</a>`).join("");
    $("#special-rows").innerHTML = sp.rows.map((r) => `<li>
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
    // "Order this set": a stamp lands on the board, then you're taken to the counter to get in touch.
    const stamp = $("#stamp");
    $("#order-set").addEventListener("click", () => {
      stamp.classList.remove("down"); void stamp.offsetWidth; stamp.classList.add("down");
      setTimeout(() => document.getElementById("about").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }), reduced ? 0 : 900);
    });
  }

  /* ---------- 3. Queue tickets (process) ---------- */
  const steps = S.process, counters = $("#counters"), ticket = $("#ticket");
  const pad = (n) => String(n).padStart(2, "0");
  counters.innerHTML = steps.map((s, i) => `<li><button data-i="${i}"><span>${pad(i + 1)}</span>${esc(s.name)}</button></li>`).join("");
  const titleOf = (slug) => (window.PROJECTS.find((p) => p.slug === slug) || {}).title;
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
      <ul class="methods" aria-label="Methods I use">${s.methods.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
      <div class="cases">${s.cases.map((c) => `<section class="case">
        <h4><a href="/work/${c.slug}/#${c.section}">${esc(titleOf(c.slug))}</a></h4>
        <p>${esc(c.did)}</p>
        <p class="case-got"><strong>${esc(s.result)}</strong> ${esc(c.got)}</p>
      </section>`).join("")}</div>`;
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
  // Long lists start short, with a "View more" button. Change TOOLS_SHOWN to show more or fewer at first.
  const TOOLS_SHOWN = 5, toolsMore = $("#tools-more"), extraTools = [...$("#tools").children].slice(TOOLS_SHOWN);
  const showTools = (open) => {
    extraTools.forEach((li) => { li.hidden = !open; });
    toolsMore.setAttribute("aria-expanded", open);
    toolsMore.textContent = open ? "View less" : `View ${extraTools.length} more`;
  };
  if (extraTools.length > 1) { // not worth a button to hide a single tool
    toolsMore.hidden = false;
    showTools(false);
    toolsMore.addEventListener("click", () => showTools(toolsMore.getAttribute("aria-expanded") !== "true"));
  }
  $("#contact").innerHTML = `
    <li><a class="btn" href="mailto:${S.email}">Email ${esc(S.email)}</a></li>
    <li><a class="btn" href="${S.linkedin}">LinkedIn</a></li>
    <li><a class="btn" href="${S.resume}">View résumé</a></li>`;

  // On screens shorter than the contact column, let it scroll up until the bell shows, then hold it there.
  const contactBox = $(".contact");
  const setStick = () => contactBox.style.setProperty("--stick", Math.min(80, innerHeight - contactBox.offsetHeight - 24) + "px");
  setStick();
  new ResizeObserver(setStick).observe(contactBox);
  addEventListener("resize", setStick);

  // The bell's sounds, made in the browser with no sound files.
  // "ding" means the order is on its way; "tok" means something is still missing.
  let audio;
  function tone(freq, type, volume, delay, length) {
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + delay;
    o.frequency.value = freq; o.type = type;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(volume, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    o.connect(g).connect(audio.destination); o.start(at); o.stop(at + length + 0.05);
  }
  function bellSound(kind) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      if (kind === "ding") { tone(1318, "sine", 0.25, 0, 1.2); tone(1760, "sine", 0.25, 0.12, 1.2); }
      else tone(170, "triangle", 0.3, 0, 0.09);
    } catch (e) { /* no sound support: the movement and words say the same thing */ }
  }

  /* ---------- Order slip: sends straight to Jessica's inbox ----------
     With a Web3Forms key in js/data.js (formKey), the slip is delivered by email.
     Without one, it falls back to opening the visitor's own email app.
     The send button is the bell: ring it and the order goes through. */
  const slip = $("#slip");
  if (slip) {
    $("#slip-no").textContent = "No. " + String(Math.floor(Math.random() * 9000) + 1000);
    const hint = $("#slip-hint"), bell = $("#ring-to-send"), label = $("#bell-label"), stamp = $("#slip-stamp");
    const emailBox = slip.elements.email;
    const STAMP_STAYS = 2500; // how long "Order up!" stays on the slip, in milliseconds
    let sending = false, stampTimer;
    const say = (text, kind) => { hint.textContent = text; hint.classList.toggle("warn", kind === "warn"); hint.classList.toggle("ok", kind === "ok"); };
    if (!S.formKey) say("Opens your email app with this filled in. Press send there.");

    const play = (move) => { bell.classList.remove("perk", "ring"); void bell.offsetWidth; bell.classList.add(move); };
    bell.addEventListener("animationend", () => bell.classList.remove("perk", "ring"));

    // What still needs filling in: "order", "email", or "" when the slip is ready
    const missing = () => {
      if (!slip.querySelector('input[name="item"]:checked') && !slip.elements.note.value.trim()) return "order";
      if (S.formKey && !emailBox.checkValidity()) return "email";
      return "";
    };
    const checkReady = () => {
      const ready = !missing();
      if (ready && !bell.classList.contains("ready")) play("perk"); // one small wiggle: "you can ring me now"
      bell.classList.toggle("ready", ready);
    };
    slip.addEventListener("input", () => {
      if (emailBox.checkValidity()) emailBox.removeAttribute("aria-invalid");
      stamp.classList.remove("down"); slip.classList.remove("sent"); // starting another order
      checkReady();
      const tip = bell.classList.contains("ready") ? "Ready when you are." : hint.classList.contains("warn") ? hint.textContent : "Goes straight to my inbox.";
      if (S.formKey && hint.textContent !== tip) say(tip);
    });
    checkReady(); // the browser may have kept what was typed before a refresh

    slip.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (sending) return;
      const gap = missing();
      if (gap) {
        bellSound("tok");
        if (gap === "email") emailBox.setAttribute("aria-invalid", "true");
        say(gap === "order" ? "Tick at least one item, or write a note." : emailBox.value.trim() ? "That email doesn't look right. Please check it." : "Add your email so I can reply.", "warn");
        (gap === "order" ? slip.querySelector('input[name="item"]') : emailBox).focus();
        return;
      }
      play("ring"); bellSound("ding");
      const items = [...slip.querySelectorAll('input[name="item"]:checked')].map((x) => x.value);
      const name = slip.elements.name.value.trim(), email = slip.elements.email.value.trim(), note = slip.elements.note.value.trim();

      const message = [
        items.length ? "Order:\n" + items.map((i) => "- " + i).join("\n") : "",
        note ? "Note:\n" + note : ""
      ].filter(Boolean).join("\n\n");
      const subject = "Order slip " + $("#slip-no").textContent + " from " + (name || "your website");

      if (!S.formKey) { // fallback: the visitor's email app
        const body = "Hi Jessica,\n\n" + message + "\n\n" + (name ? "Thanks,\n" + name : "Thanks!");
        location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return say(`Your email app should open now. Press send there, or write to ${S.email}.`);
      }

      sending = true; bell.setAttribute("aria-disabled", "true");
      label.textContent = "Sending your order…"; say("One moment.");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: S.formKey, subject, from_name: "Jess's Design Shop",
            name: name || "(no name given)", email, replyto: email, message,
            botcheck: slip.elements.botcheck.checked
          })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.success) throw new Error(out.message || res.status);
        slip.reset();
        slip.classList.remove("sent"); void slip.offsetWidth; slip.classList.add("sent");
        stamp.classList.add("down");
        clearTimeout(stampTimer);
        stampTimer = setTimeout(() => stamp.classList.remove("down"), STAMP_STAYS); // then it fades, so the slip is clear again
        say(`Ding! Got it. I'll reply to ${email}.`, "ok");
        $("#slip-no").textContent = "No. " + String(Math.floor(Math.random() * 9000) + 1000);
      } catch (err) {
        say("That didn't go through. Ring again, or email me at ", "warn");
        const link = document.createElement("a");
        link.href = `mailto:${S.email}`; link.textContent = S.email;
        hint.append(link, ".");
      } finally {
        sending = false; bell.removeAttribute("aria-disabled");
        label.textContent = "Ring to send"; checkReady();
      }
    });
  }

  /* ---------- Staff ID card sway ----------
     A small sway on hover or keyboard focus. Pinching the face holds the card
     exactly where it is; letting go eases it back to rest. */
  const card = (() => {
    const el = $("#lanyard");
    if (!el) return { hold() {}, letGo() {} };
    let held = false;
    const sway = () => {
      if (reduced || held || !el.classList.contains("still")) return; // still dropping in or already swaying
      el.style.transition = el.style.transform = "";
      el.classList.replace("still", "swinging");
    };
    el.addEventListener("animationend", (e) => {
      if (e.target === el) { el.classList.remove("swinging"); el.classList.add("still"); }
    });
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") sway(); });
    el.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) sway(); });
    return {
      hold() {
        held = true;
        const now = getComputedStyle(el).transform;
        el.style.transition = "none"; el.style.transform = now;
        el.classList.remove("swinging"); el.classList.add("still");
      },
      letGo() {
        held = false;
        el.style.transition = reduced ? "none" : "transform .6s ease-out"; el.style.transform = "";
      },
    };
  })();

  /* ---------- Pinchable face on the staff ID card ----------
     Grab any spot on the photo and drag: that spot stretches toward the cursor
     like jelly, then wobbles back when you let go. While it's pulled, the face
     winks on that side (the two jessica-pinch-*.svg drawings). Drawn with WebGL;
     if the browser can't, the plain <img> simply stays. */
  (function pinchableFace() {
    const box = $("#face"), img = box && box.querySelector("img");
    if (!img) return;
    const cv = document.createElement("canvas");
    const gl = cv.getContext("webgl", { premultipliedAlpha: false });
    if (!gl) return;

    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, `
      attribute vec2 a; varying vec2 v;
      void main() { v = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`));
    // Each pixel looks back along the pull: pixels near the grabbed spot move the most.
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `
      precision mediump float; varying vec2 v;
      uniform sampler2D t; uniform vec2 grab; uniform vec2 pull; uniform vec3 reach;
      void main() {
        vec2 d = v - (grab + pull);
        d /= vec2(reach.x, d.y < 0. ? reach.y : reach.z); // reach: sideways, above, below
        float w = exp(-dot(d, d));
        gl_FragColor = texture2D(t, clamp(v - pull * w, 0., 1.));
      }`));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
    const uGrab = gl.getUniformLocation(prog, "grab"), uPull = gl.getUniformLocation(prog, "pull"), uReach = gl.getUniformLocation(prog, "reach");

    const REACH = 0.22, EYES = 0.43; // how much of the face comes along, and where the eyes sit
    const draw = (g, p) => {
      // A cheek pulled sideways stretches below the eye, so the wink isn't smeared.
      const upDown = Math.abs(p[1]) / (Math.hypot(...p) || 1);
      const below = g[1] > EYES + 0.02 ? Math.min(REACH, Math.max(0.045, (g[1] - EYES) / 1.6)) : REACH;
      gl.uniform2f(uGrab, g[0], g[1]); gl.uniform2f(uPull, p[0], p[1]);
      gl.uniform3f(uReach, REACH, below + (REACH - below) * upDown, REACH * 0.75 + REACH * 0.25 * upDown);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // One texture per face: the normal one, plus a wink for each side once loaded.
    const faces = {};
    const addFace = (name, image) => {
      gl.bindTexture(gl.TEXTURE_2D, faces[name] = gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      show(face);
    };
    let face = "normal";
    const show = (name) => { face = name; gl.bindTexture(gl.TEXTURE_2D, faces[name] || faces.normal); };

    function start() {
      const size = Math.round(box.clientWidth * Math.min(devicePixelRatio || 1, 2));
      cv.width = cv.height = size; gl.viewport(0, 0, size, size);
      addFace("normal", img);
      for (const side of ["left", "right"]) {
        const wink = new Image();
        wink.onload = () => addFace(side, wink);
        wink.src = `/images/profile/jessica-pinch-${side}.svg`;
      }
      cv.setAttribute("role", "img");
      cv.setAttribute("aria-label", img.alt + ". Drag to stretch it.");
      img.replaceWith(cv);
      draw([0.5, 0.5], [0, 0]);
    }
    if (img.complete && img.naturalWidth) start(); else img.addEventListener("load", start, { once: true });

    // Where the pointer is, from 0 to 1 across the photo.
    const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    let grab = [0.5, 0.5], pull = [0, 0], vel = [0, 0], from = null, raf = 0;
    const MAX = 0.35; // how far a spot can be pulled, as a share of the photo

    cv.addEventListener("pointerdown", (e) => {
      e.preventDefault(); cancelAnimationFrame(raf); card.hold();
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* keep going without capture */ }
      from = at(e); grab = [from[0] - pull[0], from[1] - pull[1]]; // keep hold of a spot that's still wobbling
      box.classList.add("pinching", "pinched");
      show(grab[0] < 0.5 ? "left" : "right"); draw(grab, pull);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!from) return;
      const p = at(e);
      let dx = p[0] - grab[0], dy = p[1] - grab[1];
      const len = Math.hypot(dx, dy);
      if (len > MAX) { dx = dx / len * MAX; dy = dy / len * MAX; } // stretches only so far
      pull = [dx, dy]; draw(grab, pull);
    });
    const release = () => {
      if (!from) return;
      from = null; box.classList.remove("pinching"); card.letGo();
      if (reduced) { pull = [0, 0]; show("normal"); return draw(grab, pull); }
      // Spring back with a jelly wobble.
      vel = [0, 0];
      const step = () => {
        vel = [vel[0] * 0.8 - pull[0] * 0.18, vel[1] * 0.8 - pull[1] * 0.18];
        pull = [pull[0] + vel[0], pull[1] + vel[1]];
        draw(grab, pull);
        if (Math.hypot(...pull) + Math.hypot(...vel) > 0.0008) raf = requestAnimationFrame(step);
        else { pull = [0, 0]; show("normal"); draw(grab, pull); }
      };
      raf = requestAnimationFrame(step);
    };
    cv.addEventListener("pointerup", release);
    cv.addEventListener("pointercancel", release);
  })();

  Links.arrive(); // opened on a section, like /process/: go there
})();
