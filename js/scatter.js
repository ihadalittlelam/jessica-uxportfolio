/* =========================================================================
   Little things scattered on the wall tiles between the home page sections:
   coins by the vending machine, snacks by the menu, and so on.
   They sit still until someone hovers over one (or taps it on a phone).

   To move, add or remove one, edit the lists in SCATTER. Each line is:
     [item, x, y, tilt, size, phone x, phone y]
     x     across the section: 0 is its left edge, 100 its right edge
     y     down the section: 0 is its top, 100 is where the machine, ticket or pinboard starts
     tilt  in degrees
     size  in pixels
     phone x, phone y   where it goes on a phone; leave them out to hide it there
   An x below 0 or above 100 sits in the side margin, so it only shows on wide windows.
   So does anything with "wide" at the end of the line.
   ========================================================================= */
(function () {
  const SCATTER = {
    work: [
      ["coin2", 22, 14, -14, 46], ["coin5", 42.5, 66, -12, 62, 82, 60], ["coin1", 47.5, 22, 15, 48],
      ["coin10", 54, 80, 8, 68], ["coin2", 61, 34, -8, 56, 93, 26], ["coin5", 68, 92, 18, 60, 92, 92],
      ["coin1", 74.5, 48, -16, 50], ["coin10", 82, 24, 12, 66, 66, 4], ["coin5", 88, 78, -10, 58],
      ["coin2", 96, 46, 14, 60], ["coin5", -5, 150, -18, 56], ["coin1", 105, 230, 12, 50], ["coin10", -5, 420, 10, 62]
    ],
    special: [
      ["tart", 10, 2, -8, 72, 12, 2], ["chopsticks", 31, -8, 8, 104, 50, -2], ["milktea", 53, 0, 6, 80],
      ["fish", 72, -14, -10, 78, 86, 0], ["tart", 91, 6, 12, 64],
      ["milktea", 3.5, 190, -10, 84, "wide"], ["fish", 96, 290, 12, 80, "wide"], ["chopsticks", 4, 520, -14, 110, "wide"], ["tart", 96, 640, 8, 72, "wide"]
    ],
    process: [
      ["ticketA", 40, 60, -10, 78, 90, 60], ["pencil", 52, 26, 10, 92], ["ticketB", 63, 74, 8, 78, 72, 14],
      ["magnifier", 76, 34, -8, 76], ["ticketC", 88, 70, -14, 78], ["ticketB", -5, 240, 10, 70], ["pencil", 105, 330, -12, 80]
    ],
    branding: [
      ["pin", 20, 12, -14, 48], ["swatches", 59, 58, -8, 84], ["clip", 69, 22, 18, 58, 30, 12],
      ["tape", 78, 74, 0, 72, 90, 8], ["pinBlue", 87, 28, 14, 50, 62, 14], ["clip", 95, 70, -20, 58], ["pin", 105, 260, 12, 48], ["tape", -5, 380, 0, 64]
    ],
    about: [
      ["candy", 8, -6, -12, 70, 14, 0], ["stamp", 27, -14, 8, 66], ["envelope", 49, 0, -8, 82, 50, -2],
      ["bubble", 70, -12, 6, 74, 86, 2], ["candy", 90, 4, 16, 66],
      ["envelope", 92, 260, 10, 88, "wide"], ["stamp", 90, 375, -10, 72, "wide"], ["bubble", 93, 490, 8, 80, "wide"]
    ]
  };

  /* ---------- The drawings ---------- */
  const INK = "var(--ink)", RED = "var(--red)", YELLOW = "var(--yellow)", BLUE = "var(--blue)", GREEN = "var(--green)", PAPER = "var(--paper)", SILVER = "#D9E2E8";
  const svg = (inner, box = "0 0 64 64") => `<svg viewBox="${box}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
  const words = (t, x, y, size, fill = INK) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" stroke="none"${t === "林" ? ' class="bit-zh"' : ""}>${t}</text>`;

  // Hong Kong's $2 coin has a wavy edge
  const wavy = (() => {
    let d = "";
    for (let a = 0; a <= 360; a += 3) {
      const r = 28 + 2.2 * Math.cos(a * 12 * Math.PI / 180), t = a * Math.PI / 180;
      d += `${a ? "L" : "M"}${(32 + r * Math.cos(t)).toFixed(1)} ${(32 + r * Math.sin(t)).toFixed(1)}`;
    }
    return d + "Z";
  })();
  // Two faces: the value on the front, 林 on the back
  const coin = (value, metal, middle = metal, edge = `<circle cx="32" cy="32" r="29" fill="${metal}"/>`) => {
    const face = (t, size) => svg(`${edge}<circle cx="32" cy="32" r="20.5" fill="${middle}" stroke-width="2"/>${words(t, 32, 32 + size * 0.37, size)}`);
    return `<span class="bit-flip">${face(value, value.length > 1 ? 19 : 25)}${face("林", 24)}</span>`;
  };
  const ticket = (n, fill) => svg(`<path fill="${fill}" d="M4 14h64v9a6 6 0 0 0 0 12v9H4v-9a6 6 0 0 0 0-12z"/><path d="M18 19v20" stroke-width="2" stroke-dasharray="1 5"/>${words(n, 40, 35.5, 18)}`, "0 4 72 50");
  const pin = (fill) => svg(`<path d="M32 40v20"/><path fill="${fill}" d="M22 5h20v7l-4 3v11c6 2 9 7 9 14H17c0-7 3-12 9-14V15l-4-3z"/>`);

  // name: [drawing, how it moves]
  const ITEMS = {
    coin1: [coin("1", SILVER), "toss"],
    coin2: [coin("2", SILVER, SILVER, `<path d="${wavy}" fill="${SILVER}"/>`), "toss"],
    coin5: [coin("5", YELLOW), "toss"],
    coin10: [coin("10", SILVER, YELLOW), "toss"],
    tart: [svg(`<path fill="#E9A94B" d="M5 27l5 22c1 5 7 8 22 8s21-3 22-8l5-22z"/><path d="M16 38l3 15M27 40l1 16M37 40l-1 16M48 38l-3 15" stroke-width="2"/><ellipse cx="32" cy="26" rx="28" ry="13" fill="#E9A94B"/><ellipse cx="32" cy="26" rx="21" ry="8.5" fill="${YELLOW}" stroke-width="2"/><path d="M21 25c3-2.500 6-3.500 10-3.500" stroke="${PAPER}"/>`), "hop"],
    milktea: [svg(`<path d="M37 18l5-15 9 2" stroke="${INK}" stroke-width="8"/><path d="M37 18l5-15 9 2" stroke="${RED}" stroke-width="3"/><path fill="${PAPER}" d="M12 17h40l-5 43H17z"/><path fill="#D9A273" stroke-width="2" d="M15.500 27h33L45 57H19z"/><rect x="21" y="31" width="10" height="10" rx="2" fill="#F3D9D2" stroke-width="2" transform="rotate(-12 26 36)"/><rect x="33" y="34" width="10" height="10" rx="2" fill="#F3D9D2" stroke-width="2" transform="rotate(14 38 39)"/>`), "wiggle"],
    chopsticks: [svg(`<path d="M6 12L94 22" stroke-width="10"/><path d="M6 12L94 22" stroke="${RED}" stroke-width="4.500"/><path d="M6 12l24 2.700" stroke="${YELLOW}" stroke-width="4.500"/><path d="M6 32L94 26" stroke-width="10"/><path d="M6 32L94 26" stroke="${RED}" stroke-width="4.500"/><path d="M6 32l24-1.600" stroke="${YELLOW}" stroke-width="4.500"/>`, "0 2 100 38"), "snap"],
    fish: [svg(`<path fill="${PAPER}" d="M16 22C24 8 46 8 56 22l12-10c3 8 3 20 0 28L56 30C46 44 24 44 16 30z"/><path fill="#6B2F1A" stroke-width="2" d="M20 27c9 3 27 3 35-1-9 13-27 14-35 1z"/><rect x="4" y="19" width="12" height="14" rx="2" fill="${RED}"/><circle cx="27" cy="20" r="2" fill="${INK}" stroke="none"/>`, "0 4 74 44"), "wiggle"],
    ticketA: [ticket("01", YELLOW), "flutter"],
    ticketB: [ticket("02", PAPER), "flutter"],
    ticketC: [ticket("03", "#FFB8B0"), "flutter"],
    pencil: [svg(`<path fill="${YELLOW}" d="M20 8h56v18H20z"/><path d="M20 17h56" stroke-width="2"/><path fill="#F3D9D2" d="M20 8L4 17l16 9z"/><path fill="${INK}" d="M9.500 14L4 17l5.500 3z"/><path fill="${SILVER}" d="M76 8h7v18h-7z"/><path fill="${RED}" d="M83 8h5a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-5z"/>`, "0 2 96 30"), "wiggle"],
    magnifier: [svg(`<path d="M40 40l17 17" stroke-width="12"/><path d="M42 42l15 15" stroke="${RED}" stroke-width="6"/><circle cx="26" cy="26" r="20" fill="#DFF3FF"/><path d="M15 25a11 11 0 0 1 10-10" stroke="${PAPER}" stroke-width="4"/>`), "wiggle"],
    pin: [pin(RED), "hop"],
    pinBlue: [pin(BLUE), "hop"],
    clip: [svg(`<path d="M42 20v26a11 11 0 0 1-22 0V16a8 8 0 0 1 16 0v27a4 4 0 0 1-8 0V22" stroke-width="8"/><path d="M42 20v26a11 11 0 0 1-22 0V16a8 8 0 0 1 16 0v27a4 4 0 0 1-8 0V22" stroke="${SILVER}" stroke-width="3"/>`), "wiggle"],
    tape: [svg(`<circle cx="32" cy="32" r="28" fill="${YELLOW}"/><circle cx="32" cy="32" r="21" stroke-width="2"/><circle cx="32" cy="32" r="13" fill="${PAPER}"/><circle cx="32" cy="32" r="7" fill="var(--tile)"/><path d="M32 4v7M8 46l6-3.500" stroke-width="2"/>`), "spin"],
    swatches: [svg([[-26, BLUE], [0, YELLOW], [26, RED]].map(([a, c]) => `<g transform="rotate(${a} 36 62)"><rect x="25" y="8" width="22" height="56" rx="3" fill="${PAPER}"/><path d="M25 11a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v29H25z" fill="${c}"/></g>`).join("") + `<circle cx="36" cy="57" r="3" fill="${INK}" stroke="none"/>`, "0 4 72 64"), "wiggle"],
    candy: [svg(`<path fill="${RED}" d="M23 22L4 10l3 14-4 10 18 4zM57 38l19 12-3-14 4-10-18-4z"/><circle cx="40" cy="30" r="19" fill="${PAPER}"/><path fill="${RED}" stroke-width="2" d="M40 30c-2-8 2-15 8-17 6 2 9 7 10 11-6 5-12 7-18 6zM40 30c8 2 13 7 13 13-5 5-11 6-15 5-1-7-1-13 2-18zM40 30c-6 5-13 6-18 4-2-7 1-13 4-16 7 2 12 6 14 12z"/>`, "0 6 80 48"), "spin"],
    stamp: [svg(`<rect x="8" y="5" width="48" height="54" fill="${PAPER}" stroke-width="6" stroke-dasharray="0 7.800"/><rect x="8" y="5" width="48" height="54" fill="${PAPER}" stroke-width="2"/><rect x="14" y="11" width="36" height="42" fill="${GREEN}" stroke-width="2"/>${words("林", 32, 43, 30, PAPER)}`), "hop"],
    envelope: [svg(`<rect x="4" y="6" width="72" height="46" rx="4" fill="${PAPER}"/><path d="M5 50l26-22M75 50L49 28" stroke-width="2"/><path fill="${YELLOW}" d="M5 8l31 25c2.500 2 5.500 2 8 0L75 8c-1-1.300-2-2-4-2H9C7 6 6 6.700 5 8z"/><circle cx="40" cy="33" r="7" fill="${RED}"/>`, "0 3 80 52"), "flutter"],
    bubble: [svg(`<path fill="${BLUE}" d="M12 6h48a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H34L20 56V44h-8a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z"/>${[22, 36, 50].map((x) => `<circle cx="${x}" cy="25" r="4" fill="${PAPER}" stroke="none"/>`).join("")}`, "0 3 72 56"), "hop"]
  };

  /* ---------- Put them on the page ---------- */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  for (const [id, list] of Object.entries(SCATTER)) {
    const section = document.getElementById(id);
    if (!section) continue;
    // A span, not a div: the visits dashboard finds things by counting divs.
    const layer = document.createElement("span");
    layer.className = "scatter";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = list.map(([name, x, y, tilt, size, px, py]) => {
      const wide = px === "wide" || x < 0 || x > 100, phone = typeof px === "number";
      return `<span class="bit${wide ? " bit-wide" : ""}${phone ? " bit-phone" : ""}" data-move="${ITEMS[name][1]}" style="--x:${x}%;--y:${y}%;--r:${tilt}deg;--s:${size}px${phone ? `;--px:${px}%;--py:${py}%` : ""}"><span class="bit-move">${ITEMS[name][0]}</span></span>`;
    }).join("");
    section.append(layer);

    layer.querySelectorAll(".bit").forEach((bit) => {
      const flip = bit.querySelector(".bit-flip");
      let turns = 0;
      // Each move plays to the end, even if the pointer has already left.
      bit.addEventListener("pointerenter", () => {
        if (reduced.matches || bit.classList.contains("go")) return;
        bit.classList.add("go");
        if (flip) flip.style.transform = `rotateY(${turns += 540}deg)`; // lands on its other side
      });
      bit.addEventListener("animationend", () => bit.classList.remove("go"));
    });
  }
})();
