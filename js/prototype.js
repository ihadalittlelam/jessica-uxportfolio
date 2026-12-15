/* =========================================================================
   CLICKABLE PROTOTYPES
   -------------------------------------------------------------------------
   A prototype is a set of SCREENS. Each screen is a rectangle ("crop") cut
   out of one exported image, plus HOTSPOTS: invisible buttons that jump to
   another screen.

   crop:    [x, y, width, height] in PIXELS of the source image
   rect:    [left, top, width, height] in PERCENT of the screen
   to:      the id of the screen to go to ("back" returns to the last one)
   scroll:  optional. "bottom" opens a long screen scrolled to the end
   image / imageSize: optional per screen, to use a different source image
   pair:    optional. Id of the same screen's other version (before/after);
            adds a toggle under the phone. Mark each with version: "before"/"after"
   wide:    optional, on the whole prototype. true shows a desktop browser instead of a phone

   To draw hotspots without guessing numbers, open any page with a
   prototype and add ?edit to the address, e.g. /work/gift-card-wallet/?edit
   Then drag on the screen: the code for that hotspot is copied for you.
   See CONTENT-GUIDE.md for the full walkthrough.
   ========================================================================= */

window.PROTOTYPES = {
  giftcard: {
    title: "Gift Card Wallet",
    image: "/images/projects/giftcard/06.png",
    imageSize: [1668, 888],
    start: "account",
    screens: {
      account: { name: "Account", crop: [31, 30, 196, 728], hotspots: [
        { rect: [4, 21, 91, 3.6], to: "wallet", label: "Open Gift Cards Wallet" }
      ]},
      wallet: { name: "Gift Cards Wallet", crop: [241, 28, 188, 422], hotspots: [
        { rect: [2, 5, 14, 7], to: "account", label: "Back to account" },
        { rect: [3, 18, 94, 10], to: "detail", label: "Open the $38 gift card" },
        { rect: [3, 28, 94, 10], to: "voucher", label: "Open the $50 membership voucher" },
        { rect: [3, 38, 94, 10], to: "error", label: "Open the $129 gift card" }
      ]},
      detail: { name: "Gift card detail", crop: [646, 28, 188, 597], hotspots: [
        { rect: [2, 4, 14, 5], to: "wallet", label: "Back to wallet" }
      ]},
      voucher: { name: "Membership voucher", crop: [848, 28, 188, 597], hotspots: [
        { rect: [2, 4, 14, 5], to: "wallet", label: "Back to wallet" }
      ]},
      error: { name: "Card can't load", crop: [1051, 28, 188, 422], scroll: "bottom", hotspots: [
        { rect: [2, 5, 14, 7], to: "account", label: "Back to account" },
        { rect: [3, 89, 94, 8], to: "wallet", label: "Dismiss the error" }
      ]},
      noActive: { name: "No active cards", crop: [1253, 28, 188, 318], hotspots: [
        { rect: [2, 6, 14, 9], to: "account", label: "Back to account" }
      ]},
      noHistory: { name: "No past cards", crop: [1455, 28, 188, 287], hotspots: [
        { rect: [2, 6, 14, 10], to: "account", label: "Back to account" }
      ]},
      empty: { name: "Empty wallet", crop: [241, 463, 188, 388], hotspots: [
        { rect: [2, 6, 14, 8], to: "account", label: "Back to account" }
      ]},
      outage: { name: "Service down", crop: [1051, 463, 188, 388], hotspots: [
        { rect: [2, 6, 14, 8], to: "account", label: "Close" }
      ]}
    },
    /* Buttons under the phone that jump straight to edge cases */
    states: [
      { to: "wallet", label: "Cards in wallet" },
      { to: "empty", label: "Empty wallet" },
      { to: "noActive", label: "No active cards" },
      { to: "noHistory", label: "No past cards" },
      { to: "error", label: "Card can't load" },
      { to: "outage", label: "Service down" }
    ],
    /* Links user-flow steps (from data.js) to screens here */
    flowMap: { account: "account", wallet: "wallet", detail: "detail", voucher: "voucher", error: "error", scan: "detail" }
  },

  /* Marketplace: A/B variation screens, each paired with its control ("before") */
  marketplace: {
    title: "Decathlon Marketplace",
    image: "/images/projects/marketplace/25.png",
    imageSize: [1492, 810],
    start: "home",
    screens: {
      home: { name: "Homepage", version: "after", pair: "homeBefore", crop: [410, 80, 281, 610], hotspots: [
        { rect: [73, 1, 9, 6], to: "search", label: "Search for home gym equipment" },
        { rect: [38, 72.5, 23, 5], to: "listing", label: "See more products" }
      ]},
      homeBefore: { name: "Homepage", version: "before", pair: "home", crop: [87, 80, 282, 610], hotspots: [
        { rect: [73, 1, 9, 6], to: "searchBefore", label: "Search for home gym equipment" },
        { rect: [38, 72, 23, 5], to: "listingBefore", label: "See more products" }
      ]},
      search: { name: "Search results", version: "after", pair: "searchBefore", crop: [1097, 78, 293, 634], hotspots: [
        { rect: [22, 1, 43, 6], to: "home", label: "Back to the homepage" },
        { rect: [1, 89.5, 48, 7], to: "store", label: "Open the FitBoxx seller storefront" }
      ]},
      searchBefore: { name: "Search results", version: "before", pair: "search", crop: [769, 78, 294, 634], hotspots: [
        { rect: [22, 1, 43, 6], to: "homeBefore", label: "Back to the homepage" }
      ]},
      listing: { name: "Product listing", version: "after", pair: "listingBefore",
        image: "/images/projects/marketplace/24.png", imageSize: [1208, 834], crop: [449, 72, 310, 671], hotspots: [
        { rect: [21, 1.5, 45, 5.5], to: "home", label: "Back to the homepage" },
        { rect: [13, 90.5, 24, 4.5], to: "store", label: "Open the FitBoxx seller storefront" },
        { rect: [63, 90.5, 24, 4.5], to: "store", label: "Open the FitBoxx seller storefront" }
      ]},
      listingBefore: { name: "Product listing", version: "before", pair: "listing",
        image: "/images/projects/marketplace/24.png", imageSize: [1208, 834], crop: [31, 64, 310, 671], hotspots: [
        { rect: [21, 1.5, 45, 6], to: "homeBefore", label: "Back to the homepage" }
      ]},
      store: { name: "Seller storefront (new)", version: "after",
        image: "/images/projects/marketplace/24.png", imageSize: [1208, 834], crop: [857, 64, 309, 671], hotspots: [
        { rect: [20, 1, 46, 6], to: "home", label: "Back to the homepage" },
        { rect: [1, 8, 47, 3.5], to: "listing", label: "Back to all partner products" }
      ]}
    },
    states: [
      { to: "home", label: "Homepage" },
      { to: "search", label: "Search results" },
      { to: "listing", label: "Product listing" },
      { to: "store", label: "Seller storefront" }
    ],
    flowMap: { search: "search", plp: "listing", store: "store" }
  },

  /* Shipping: the A/B test's mobile product page. The size menu steps through the delivery states */
  shipping: {
    title: "Decathlon delivery information",
    image: "/images/projects/shipping/proto/standard.png",
    imageSize: [458, 850],
    start: "standard",
    screens: {
      standard: { name: "In stock locally", version: "after", pair: "before", crop: [0, 0, 458, 850], hotspots: [
        { rect: [4, 46, 92, 5.5], to: "overseas", label: "Change size to UK 5, which ships from overseas" }
      ]},
      before: { name: "In stock locally", version: "before", pair: "standard",
        image: "/images/projects/shipping/proto/before.png", crop: [0, 0, 458, 850], hotspots: [] },
      overseas: { name: "Ships from overseas", image: "/images/projects/shipping/proto/overseas.png", crop: [0, 0, 458, 850], hotspots: [
        { rect: [4, 45, 92, 5.5], to: "unavailable", label: "Change size to UK 5.5, which is out of stock" }
      ]},
      unavailable: { name: "Can't be delivered", image: "/images/projects/shipping/proto/unavailable.png", crop: [0, 0, 458, 850], hotspots: [
        { rect: [4, 45.5, 92, 5.5], to: "standard", label: "Change size to UK 3, which is in stock" }
      ]},
      free: { name: "Free delivery", image: "/images/projects/shipping/proto/free.png", crop: [0, 0, 458, 850], hotspots: [] }
    },
    states: [
      { to: "standard", label: "In stock locally" },
      { to: "overseas", label: "Ships from overseas" },
      { to: "unavailable", label: "Can't be delivered" },
      { to: "free", label: "Free delivery" }
    ],
    flowMap: { pdp: "standard" }
  },

  /* Hopewell: the website's CMS, on desktop. Screens come from a demo copy with made-up enquiries */
  hopewell: {
    title: "Hopewell CMS",
    wide: true,
    image: "/images/projects/hopewell/proto/home.jpg",
    imageSize: [1440, 900],
    start: "home",
    screens: {
      home: { name: "Edit the home page", version: "after", pair: "homeBefore", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [5, 42.5, 42, 9], to: "typing", label: "Click the headline to change it" },
        { rect: [13.5, 1, 8.5, 4.2], to: "enquiries", label: "Open Manage, then Enquiries" },
        { rect: [47.2, 1, 3.6, 4.2], to: "zh", label: "Edit the Chinese page" },
        { rect: [56.8, 1, 2.8, 4.2], to: "phone", label: "See the page on a phone" }
      ]},
      homeBefore: { name: "Edit the home page", version: "before", pair: "home",
        image: "/images/projects/hopewell/proto/before-home.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [3.1, 35.2, 15.5, 6.7], to: "typingBefore", label: "Open the Hero banner section" },
        { rect: [36.5, 41, 31, 6], to: "typingBefore", label: "Click the headline in the preview" },
        { rect: [24.3, 7, 5.5, 3.4], to: "changeBefore", label: "Open the Change menu" }
      ]},
      changeBefore: { name: "The old Change menu", image: "/images/projects/hopewell/proto/before-change.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [1, 15, 28.5, 4], to: "homeBefore", label: "Choose the Home page" }
      ]},
      typing: { name: "Change the headline", version: "after", pair: "typingBefore",
        image: "/images/projects/hopewell/proto/typing.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [23.6, 37.4, 4, 4.4], to: "draft", label: "Done" },
        { rect: [90.4, 1, 5.3, 4.2], to: "publish", label: "Publish" }
      ]},
      typingBefore: { name: "Change the headline", version: "before", pair: "typing",
        image: "/images/projects/hopewell/proto/before-hero.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [1.6, 19.5, 10.5, 4.3], to: "homeBefore", label: "Back to all sections" }
      ]},
      draft: { name: "Draft saved by itself", image: "/images/projects/hopewell/proto/draft.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [90.4, 1, 5.3, 4.2], to: "publish", label: "Publish" },
        { rect: [85.6, 1, 4.3, 4.2], to: "home", label: "Undo" },
        { rect: [5, 42.5, 42, 9], to: "typing", label: "Click the headline to change it" }
      ]},
      publish: { name: "Check before it goes public", image: "/images/projects/hopewell/proto/publish.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [29.7, 54.6, 8.2, 6], to: "published", label: "Publish to the website" },
        { rect: [38.4, 54.6, 8.2, 6], to: "draft", label: "Not yet" }
      ]},
      published: { name: "Published", image: "/images/projects/hopewell/proto/published.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [13.5, 1, 8.5, 4.2], to: "history", label: "Open Manage, then History" }
      ]},
      conflict: { name: "Someone else published first", image: "/images/projects/hopewell/proto/conflict.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [29.6, 48.8, 14.8, 4.6], to: "home", label: "Use the website's version" },
        { rect: [44.8, 48.8, 9.2, 4.6], to: "draft", label: "Keep my draft" },
        { rect: [54.4, 48.8, 12.4, 4.6], to: "published", label: "Publish mine anyway" }
      ]},
      enquiries: { name: "Enquiries inbox", image: "/images/projects/hopewell/proto/enquiries.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [94.5, 7.3, 5, 4.2], to: "home", label: "Close enquiries" }
      ]},
      history: { name: "History", image: "/images/projects/hopewell/proto/history.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [94.5, 7.3, 5, 4.2], to: "home", label: "Close history" }
      ]},
      zh: { name: "Chinese page", image: "/images/projects/hopewell/proto/zh.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [44.6, 1, 2.8, 4.2], to: "home", label: "Back to the English page" }
      ]},
      phone: { name: "Phone view", image: "/images/projects/hopewell/proto/phone.jpg", crop: [0, 0, 1440, 900], hotspots: [
        { rect: [51.2, 1, 2.8, 4.2], to: "home", label: "Back to the computer view" }
      ]}
    },
    states: [
      { to: "home", label: "Home page" },
      { to: "typing", label: "Change a headline" },
      { to: "publish", label: "Publish" },
      { to: "conflict", label: "Two people editing" },
      { to: "zh", label: "Chinese" },
      { to: "phone", label: "Phone view" },
      { to: "enquiries", label: "Enquiries" },
      { to: "history", label: "History" }
    ],
    flowMap: { open: "home", type: "typing", draft: "draft", check: "publish", conflict: "conflict", live: "published" }
  }
};

/* ------------------------------------------------------------------------ */

window.Prototype = function mountPrototype(host, key, opts) {
  opts = opts || {};
  const def = window.PROTOTYPES[key];
  if (!def) return null;
  const editing = new URLSearchParams(location.search).has("edit");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const history = [];
  let current = null;

  host.classList.add("proto");
  host.classList.toggle("proto-wide", !!def.wide);
  host.innerHTML = `
    <div class="proto-device">
      <div class="proto-screen" tabindex="-1" aria-live="polite">
        <div class="proto-canvas"><img alt="" draggable="false" src="${def.image}"><div class="proto-hotspots"></div></div>
      </div>
    </div>
    <div class="proto-bar">
      <span class="proto-where"></span>
      <button type="button" class="proto-compare" hidden></button>
      <button type="button" class="proto-restart">Start over</button>
    </div>
    ${def.states && opts.showStates !== false ? `<div class="proto-states" role="group" aria-label="Jump to a state">${def.states.map(s => `<button type="button" data-to="${s.to}">${s.label}</button>`).join("")}</div>` : ""}
    ${editing ? `<pre class="proto-edit-out">Edit mode: drag on the screen to draw a hotspot.</pre>` : ""}
  `;

  const screenEl = host.querySelector(".proto-screen");
  const canvas = host.querySelector(".proto-canvas");
  const imgEl = canvas.querySelector("img");
  const spots = host.querySelector(".proto-hotspots");
  const whereEl = host.querySelector(".proto-where");
  const compareEl = host.querySelector(".proto-compare");

  function layout() {
    const s = def.screens[current];
    const [cx, cy, cw, ch] = s.crop;
    const width = canvas.clientWidth;
    const scale = width / cw;
    const src = s.image || def.image;
    if (imgEl.getAttribute("src") !== src) imgEl.setAttribute("src", src);
    canvas.style.height = ch * scale + "px";
    imgEl.style.width = (s.imageSize || def.imageSize)[0] * scale + "px";
    imgEl.style.left = -cx * scale + "px";
    imgEl.style.top = -cy * scale + "px";
  }

  function go(id, fromBack) {
    if (id === "back") { id = history.pop(); if (!id) return; fromBack = true; }
    if (!def.screens[id]) return;
    if (current && !fromBack && current !== id) history.push(current);
    const s = def.screens[id];
    current = id;
    spots.innerHTML = s.hotspots.map(h => `<button type="button" class="proto-hotspot" data-to="${h.to}" aria-label="${h.label}"
      style="left:${h.rect[0]}%;top:${h.rect[1]}%;width:${h.rect[2]}%;height:${h.rect[3]}%"></button>`).join("");
    whereEl.textContent = s.name + (s.pair ? (s.version === "before" ? ": before" : ": after") : "");
    whereEl.classList.toggle("is-before", s.version === "before");
    compareEl.hidden = !s.pair;
    if (s.pair) {
      compareEl.dataset.to = s.pair;
      compareEl.textContent = s.version === "before" ? "Show my redesign" : "Show the original";
    }
    host.querySelectorAll(".proto-states button").forEach(b => b.setAttribute("aria-pressed", b.dataset.to === id || b.dataset.to === s.pair));
    layout();
    screenEl.scrollTop = s.scroll === "bottom" ? screenEl.scrollHeight : 0;
    if (!reduceMotion) { canvas.classList.remove("proto-enter"); void canvas.offsetWidth; canvas.classList.add("proto-enter"); }
    host.dispatchEvent(new CustomEvent("proto:change", { detail: { screen: id }, bubbles: true }));
  }

  host.addEventListener("click", e => {
    const btn = e.target.closest("[data-to]");
    if (btn && host.contains(btn)) { go(btn.dataset.to); return; }
    if (e.target.closest(".proto-restart")) { history.length = 0; go(def.start, true); return; }
    // Clicked the screen but missed a hotspot: briefly show where you can tap (like Figma does)
    if (!editing && e.target.closest(".proto-canvas")) {
      host.classList.remove("proto-hint"); void host.offsetWidth; host.classList.add("proto-hint");
    }
  });

  if (editing) setupEditor(canvas, host.querySelector(".proto-edit-out"), () => current);

  new ResizeObserver(() => current && layout()).observe(screenEl);
  go(def.start);

  return { go, flowMap: def.flowMap || {} };
};

/* Hotspot editor: drag to draw, get the code */
function setupEditor(canvas, out, getScreen) {
  canvas.classList.add("proto-editing");
  let start = null, box = null;
  const pct = (e) => {
    const r = canvas.getBoundingClientRect();
    return [ (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100 ];
  };
  canvas.addEventListener("pointerdown", e => {
    e.preventDefault();
    start = pct(e);
    box = document.createElement("div"); box.className = "proto-draw"; canvas.appendChild(box);
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e => {
    if (!start) return;
    const p = pct(e), x = Math.min(p[0], start[0]), y = Math.min(p[1], start[1]);
    Object.assign(box.style, { left: x + "%", top: y + "%", width: Math.abs(p[0] - start[0]) + "%", height: Math.abs(p[1] - start[1]) + "%" });
  });
  canvas.addEventListener("pointerup", e => {
    if (!start) return;
    const p = pct(e), r = (n) => Math.round(n * 10) / 10;
    const rect = [r(Math.min(p[0], start[0])), r(Math.min(p[1], start[1])), r(Math.abs(p[0] - start[0])), r(Math.abs(p[1] - start[1]))];
    const code = `{ rect: [${rect.join(", ")}], to: "SCREEN_ID", label: "Describe the tap" },`;
    out.textContent = `Screen "${getScreen()}": add this line to its hotspots in js/prototype.js\n${code}`;
    navigator.clipboard && navigator.clipboard.writeText(code).catch(() => {});
    start = null;
    setTimeout(() => box && box.remove(), 1500);
  });
}
