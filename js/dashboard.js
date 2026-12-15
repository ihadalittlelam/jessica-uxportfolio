/* =========================================================================
   DASHBOARD ("Back office"). Reads the visits that js/visits.js recorded and
   turns them into reports. With no database set in js/visits-config.js, or
   with ?sample in the address, it shows sample data instead.

   Labels, links and errors come from visitors' browsers, so every one of them
   goes through esc() before it is put on the page.
   ========================================================================= */
(function () {
  const C = window.VISITS_CONFIG, $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAY = 864e5, ENOUGH = 30; // below this many visits, patterns are mostly chance
  const sample = !C.url || !C.key || new URLSearchParams(location.search).has("sample");

  const sum = (list) => list.reduce((a, b) => a + b, 0);
  const mean = (list) => list.length ? sum(list) / list.length : 0;
  const p75 = (list) => list.length ? [...list].sort((a, b) => a - b)[Math.ceil(list.length * 0.75) - 1] : null;
  const pct = (a, b) => b ? Math.round(a / b * 100) + "%" : "–";
  const num = (n) => Math.round(n).toLocaleString("en");
  const plural = (n, word) => `${num(n)} ${word}${n === 1 ? "" : "s"}`;
  const time = (s) => s < 60 ? `${Math.round(s)}s` : `${Math.floor(s / 60)}m ${String(Math.round(s % 60)).padStart(2, "0")}s`;
  const tally = (list) => [...list.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]);
  const num0 = (v) => Number.isFinite(+v) ? Math.max(0, +v) : 0;

  /* ---------- Names for pages and sections ---------- */
  const pageName = (path) => {
    if (path === "/") return "Home";
    if (path === "/resume/") return "Résumé";
    if (path === "/404/") return "Page not found";
    const p = window.PROJECTS.find((x) => `/work/${x.slug}/` === path);
    return p ? p.title : path;
  };
  const ZONES = { ".shopfront": "Shopfront", "#work": "Case studies machine", "#special": "House special", "#process": "How I work", "#branding": "Branding and print", "#about": "About and contact",
    ".footer": "Footer", "#site-footer": "Footer", ".cs-head": "Title and summary", ".cs-cover": "Cover image", ".cs-outcomes": "Outcomes", ".cs-owned": "What I owned", ".cs-next": "Next project" };
  const zoneName = (key, path) => {
    if (ZONES[key]) return ZONES[key];
    const p = window.PROJECTS.find((x) => `/work/${x.slug}/` === path), s = p && (p.sections || []).find((x) => "#" + x.id === key);
    return s ? s.title : key.replace(/^[.#]/, "").replace(/-/g, " ");
  };
  const GOALS = { email: "Email link", linkedin: "LinkedIn", resume: "Résumé", slip: "Order slip sent" };

  /* ---------- Signing in and loading (Supabase) ---------- */
  let session = null;
  try { session = JSON.parse(localStorage.getItem("visits:login")); } catch (e) { /* none saved */ }
  const keep = (s) => { session = s; if (s) localStorage.setItem("visits:login", JSON.stringify({ access_token: s.access_token, refresh_token: s.refresh_token })); else localStorage.removeItem("visits:login"); };
  async function auth(kind, body) {
    const res = await fetch(`${C.url}/auth/v1/token?grant_type=${kind}`, { method: "POST", headers: { apikey: C.key, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) throw Object.assign(new Error("sign-in"), { signIn: true, status: res.status });
    keep(await res.json());
  }
  async function api(path, opts = {}, again = true) {
    const res = await fetch(C.url + "/rest/v1/" + path, { ...opts, headers: { apikey: C.key, Authorization: "Bearer " + session.access_token, "Content-Type": "application/json" } });
    if (res.status === 401 && again) { await auth("refresh_token", { refresh_token: session.refresh_token }); return api(path, opts, false); }
    if (!res.ok) throw new Error("The database answered with error " + res.status);
    return res.json();
  }
  const MAX_ROWS = 60000;
  async function load(from) {
    if (sample) { const all = load.sample = load.sample || window.sampleVisits(); return { rows: all, capped: false, first: Math.min(...all.filter((r) => r.type === "view").map((r) => Date.parse(r.at))) }; }
    const since = new Date(from).toISOString(), rows = [];
    const oldest = await api("visit_events?select=at&order=id.asc&limit=1"), first = oldest.length ? Date.parse(oldest[0].at) : null;
    let before = "";
    while (rows.length < MAX_ROWS) { // newest first, 1,000 at a time
      const part = await api(`visit_events?select=*&at=gte.${since}${before}&order=id.desc&limit=1000`);
      rows.push(...part);
      if (part.length < 1000) return { rows: rows.reverse(), capped: false, first };
      before = `&id=lt.${part[part.length - 1].id}`;
    }
    return { rows: rows.reverse(), capped: true, first };
  }

  /* ---------- From raw events to page views and visits ---------- */
  function shape(rows, from, to, device) {
    const views = new Map();
    const errors = [];
    for (const r of rows) {
      const at = Date.parse(r.at), d = r.data || {};
      if (at < from || at >= to || (device !== "all" && r.small !== (device === "small"))) continue;
      if (r.type === "error") errors.push({ ...d, path: r.path, visit: r.visit });
      if (r.type === "view") views.set(r.view, { visit: r.visit, path: r.path, small: r.small, at, from: d.from || "", campaign: d.campaign || "", wanted: d.wanted, secs: 0, depth: 0, zones: {}, speed: {}, clicks: [] });
    }
    const visits = new Map();
    for (const v of views.values()) { if (!visits.has(v.visit)) visits.set(v.visit, { views: [], goals: [] }); visits.get(v.visit).views.push(v); }
    for (const r of rows) {
      const v = views.get(r.view), d = r.data || {};
      if (r.type === "goal" && visits.has(r.visit)) visits.get(r.visit).goals.push({ name: d.name, path: r.path });
      if (!v) continue;
      if (r.type === "click") v.clicks.push({ ...d, x: num0(d.x), y: num0(d.y) });
      if (r.type === "leave") { // running totals: the latest one wins
        v.secs = num0(d.secs); v.depth = num0(d.depth); v.speed = d.speed || {};
        v.zones = Object.fromEntries(Object.entries(d.zones || {}).map(([k, s]) => [k, num0(s)]));
      }
    }
    return { views: [...views.values()], visits: [...visits.values()], errors, from, to };
  }
  const isCase = (v) => v.path.startsWith("/work/");
  const stats = (d) => ({
    visits: d.visits.length,
    time: mean(d.visits.map((v) => sum(v.views.map((x) => x.secs)))),
    cases: d.visits.filter((v) => v.views.some(isCase)).length,
    contact: d.visits.filter((v) => v.goals.length).length
  });

  /* ---------- Small pieces ---------- */
  const none = (text) => `<p class="none">${esc(text)}</p>`;
  const table = (heads, rows, empty) => rows.length
    ? `<div class="scroll"><table><thead><tr>${heads.map((h) => `<th${h[1] ? ' class="num"' : ""}>${esc(h[0])}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${heads[i][1] ? ' class="num"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : none(empty);
  const meter = (share) => `<span class="meter"><i style="width:${Math.round(Math.min(1, share || 0) * 1000) / 10}%"></i></span>`;
  const heatLink = (path, text) => window.PROJECTS.some((p) => `/work/${p.slug}/` === path && !p.locked) || path === "/" ? `<button type="button" class="link" data-page="${esc(path)}">${esc(text)}</button>` : esc(text);
  const tip = $("#tip");
  function showTip(html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x + 14)) + "px";
    tip.style.top = (y + r.height + 24 > innerHeight ? y - r.height - 12 : y + 16) + "px";
  }
  const hideTip = () => { tip.hidden = true; };

  /* ---------- OVERVIEW ---------- */
  function findings(d) {
    const out = [], homes = d.views.filter((v) => v.path === "/" && v.depth);
    if (d.visits.length < ENOUGH) return { wait: `Suggestions start at ${ENOUGH} visits in the period. You have ${d.visits.length}. Before that, one unusual visitor can change the picture.` };
    if (homes.length >= ENOUGH) {
      const order = [".shopfront", "#work", "#special", "#process", "#branding", "#about"];
      const seen = order.map((z) => homes.filter((v) => v.zones[z]).length / homes.length);
      let at = 1;
      for (let i = 2; i < order.length; i++) if (seen[i - 1] - seen[i] > seen[at - 1] - seen[at]) at = i;
      if (seen[at - 1] - seen[at] > 0.1) out.push([`The biggest drop on Home is before “${ZONES[order[at]]}”`, `${Math.round(seen[at - 1] * 100)}% of home page views reach “${ZONES[order[at - 1]]}”, then ${Math.round(seen[at] * 100)}% reach the next section. Check what the end of “${ZONES[order[at - 1]]}” tells people to do.`, "/"]);
      if (seen[5] < 0.4) out.push([`${Math.round(seen[5] * 100)}% of home page views reach your contact section`, "If getting in touch matters most, try offering it higher up the page too.", "/"]);
    }
    const dead = tally(d.views.flatMap((v) => v.clicks.filter((c) => c.dead).map((c) => JSON.stringify([v.path, c.label]))))[0];
    if (dead && dead[1] >= 5) { const [path, label] = JSON.parse(dead[0]); out.push([`People click “${label}”, but nothing happens`, `${plural(dead[1], "click")} on ${pageName(path)}. Make it do something, or make it look less like a button.`, path]); }
    const small = d.visits.filter((v) => v.views[0].small), big = d.visits.filter((v) => !v.views[0].small);
    if (small.length >= ENOUGH && big.length >= ENOUGH) {
      const rate = (l) => l.filter((v) => v.views.some(isCase)).length / l.length, a = rate(small), b = rate(big);
      if (Math.abs(a - b) > 0.12) out.push([`${a < b ? "Phone and tablet" : "Desktop"} visitors open fewer case studies`, `${Math.round(Math.min(a, b) * 100)}% open one, compared with ${Math.round(Math.max(a, b) * 100)}% on ${a < b ? "desktop" : "phones and tablets"}.`, "/"]);
    }
    const lcp = p75(d.views.map((v) => v.speed.lcp).filter(Boolean));
    if (lcp > 2500) out.push([`Pages take ${(lcp / 1000).toFixed(1)}s to show their main content`, "One visitor in four waits at least this long. Google's target is 2.5s; large images are the usual cause.", null]);
    const lost = d.views.filter((v) => v.path === "/404/");
    if (lost.length >= 3) out.push([`${plural(lost.length, "view")} landed on a missing page`, `Most asked for: ${tally(lost.map((v) => v.wanted || "unknown"))[0][0]}. A redirect in vercel.json would fix it.`, null]);
    return { list: out.slice(0, 5) };
  }

  const dayName = (x) => new Date(x).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  function daily(d, from, days) { // visits on each day, counted from a start date
    const pts = [];
    for (let i = 0; i < days; i++) { const a = new Date(from); a.setDate(a.getDate() + i); pts.push({ day: a, n: 0 }); }
    const index = new Map(pts.map((p, i) => [p.day.toDateString(), i]));
    d.visits.forEach((v) => { const i = index.get(new Date(v.views[0].at).toDateString()); if (i != null) pts[i].n++; });
    return pts;
  }
  function lineChart(d, prev, per) {
    const pts = daily(d, per.start, per.days), was = per.whole ? daily(prev, per.was, per.days) : null;
    const line = (list, x, y) => list.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.n).toFixed(1)}`).join("");
    return {
      html: `${was ? `<p class="legend"><span><i></i>This period</span><span><i class="was"></i>${esc(per.label[0].toUpperCase() + per.label.slice(1))}</span></p>` : ""}
        <svg class="line" id="line" role="img" aria-label="Visits per day. The numbers are in the table below."></svg>
        <details><summary>Show as a table</summary><div>${table([["Day"], ["Visits", 1], ...(was ? [["Compared with"], ["Visits", 1]] : [])], pts.map((p, i) => [dayName(p.day), num(p.n), ...(was ? [dayName(was[i].day), num(was[i].n)] : [])]).reverse(), "")}</div></details>`,
      draw() {
        const svg = $("#line"); if (!svg) return;
        const W = svg.clientWidth, H = 240, L = 32, R = 10, T = 10, B = 26;
        const top = Math.max(4, ...pts.map((p) => p.n), ...(was || []).map((p) => p.n)), step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 5000].find((s) => top / s <= 4) || top, max = Math.ceil(top / step) * step;
        const x = (i) => L + (W - L - R) * (pts.length > 1 ? i / (pts.length - 1) : 0.5), y = (n) => T + (H - T - B) * (1 - n / max);
        const marks = Math.min(pts.length, W < 500 ? 3 : 6);
        let g = "";
        for (let n = 0; n <= max; n += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--rule)"/><text x="${L - 8}" y="${y(n) + 4}" text-anchor="end">${num(n)}</text>`;
        for (let k = 0; k < marks; k++) { const i = Math.round(k * (pts.length - 1) / (marks - 1)); g += `<text x="${x(i)}" y="${H - 6}" text-anchor="${k === 0 ? "start" : k === marks - 1 ? "end" : "middle"}">${dayName(pts[i].day)}</text>`; }
        svg.innerHTML = `${g}${was ? `<path d="${line(was, x, y)}" fill="none" stroke="var(--was)" stroke-width="2" stroke-linejoin="round"/>` : ""}<path d="${line(pts, x, y)}" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linejoin="round"/>
          <g id="cross" visibility="hidden"><line y1="${T}" y2="${H - B}" stroke="var(--ink)"/>${was ? '<circle class="old" r="5" fill="var(--was)" stroke="#fff" stroke-width="2"/>' : ""}<circle class="new" r="5" fill="var(--blue)" stroke="#fff" stroke-width="2"/></g>`;
        const cross = $("#cross");
        svg.onpointermove = (e) => {
          const i = Math.max(0, Math.min(pts.length - 1, Math.round((e.clientX - svg.getBoundingClientRect().left - L) / (W - L - R) * (pts.length - 1))));
          cross.setAttribute("visibility", "visible"); cross.setAttribute("transform", `translate(${x(i)} 0)`); $(".new", cross).setAttribute("cy", y(pts[i].n));
          if (was) $(".old", cross).setAttribute("cy", y(was[i].n));
          showTip(`<b>${plural(pts[i].n, "visit")}</b>${dayName(pts[i].day)}${was ? `<b>${plural(was[i].n, "visit")}</b>${dayName(was[i].day)}` : ""}`, e.clientX, e.clientY);
        };
        svg.onpointerleave = () => { cross.setAttribute("visibility", "hidden"); hideTip(); };
      }
    };
  }

  function overview(d, prev, per) {
    const now = stats(d), old = stats(prev);
    const note = (a, b, kind) => {
      if (!per.whole) return "No full earlier period to compare yet";
      if (old.visits < 10) return "Not enough earlier visits to compare";
      const diff = kind === "points" ? Math.round((a - b) * 100) : b ? Math.round((a / b - 1) * 100) : 0;
      const unit = kind === "points" ? (Math.abs(diff) === 1 ? " point" : " points") : "%";
      return diff === 0 ? `Same as ${per.label}` : `${diff > 0 ? "Up" : "Down"} ${Math.abs(diff)}${unit} from ${per.label}`;
    };
    const share = (s, k) => s.visits ? s[k] / s.visits : 0;
    const kpi = (label, value, foot) => `<div class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-note">${foot}</p></div>`;
    const f = findings(d), chart = lineChart(d, prev, per);
    const pages = tally(d.views.map((v) => v.path)).slice(0, 12);
    const source = (v) => v.campaign ? `Campaign: ${v.campaign}` : v.from ? v.from.replace(/^(www|m|l|lm)\./, "").replace(/^com\.linkedin\.android$/, "linkedin.com").replace(/^lnkd\.in$/, "linkedin.com") : "Typed in, or from an app or email";
    const sources = tally(d.visits.map((v) => source(v.views[0]))).slice(0, 8);
    const goals = tally(d.visits.flatMap((v) => [...new Set(v.goals.map((g) => g.name))]));
    $("#report").innerHTML = `<div class="grid">
      <div class="kpis">
        ${kpi("Visits", num(now.visits), note(now.visits, old.visits))}
        ${kpi("Active time per visit", time(now.time), note(now.time, old.time))}
        ${kpi("Opened a case study", pct(now.cases, now.visits), note(share(now, "cases"), share(old, "cases"), "points"))}
        ${kpi("Took a contact step", pct(now.contact, now.visits), note(share(now, "contact"), share(old, "contact"), "points"))}
      </div>
      <section class="card two3"><h2>Visits per day</h2><p>A visit is one person's browsing in one tab.</p>${chart.html}</section>
      <section class="card third"><h2>Where visits come from</h2><p>The site people were on just before.</p>${table([["Source"], ["Visits", 1]], sources.map(([s, n]) => [esc(s) + meter(n / sources[0][1]), num(n)]), "No visits in this period.")}</section>
      <section class="card"><h2>Worth a look</h2><p>Patterns picked out of this period.</p>
        ${f.wait ? none(f.wait) : f.list.length ? `<ul class="findings">${f.list.map(([t, text, path]) => `<li><strong>${esc(t)}</strong><p>${esc(text)}</p>${path ? heatLink(path, "See the heatmap") : ""}</li>`).join("")}</ul>` : none("Nothing stands out in this period.")}
      </section>
      <section class="card two3"><h2>Pages</h2><p>Choose a page to open its heatmap.</p>
        ${table([["Page"], ["Views", 1], ["Active time", 1], ["Scrolled to", 1]], pages.map(([path, n]) => {
          const v = d.views.filter((x) => x.path === path), deep = v.filter((x) => x.depth);
          return [heatLink(path, pageName(path)) + meter(n / pages[0][1]), num(n), time(mean(v.map((x) => x.secs))), deep.length ? Math.round(mean(deep.map((x) => x.depth))) + "%" : "–"];
        }), "No page views in this period.")}
      </section>
      <section class="card third"><h2>Contact steps</h2><p>Visits that did each of these.</p>${table([["Step"], ["Visits", 1]], goals.map(([g, n]) => [esc(GOALS[g] || g), num(n)]), "Nobody has taken a contact step in this period.")}</section>
      </div>`;
    chart.draw(); redraw = chart.draw;
  }

  /* ---------- PROGRESS: two periods side by side ----------
     A change is only called better or worse when it is bigger than normal ups and downs
     would explain (z of 1.96, so about 1 in 20 "changes" can still be luck), and when both
     periods have at least ENOUGH views to judge by. */
  const zShare = (a, n, b, m) => { const p = (a + b) / (n + m), se = Math.sqrt(p * (1 - p) * (1 / n + 1 / m)); return se ? (a / n - b / m) / se : 0; };
  const spread = (l) => { const m = mean(l); return sum(l.map((v) => (v - m) ** 2)) / Math.max(1, l.length - 1) / l.length; };
  const zMean = (a, b) => { const se = Math.sqrt(spread(a) + spread(b)); return se ? (mean(a) - mean(b)) / se : 0; };
  // good: 1 if higher is better, -1 if lower is better, 0 if it is only worth knowing
  function judge(c) {
    if (c.n < ENOUGH || c.m < ENOUGH) c.result = "few";
    else if (Math.abs(c.z) < 1.96 || c.change === 0) c.result = "same";
    else if (!c.good) c.result = c.z > 0 ? "more" : "less";
    else c.result = c.z * c.good > 0 ? "better" : "worse";
    return c;
  }
  const points = (d) => d === 0 ? "No change" : `${d > 0 ? "Up" : "Down"} ${Math.abs(d)} point${Math.abs(d) === 1 ? "" : "s"}`;
  const ratio = (a, b) => { const d = b ? Math.round((a / b - 1) * 100) : 0; return [d, d === 0 ? "No change" : `${d > 0 ? "Up" : "Down"} ${Math.abs(d)}%`]; };
  const share = (a, n, b, m, good = 1) => { const now = n ? a / n : 0, was = m ? b / m : 0, d = Math.round(now * 100) - Math.round(was * 100); return judge({ now: pct(a, n), was: pct(b, m), a: now, b: was, n, m, good, change: d, text: points(d), z: n && m ? zShare(a, n, b, m) : 0 }); };
  const average = (a, b, f, good, unit) => { const x = mean(a), y = mean(b), [d, t] = unit === "points" ? [Math.round(x) - Math.round(y), points(Math.round(x) - Math.round(y))] : ratio(x, y); return judge({ now: a.length ? f(x) : "–", was: b.length ? f(y) : "–", n: a.length, m: b.length, good, change: d, text: t, z: zMean(a, b) }); };
  const speedOf = (views, k) => views.map((v) => v.speed[k]).filter((x) => typeof x === "number");
  function fast(a, b, f) { // shown as the 75th percentile, tested on the logs because a few slow loads skew the average
    const x = p75(a), y = p75(b), lg = (l) => l.map((v) => Math.log(v + 0.01)), z = a.length && b.length ? zMean(lg(a), lg(b)) : 0, [d, t] = x != null && y != null ? ratio(x, y) : [0, "–"];
    return judge({ now: x == null ? "–" : f(x), was: y == null ? "–" : f(y), n: a.length, m: b.length, good: -1, change: d, text: t, z: z * d > 0 ? z : 0 });
  }
  const RESULT = {
    better: ["Improved", '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1l5.5 10H.5z" fill="#0E7A55"/></svg>'],
    worse: ["Got worse", '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 11L.5 1h11z" fill="#C92F23"/></svg>'],
    more: ["Longer", ""], less: ["Shorter", ""], same: ["No clear change", ""], few: ["Too few to judge", ""]
  };
  const result = (c) => `<span class="result${c.result === "same" || c.result === "few" ? " quiet" : ""}">${RESULT[c.result][1]}${RESULT[c.result][0]}</span>`;

  const zoneOrder = (path) => {
    if (path === "/") return [".shopfront", "#work", "#special", "#process", "#branding", "#about", ".footer"];
    const p = window.PROJECTS.find((x) => `/work/${x.slug}/` === path);
    return p ? [".cs-head", ".cs-cover", ".cs-outcomes", ".cs-owned", ...(p.sections || []).map((x) => "#" + x.id), ".cs-next", "#site-footer"] : [];
  };
  function sectionsOf(d, prev, path) {
    const now = d.views.filter((v) => v.path === path && v.depth), was = prev.views.filter((v) => v.path === path && v.depth);
    const saw = (list, k) => list.filter((v) => v.zones[k]);
    return zoneOrder(path).filter((k) => saw(now, k).length || saw(was, k).length).map((k) => {
      const a = saw(now, k), b = saw(was, k);
      return { key: k, name: zoneName(k, path), saw: share(a.length, now.length, b.length, was.length), time: average(a.map((v) => v.zones[k]), b.map((v) => v.zones[k]), time, 0) };
    });
  }

  let progressPage = "/";
  function progress(d, prev, per) {
    if (!per.whole) {
      const long = (x) => x.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      const ready = (n) => { const x = new Date(per.first); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + 2 * n); return x; };
      const full = new Date(per.first); full.setHours(0, 0, 0, 0); full.setDate(full.getDate() + 1); // first whole day of tracking
      const text = !per.first ? "Comparisons start once the site has had visits in two full periods."
        : ready(per.days) <= per.now ? `Tracking started on ${dayName(per.first)}. Choose a start date from <strong>${long(full)}</strong> onwards.`
        : `Tracking started on ${dayName(per.first)}, so there isn't a full earlier period to compare with. A ${per.days}-day comparison will be ready on <strong>${long(ready(per.days))}</strong>${per.days > 7 ? (ready(7) <= per.now ? ". Choose “Last 7 days” to compare now" : `, and a 7-day one on <strong>${long(ready(7))}</strong>`) : ""}.`;
      $("#report").innerHTML = `<section class="card"><h2>Not enough history yet</h2>
        <p>${text}</p>
        <p><a href="/dashboard/?sample#progress">See it with sample data</a></p></section>`;
      return;
    }
    const s = stats(d), o = stats(prev), secs = (x) => x.visits.map((v) => sum(v.views.map((y) => y.secs)));
    const reads = (x) => x.visits.filter((v) => v.views.some((y) => isCase(y) && y.depth >= 75)).length;
    const [vd, vt] = ratio(s.visits, o.visits);
    const key = [
      ["Visits", judge({ now: num(s.visits), was: num(o.visits), n: s.visits, m: o.visits, good: 1, change: vd, text: vt, z: s.visits + o.visits ? (s.visits - o.visits) / Math.sqrt(s.visits + o.visits) : 0 })],
      ["Opened a case study", share(s.cases, s.visits, o.cases, o.visits)],
      ["Read at least three quarters of one", share(reads(d), s.visits, reads(prev), o.visits)],
      ["Took a contact step", share(s.contact, s.visits, o.contact, o.visits)],
      ["Active time per visit", average(secs(d), secs(prev), time, 0)],
      ["Main content shows", fast(speedOf(d.views, "lcp"), speedOf(prev.views, "lcp"), (v) => (v / 1000).toFixed(2) + "s")],
      ["Responds to a tap", fast(speedOf(d.views, "inp"), speedOf(prev.views, "inp"), (v) => Math.round(v) + "ms")]
    ];
    const paths = tally([...d.views, ...prev.views].filter((v) => zoneOrder(v.path).length).map((v) => v.path)).map(([p]) => p);
    const pages = paths.map((path) => {
      const a = d.views.filter((v) => v.path === path), b = prev.views.filter((v) => v.path === path), deep = (l) => l.filter((v) => v.depth).map((v) => v.depth);
      return { path, views: [a.length, b.length], depth: average(deep(a), deep(b), (v) => Math.round(v) + "%", 1, "points"), lcp: fast(speedOf(a, "lcp"), speedOf(b, "lcp"), (v) => (v / 1000).toFixed(2) + "s"), sections: sectionsOf(d, prev, path) };
    });

    // Everything that clearly moved, strongest first
    const all = [
      ...key.map(([name, c]) => ({ name, what: `${c.was} before, ${c.now} now`, c })),
      ...pages.flatMap((p) => [
        { name: `How far people scroll on ${pageName(p.path)}`, what: `${p.depth.was} of the page before, ${p.depth.now} now`, c: p.depth },
        ...p.sections.map((x) => ({ name: `“${x.name}” on ${pageName(p.path)}`, what: `Seen by ${x.saw.was} before, ${x.saw.now} now`, c: x.saw }))
      ])
    ];
    const list = (kind, empty) => {
      const hits = all.filter((x) => x.c.result === kind).sort((a, b) => Math.abs(b.c.z) - Math.abs(a.c.z));
      return hits.length ? `<ul>${hits.slice(0, 5).map((x) => `<li><strong>${esc(x.name)}</strong><p>${esc(x.what)}</p></li>`).join("")}</ul>${hits.length > 5 ? `<p class="none">And ${hits.length - 5} more in the tables below.</p>` : ""}` : none(empty);
    };
    const count = (kind) => all.filter((x) => x.c.result === kind).length;
    const cell = (c) => `${c.was} → <strong>${c.now}</strong><br>${result(c)}`;
    if (!paths.includes(progressPage)) progressPage = paths[0];
    const page = pages.find((p) => p.path === progressPage);

    $("#report").innerHTML = `<div class="grid">
      <section class="card"><h2>What changed</h2><p>This period (${dayName(per.start)} to today) against ${esc(per.label)}. Only changes bigger than normal ups and downs are listed, though with this many areas a few can still be chance.</p>
        <div class="summary">
          <div><h3>${result({ result: "better" })}</h3>${list("better", "Nothing has clearly improved in this period.")}</div>
          <div><h3>${result({ result: "worse" })}</h3>${list("worse", "Nothing has clearly got worse in this period.")}</div>
          <div><h3>No verdict</h3><p class="none">${plural(count("same"), "area")} with no clear change, and ${num(count("few"))} with too few visits to judge (under ${ENOUGH} in either period).</p></div>
        </div></section>
      <section class="card"><h2>Key numbers</h2><p>Time is shown without a verdict: longer can mean interested, or lost.</p>
        ${table([["Measure"], ["Earlier", 1], ["Now", 1], ["Change", 1], ["Result"]], key.map(([name, c]) => [name, c.was, `<strong>${c.now}</strong>`, c.text, result(c)]), "")}</section>
      ${page ? `<section class="card"><div class="card-top"><div><h2>Sections</h2><p>The share of views that saw each section, and how long they stayed.</p></div>
          <div class="pickers" style="margin:0"><label>Page<select id="progress-page">${paths.map((p) => `<option value="${esc(p)}"${p === progressPage ? " selected" : ""}>${esc(pageName(p))}</option>`).join("")}</select></label></div></div>
        <p class="legend"><span><i></i>This period</span><span><i class="was"></i>${esc(per.label[0].toUpperCase() + per.label.slice(1))}</span></p>
        ${table([["Section"], ["Saw it"], ["Change", 1], ["Result"], ["Time there", 1]], page.sections.map((x) => [esc(x.name),
          `<span class="pair"><i style="width:${Math.round(x.saw.a * 100)}%"></i><b>${x.saw.now}</b><i class="was" style="width:${Math.round(x.saw.b * 100)}%"></i><span>${x.saw.was}</span></span>`,
          x.saw.text, result(x.saw), `${x.time.was} → <strong>${x.time.now}</strong>`]), "No views of this page in either period.")}</section>` : ""}
      <section class="card"><h2>Pages</h2><p>Earlier period first, then this one.</p>
        ${table([["Page"], ["Views", 1], ["Scrolled to", 1], ["Main content shows", 1]], pages.map((p) => [heatLink(p.path, pageName(p.path)), `${num(p.views[1])} → <strong>${num(p.views[0])}</strong>`, cell(p.depth), cell(p.lcp)]), "No page views in either period.")}</section>
    </div>`;
    const pickPage = $("#progress-page");
    if (pickPage) pickPage.onchange = (e) => { progressPage = e.target.value; render(); $("#progress-page").focus({ preventScroll: true }); };
  }

  /* ---------- HEATMAPS ---------- */
  const heat = { page: "/", mode: "clicks", small: false };
  let heatRun = 0;
  function heatmaps(all) {
    const run = ++heatRun;
    const device = $("#device").value;
    if (device !== "all") heat.small = device === "small";
    const pages = ["/", ...window.PROJECTS.filter((p) => !p.locked).map((p) => `/work/${p.slug}/`)];
    if (!pages.includes(heat.page)) heat.page = "/";
    const count = (path) => all.views.filter((v) => v.path === path && v.small === heat.small).length;
    const views = all.views.filter((v) => v.path === heat.page && v.small === heat.small);
    const clicks = views.flatMap((v) => v.clicks), deep = views.filter((v) => v.depth);
    const seg = (id, label, items, on) => `<div class="seg" id="${id}" role="group" aria-label="${label}">${items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${v === on}">${t}</button>`).join("")}</div>`;
    const KEY = {
      clicks: ["Few clicks", "linear-gradient(90deg,#FFD23F,#F58A35,#E63B2E)", "Many"],
      scroll: ["Everyone saw it", "linear-gradient(90deg,#fff,#17151F)", "Nobody did"],
      attention: ["Short look", "linear-gradient(90deg,#DCE4FF,#2E5BFF)", "Long look"]
    }[heat.mode];

    const keys = [...new Set(views.flatMap((v) => Object.keys(v.zones)))];
    const zones = new Map(keys.map((k) => {
      const saw = views.filter((v) => v.zones[k]);
      return [k, { saw: deep.length ? saw.length / deep.length : 0, secs: mean(saw.map((v) => v.zones[k])), clicks: clicks.filter((c) => c.zone === k).length }];
    }));
    const byEl = new Map();
    clicks.forEach((c) => { const e = byEl.get(c.el) || { label: c.label, n: 0, dead: 0 }; e.n++; if (c.dead) e.dead++; byEl.set(c.el, e); });
    const top = [...byEl].sort((a, b) => b[1].n - a[1].n).slice(0, 12);

    $("#report").innerHTML = `
      <div class="pickers">
        <label>Page<select id="heat-page">${pages.map((p) => `<option value="${esc(p)}"${p === heat.page ? " selected" : ""}>${esc(pageName(p))} (${count(p)})</option>`).join("")}</select></label>
        ${seg("heat-mode", "What to show", [["clicks", "Clicks"], ["scroll", "Scrolling"], ["attention", "Attention"]], heat.mode)}
        ${device === "all" ? seg("heat-size", "Screen size", [["desktop", "Desktop"], ["small", "Phone and tablet"]], heat.small ? "small" : "desktop") : ""}
      </div>
      <div class="heat">
        <section class="stage" aria-label="Heatmap over the page">
          <div class="stage-top"><span id="heat-note">${plural(views.length, "view")}, ${plural(clicks.length, "click")}</span><span class="key">${KEY[0]} <i style="background:${KEY[1]}"></i> ${KEY[2]}</span></div>
          <div class="frame" id="frame"></div>
        </section>
        <div class="side">
          <section class="card"><h2>Sections</h2><p>Share of views that saw each one, how long they stayed, and clicks.</p><div id="zones">${none("Loading the page…")}</div></section>
          <section class="card"><h2>Most clicked</h2><p>Choose one to find it on the page.</p>
            ${table([["Item"], ["Clicks", 1]], top.map(([el, e]) => [`<button type="button" class="link" data-find="${esc(el)}">${esc(e.label || "Unnamed item")}</button>${e.dead ? ' <span class="none">(not clickable)</span>' : ""}${meter(e.n / top[0][1].n)}`, num(e.n)]), "No clicks on this page yet.")}
          </section>
        </div>
      </div>`;

    $("#heat-page").onchange = (e) => { heat.page = e.target.value; render(); };
    $("#heat-mode").onclick = (e) => { const b = e.target.closest("button"); if (b) { heat.mode = b.dataset.v; render(); $(`#heat-mode [data-v="${heat.mode}"]`).focus(); } };
    const size = $("#heat-size"); if (size) size.onclick = (e) => { const b = e.target.closest("button"); if (b) { heat.small = b.dataset.v === "small"; render(); } };

    /* The real page goes in a frame at the visitor's screen size, with the heat drawn on top inside it. */
    const box = $("#frame"), frame = document.createElement("iframe");
    const vw = heat.small ? 390 : 1280;
    let scale = 1, vh = 800;
    const fit = () => {
      scale = Math.min(1, box.parentElement.clientWidth / vw);
      const tall = Math.max(420, innerHeight - 200);
      vh = Math.round(tall / scale);
      box.style.width = vw * scale + "px"; box.style.height = tall + "px";
      frame.style.cssText = `width:${vw}px;height:${vh}px;transform:scale(${scale})`;
    };
    fit(); redraw = fit;
    frame.title = pageName(heat.page) + ", with heatmap"; frame.tabIndex = -1;
    frame.src = heat.page;
    frame.onload = () => {
      if (run !== heatRun) return;
      const doc = frame.contentDocument, win = frame.contentWindow;
      const shutter = doc.getElementById("shutter-btn");
      if (shutter) shutter.click(); // open the shop so the first section shows
      // Sticky parts stay where they start, so the heat on them doesn't drift while scrolling
      const still = doc.createElement("style");
      still.textContent = ".topbar, .site-header, .contact, .cs-toc { position: relative !important; top: auto !important; }";
      doc.head.append(still);
      const find = (sel) => { try { return doc.querySelector(sel); } catch (e) { return null; } };
      const layer = doc.createElement("div");
      layer.style.cssText = "position:absolute;left:0;top:0;width:100%;z-index:2147483000;overflow:hidden;cursor:crosshair";
      const els = new Map([...byEl].map(([sel, s]) => [find(sel), s]).filter(([el]) => el));
      const zoneEls = [...doc.querySelectorAll(C.zones)].map((el) => [el.id ? "#" + el.id : "." + (el.classList[0] || el.tagName.toLowerCase()), el]);

      $("#zones").innerHTML = table([["Section"], ["Saw it", 1], ["Time", 1], ["Clicks", 1]], zoneEls.map(([k]) => {
        const z = zones.get(k) || { saw: 0, secs: 0, clicks: 0 };
        return [`<button type="button" class="link" data-find="${esc(k)}">${esc(zoneName(k, heat.page))}</button>${meter(z.saw)}`, Math.round(z.saw * 100) + "%", z.secs ? time(z.secs) : "–", num(z.clicks)];
      }), "This page has no sections.");

      let last = 0;
      const draw = () => {
        if (run !== heatRun || !frame.isConnected) return;
        layer.remove(); layer.replaceChildren();
        const keepY = win.scrollY;
        win.scrollTo({ top: 0, behavior: "instant" }); // measure from the top
        const W = doc.documentElement.clientWidth, H = last = doc.documentElement.scrollHeight;
        layer.style.height = H + "px";
        const put = (css, html = "") => { const el = doc.createElement("div"); el.style.cssText = "position:absolute;font:600 15px/1.3 'Bricolage Grotesque',sans-serif;" + css; el.innerHTML = html; layer.append(el); };
        if (heat.mode === "clicks") {
          const pts = [], cache = new Map();
          let lost = 0;
          clicks.forEach((c) => {
            if (!cache.has(c.el)) { const el = find(c.el), r = el && el.getBoundingClientRect(); cache.set(c.el, r && r.width && (!el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) ? r : null); }
            const r = cache.get(c.el);
            if (r) pts.push([r.left + c.x * r.width, r.top + c.y * r.height]); else lost++;
          });
          layer.append(heatCanvas(doc, W, H, pts));
          $("#heat-note").textContent = `${plural(views.length, "view")}, ${plural(clicks.length, "click")}${lost ? ` (${num(lost)} on things not showing here, like pop-ups or the closed shutter)` : ""}`;
        } else if (heat.mode === "scroll" && deep.length) {
          const reach = (p) => deep.filter((v) => v.depth >= p).length / deep.length;
          const shade = [];
          for (let p = 0; p <= 100; p += 4) shade.push(`rgba(23,21,31,${(0.8 * (1 - reach(p))).toFixed(3)}) ${p}%`);
          put(`inset:0;background:linear-gradient(${shade.join(",")})`);
          [0.75, 0.5, 0.25].forEach((share) => {
            let p = 100; while (p > 0 && reach(p) < share) p--;
            if (p > 0 && p < 100) put(`left:0;width:100%;top:${p}%;border-top:3px solid #FFD23F`, `<span style="display:inline-block;padding:4px 12px;background:#FFD23F;color:#17151F;border-radius:0 0 8px 0">${share * 100}% of views got this far</span>`);
          });
        } else if (heat.mode === "attention") {
          const most = Math.max(1, ...[...zones.values()].map((z) => z.secs));
          zoneEls.forEach(([k, el]) => {
            const z = zones.get(k), r = el.getBoundingClientRect();
            if (!z || !r.height) return;
            put(`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:rgba(46,91,255,${(0.08 + 0.57 * z.secs / most).toFixed(2)});border-top:2px solid #17151F`,
              `<span style="display:inline-block;padding:6px 12px;background:#17151F;color:#fff;border-radius:0 0 8px 0">${time(z.secs)} on average, seen by ${Math.round(z.saw * 100)}%</span>`);
          });
        }
        doc.documentElement.append(layer);
        win.scrollTo({ top: keepY, behavior: "instant" });
      };
      setTimeout(draw, shutter ? 1100 : 250); // after the shutter has opened
      const check = setInterval(() => { // images loading in can change the page height
        if (run !== heatRun || !frame.isConnected) return clearInterval(check);
        layer.style.display = "none"; const h = doc.documentElement.scrollHeight; layer.style.display = "";
        if (last && Math.abs(h - last) > 4) draw();
      }, 1500);

      layer.onmousemove = (e) => {
        if (heat.mode === "attention") return hideTip();
        const r = frame.getBoundingClientRect(), x = r.left + e.clientX * scale, y = r.top + e.clientY * scale;
        if (heat.mode === "scroll") { const p = e.pageY / last * 100; return showTip(`<b>${pct(deep.filter((v) => v.depth >= p).length, deep.length)} of views</b>got this far down`, x, y); }
        let el = doc.elementsFromPoint(e.clientX, e.clientY).find((q) => !layer.contains(q));
        while (el && !els.has(el)) el = el.parentElement;
        if (!el) return hideTip();
        const s = els.get(el);
        showTip(`<b>${esc(s.label || "Unnamed item")}</b>${plural(s.n, "click")}, ${pct(s.n, clicks.length)} of all clicks on this page`, x, y);
      };
      layer.onmouseleave = hideTip;
      $(".side").onclick = (e) => {
        const b = e.target.closest("[data-find]"), el = b && find(b.dataset.find === ".footer" ? "body > footer" : b.dataset.find);
        if (!b) return;
        if (!el || !el.getBoundingClientRect().height) { $("#heat-note").textContent = "That item isn't showing on the page right now. It may be in a pop-up or appear after a click."; return; }
        const r = el.getBoundingClientRect(), y = r.top + win.scrollY;
        win.scrollTo({ top: y - 120, behavior: "smooth" });
        const ring = doc.createElement("div");
        ring.style.cssText = `position:absolute;left:${r.left - 6}px;top:${y - 6}px;width:${r.width + 12}px;height:${r.height + 12}px;border:5px solid #2E5BFF;border-radius:10px;box-sizing:border-box`;
        layer.append(ring); setTimeout(() => ring.remove(), 2500);
      };
    };
    box.append(frame);
  }

  function heatCanvas(doc, W, H, pts) {
    const k = Math.min(0.5, 8000 / H), cv = doc.createElement("canvas"), g = cv.getContext("2d", { willReadFrequently: true });
    cv.width = Math.ceil(W * k); cv.height = Math.ceil(H * k);
    cv.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px`;
    if (!pts.length) return cv;
    const R = 34, cells = new Map();
    pts.forEach(([x, y]) => { const c = Math.round(x / R) + "," + Math.round(y / R); cells.set(c, (cells.get(c) || 0) + 1); });
    const brush = doc.createElement("canvas"), b = brush.getContext("2d"), size = R * k;
    brush.width = brush.height = Math.ceil(size * 2);
    const fade = b.createRadialGradient(size, size, 0, size, size, size);
    fade.addColorStop(0, "rgba(0,0,0,1)"); fade.addColorStop(1, "rgba(0,0,0,0)");
    b.fillStyle = fade; b.fillRect(0, 0, size * 2, size * 2);
    g.globalAlpha = Math.max(0.05, Math.min(0.6, 1.6 / Math.max(...cells.values())));
    pts.forEach(([x, y]) => g.drawImage(brush, x * k - size, y * k - size));
    // Turn density into colour: yellow, orange, red
    const img = g.getImageData(0, 0, cv.width, cv.height), px = img.data, stops = [[255, 210, 63], [245, 138, 53], [230, 59, 46]];
    for (let i = 3; i < px.length; i += 4) {
      if (!px[i]) continue;
      const t = px[i] / 255 * 2, n = Math.min(1, Math.floor(t)), f = Math.min(1, t - n);
      for (let c = 0; c < 3; c++) px[i - 3 + c] = stops[n][c] + (stops[n + 1][c] - stops[n][c]) * f;
      px[i] = Math.min(215, px[i] * 2.4);
    }
    g.putImageData(img, 0, 0);
    return cv;
  }

  /* ---------- JOURNEYS ---------- */
  function journeys(d) {
    const total = d.visits.length;
    const opened = d.visits.filter((v) => v.views.some(isCase));
    const read = opened.filter((v) => v.views.some((x) => isCase(x) && x.depth >= 75));
    const contacted = read.filter((v) => v.goals.length);
    const steps = [["Visited the site", total], ["Opened a case study", opened.length], ["Read at least three quarters of one", read.length], ["Then took a contact step", contacted.length]];
    const route = (v) => v.views.map((x) => x.path).filter((p, i, a) => p !== a[i - 1]).slice(0, 5).join("\n");
    const routes = tally(d.visits.map(route)).slice(0, 10);
    const list = (title, text, rows, empty) => `<section class="card half"><h2>${title}</h2><p>${text}</p>${table([["Page"], ["Visits", 1], ["Share", 1]], rows.map(([p, n]) => [esc(pageName(p)) + meter(n / total), num(n), pct(n, total)]), empty)}</section>`;
    $("#report").innerHTML = `<div class="grid">
      <section class="card"><h2>From visit to contact</h2><p>How many visits made it to each step. Contact steps are email, LinkedIn, résumé and the order slip.</p>
        ${total ? `<ol class="funnel">${steps.map(([t, n], i) => `<li><div><strong>${t}</strong><span>${num(n)} (${pct(n, total)})</span></div>${meter(n / total)}${i ? `<small>${num(steps[i - 1][1] - n)} stopped before this step</small>` : ""}</li>`).join("")}</ol>` : none("No visits in this period.")}
      </section>
      <section class="card"><h2>Most common routes</h2><p>The pages people saw, in order (first five).</p>
        ${table([["Route"], ["Visits", 1], ["Share", 1]], routes.map(([r, n]) => [`<ol class="route">${r.split("\n").map((p) => `<li>${esc(pageName(p))}</li>`).join("")}</ol>`, num(n), pct(n, total)]), "No visits in this period.")}
      </section>
      ${list("First page", "Where visits begin.", tally(d.visits.map((v) => v.views[0].path)).slice(0, 8), "No visits in this period.")}
      ${list("Last page", "Where visits end.", tally(d.visits.map((v) => v.views[v.views.length - 1].path)).slice(0, 8), "No visits in this period.")}
    </div>`;
  }

  /* ---------- PROBLEMS ---------- */
  function problems(d) {
    const ICON = {
      good: ["Good", '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" fill="#0E7A55"/><path d="M4.5 8.2l2.4 2.4 4.6-5" fill="none" stroke="#fff" stroke-width="2"/></svg>'],
      ok: ["Needs work", '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0l8 15H0z" fill="#FFD23F" stroke="#17151F"/><path d="M8 5v5M8 11.5v2" stroke="#17151F" stroke-width="1.8"/></svg>'],
      bad: ["Poor", '<svg viewBox="0 0 16 16" aria-hidden="true"><rect width="16" height="16" rx="3" fill="#C92F23"/><path d="M4.5 4.5l7 7m0-7l-7 7" stroke="#fff" stroke-width="2"/></svg>']
    };
    const vitals = [
      ["lcp", "Main content shows", (v) => (v / 1000).toFixed(2) + "s", 2500, 4000, "Largest Contentful Paint. Good is 2.5s or less."],
      ["inp", "Responds to a tap", (v) => Math.round(v) + "ms", 200, 500, "Interaction to Next Paint. Good is 200ms or less."],
      ["cls", "Layout jumps", (v) => v.toFixed(2), 0.1, 0.25, "Cumulative Layout Shift. Good is 0.1 or less."]
    ];
    const value = (views, k) => p75(views.map((v) => v.speed[k]).filter((x) => typeof x === "number"));
    const state = (v, a, b) => ICON[v <= a ? "good" : v <= b ? "ok" : "bad"];
    const group = (test) => tally(d.views.flatMap((v) => v.clicks.filter(test).map((c) => JSON.stringify([v.path, c.label])))).slice(0, 10).map(([k, n]) => { const [path, label] = JSON.parse(k); return [esc(label || "Unnamed item"), heatLink(path, pageName(path)), num(n)]; });
    const pages = tally(d.views.filter((v) => v.path !== "/404/").map((v) => v.path)).slice(0, 12);
    $("#report").innerHTML = `<div class="grid">
      <div class="kpis" style="grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))">${vitals.map(([k, name, f, a, b, text]) => {
        const v = value(d.views, k);
        return `<div class="kpi"><p class="kpi-label">${name}</p><p class="kpi-value">${v == null ? "–" : f(v)}</p>${v == null ? "" : `<p class="vital-state">${state(v, a, b)[1]}${state(v, a, b)[0]}</p>`}<p class="kpi-note">${text}</p></div>`;
      }).join("")}</div>
      <section class="card half"><h2>Clicks that do nothing</h2><p>Things people clicked that aren't clickable. They may look like buttons.</p>${table([["Item"], ["Page"], ["Clicks", 1]], group((c) => c.dead), "None in this period.")}</section>
      <section class="card half"><h2>Frustrated clicks</h2><p>Three or more quick clicks on the same spot.</p>${table([["Item"], ["Page"], ["Times", 1]], group((c) => c.rage), "None in this period.")}</section>
      <section class="card"><h2>Speed by page</h2><p>Three in four page views were this fast or faster.</p>
        ${table([["Page"], ["Views", 1], ...vitals.map((v) => [v[1], 1])], pages.map(([path, n]) => { const v = d.views.filter((x) => x.path === path); return [esc(pageName(path)), num(n), ...vitals.map(([k, , f, a, b]) => { const x = value(v, k); return x == null ? "–" : `${f(x)}${x > a ? ` <span class="none">(${state(x, a, b)[0].toLowerCase()})</span>` : ""}`; })]; }), "No page views in this period.")}
      </section>
      <section class="card half"><h2>Missing pages</h2><p>Addresses people tried that don't exist.</p>${table([["Address"], ["Views", 1]], tally(d.views.filter((v) => v.path === "/404/").map((v) => v.wanted || "unknown")).slice(0, 10).map(([p, n]) => [esc(p), num(n)]), "None in this period.")}</section>
      <section class="card half"><h2>Script errors</h2><p>Code problems in visitors' browsers.</p>${table([["Error"], ["Page"], ["Times", 1]], tally(d.errors.map((e) => JSON.stringify([`${e.message} (${e.file || "unknown file"}, line ${e.line || "?"})`, e.path]))).slice(0, 10).map(([k, n]) => { const [m, p] = JSON.parse(k); return [esc(m), esc(pageName(p)), num(n)]; }), "None in this period.")}</section>
    </div>`;
  }

  /* ---------- Putting it together ---------- */
  const TABS = { overview: "Overview", progress: "Progress", heatmaps: "Heatmaps", journeys: "Journeys", problems: "Problems" };
  let data = null, redraw = null, loads = 0;
  const tab = () => TABS[location.hash.slice(1)] ? location.hash.slice(1) : "overview";
  // The chosen period, and the earlier one of the same length it is compared with
  function periods() {
    const days = +$("#days").value, now = Date.now(), start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - days + 1); // whole days, including today
    const latest = new Date(start); latest.setDate(latest.getDate() - days);
    const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    const input = $("#vs-date"), custom = $("#vs").value === "date";
    input.max = iso(latest); // later than this, the two periods would overlap
    if (custom && (!input.value || input.value > input.max)) input.value = input.max;
    const was = custom ? new Date(input.value + "T00:00") : latest;
    const last = new Date(was); last.setDate(last.getDate() + days - 1);
    // Today isn't over yet, so the earlier period stops at the same time on its last day
    return { days, now, start: +start, was: +was, wasEnd: +was + (now - start), label: custom ? `${dayName(was)} to ${dayName(last)}` : `the ${days} days before` };
  }
  function render() {
    if (!data) return;
    hideTip(); redraw = null; heatRun++;
    const t = tab(), per = periods(), device = $("#device").value, { start, now } = per;
    per.first = data.first; per.whole = !!data.first && per.was >= data.first;
    $("#vs-box").hidden = t !== "overview" && t !== "progress";
    $("#vs-date-box").hidden = $("#vs-box").hidden || $("#vs").value !== "date";
    document.querySelectorAll("#tabs a").forEach((a) => { if (a.hash === "#" + t) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("#title").textContent = TABS[t];
    const d = shape(data.rows, start, now + DAY, device), prev = () => shape(data.rows, per.was, per.wasEnd, device);
    if (t === "overview") overview(d, prev(), per);
    if (t === "progress") progress(d, prev(), per);
    if (t === "heatmaps") heatmaps(d);
    if (t === "journeys") journeys(d);
    if (t === "problems") problems(d);
  }
  async function refresh() {
    const mine = ++loads, status = $("#status");
    if (data) $("#report").classList.add("busy"); else status.textContent = "Loading visits…";
    try {
      const got = await load(periods().was);
      if (mine !== loads) return;
      data = got;
      status.textContent = got.capped ? `Showing the newest ${num(MAX_ROWS)} events only. Choose a shorter period for complete numbers.` : "";
      if (!got.rows.length) status.textContent = await api("rpc/is_visit_owner", { method: "POST", body: "{}" })
        ? "No visits recorded yet. They appear here within a few seconds of someone opening the site."
        : "This login isn't on the owner list, so it can't see visits. Part 4 of DASHBOARD-GUIDE.md shows how to add it.";
      render();
    } catch (e) {
      if (mine !== loads) return;
      if (e.signIn) { keep(null); return gate("Your sign-in has expired. Sign in again."); }
      status.textContent = `Couldn't load visits. ${e.message}. Refresh to try again; if it keeps happening, check that the Supabase project isn't paused.`;
    } finally { if (mine === loads) $("#report").classList.remove("busy"); }
  }
  function ownVisits() {
    if (sample) return;
    const off = !!localStorage.getItem("visits:me");
    $("#own").innerHTML = off ? `Your own visits in this browser aren't counted. <button type="button">Count them</button>` : `Your own visits in this browser are being counted. <button type="button">Stop counting them</button>`;
    $("#own button").onclick = () => { if (off) localStorage.removeItem("visits:me"); else localStorage.setItem("visits:me", "1"); ownVisits(); };
  }
  function gate(message) {
    const inside = sample || !!session;
    $("#login").hidden = inside; $("#office").hidden = $("#tabs").hidden = !inside;
    $("#sign-out").hidden = sample || !inside; $("#sample").hidden = !sample;
    $("#login-msg").textContent = message || "";
    if (inside) { ownVisits(); refresh(); }
  }
  $("#login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, btn = $("button", f), msg = $("#login-msg");
    btn.disabled = true; msg.textContent = "";
    try {
      await auth("password", { email: f.elements.email.value.trim(), password: f.elements.password.value });
      f.reset(); localStorage.setItem("visits:me", "1"); gate();
    } catch (err) { msg.textContent = err.signIn && err.status < 500 ? "That email and password don't match. Check them and try again." : "Couldn't reach the database. Try again in a minute."; }
    btn.disabled = false;
  });
  $("#sign-out").onclick = () => { keep(null); data = null; $("#report").innerHTML = ""; gate(); };
  $("#days").onchange = $("#vs").onchange = $("#vs-date").onchange = refresh; $("#device").onchange = render;
  $("#report").addEventListener("click", (e) => { const b = e.target.closest("[data-page]"); if (b) { heat.page = b.dataset.page; location.hash = "heatmaps"; scrollTo(0, 0); } });
  addEventListener("hashchange", render);
  addEventListener("resize", () => { if (redraw) redraw(); });
  gate();
})();
