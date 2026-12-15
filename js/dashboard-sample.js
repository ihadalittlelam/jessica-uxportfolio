/* =========================================================================
   SAMPLE DATA for /dashboard/, used until tracking is connected (or any time
   with /dashboard/?sample). Invented visits in the same shape js/visits.js sends.
   ========================================================================= */
window.sampleVisits = function () {
  let seed = 510;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const pick = (list) => { let n = rnd() * list.reduce((a, x) => a + x[1], 0); for (const x of list) if ((n -= x[1]) <= 0) return x[0]; return list[0][0]; };
  const slugs = window.PROJECTS.filter((p) => !p.hidden);
  const out = [], day = 864e5, now = Date.now();
  let id = 0;
  for (let d = 180; d >= 0; d--) {
    const weekday = new Date(now - d * day).getDay();
    const count = Math.round((weekday % 6 ? 11 : 5) * (1.25 - d / 360) * (0.7 + rnd() * 0.6));
    const late = d < 28; // the newest four weeks behave a little differently, so Progress has something to show
    for (let v = 0; v < count; v++) {
      const small = rnd() < 0.42, visit = "s" + ++id, vw = small ? 390 : 1440;
      let at = now - d * day - rnd() * day * 0.6;
      const row = (view, type, path, data) => out.push({ id: out.length, at: new Date(at).toISOString(), visit, view, type, path, small, vw, data });
      const from = pick([["", 40], ["www.linkedin.com", 34], ["www.google.com", 15], ["github.com", 6], ["www.behance.net", 5]]);
      const open = (path, first, secs, depth, zones, clicks) => {
        const view = visit + "-" + ++id;
        row(view, "view", path, { from: first ? from : "", campaign: "" });
        clicks.forEach(([el, label, zone, x = 0.2 + rnd() * 0.6, y = 0.25 + rnd() * 0.5, extra]) => { at += 2500; row(view, "click", path, { el, label, zone, x, y, ...extra }); });
        at += secs * 1000;
        row(view, "leave", path, { secs, depth, zones, speed: { lcp: Math.round((small ? 1900 : 1100) + rnd() * (late ? 1300 : 1900)), inp: Math.round(60 + rnd() * rnd() * 400), cls: Math.round(rnd() * rnd() * 160) / 1000 } });
      };
      const homeFirst = rnd() < 0.8;
      let left = homeFirst ? pick([[0, 50], [1, 30], [2, 14], [3, 6]]) : 1 + (rnd() < 0.25 ? 1 : 0);
      if (homeFirst) {
        const reach = Math.min(100, (left ? 35 + rnd() * 65 : 12 + rnd() * rnd() * 88) * (late ? 1.3 : 1)), clicks = [];
        if (rnd() < 0.6) clicks.push(["#shutter-btn", "Pull up to open", ".shopfront"]);
        if (rnd() < 0.22) clicks.push([`main > section:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > div:nth-of-type(${3 + Math.floor(rnd() * 4)})`, "Sticker", ".shopfront"]);
        if (rnd() < 0.2) clicks.push(["#face > canvas", "Portrait", ".shopfront", 0.3 + rnd() * 0.4, 0.5 + rnd() * 0.3]);
        for (let k = 0; k < Math.max(left, rnd() < 0.3 ? 1 : 0); k++) {
          const n = pick(slugs.map((p, i) => [i, 10 - i]));
          clicks.push([`#slots > li:nth-of-type(${n + 1}) > button`, slugs[n].title, "#work"]);
        }
        if (reach > 30 && rnd() < 0.16) clicks.push(["main > section:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(2) > div:nth-of-type(3)", "Coin slot", "#work", 0.3 + rnd() * 0.4, 0.3 + rnd() * 0.4, { dead: true, ...(rnd() < 0.3 ? { rage: true } : {}) }]);
        if (reach > 60 && rnd() < 0.35) clicks.push(["#take-ticket", "Take the next ticket", "#process"], ["#take-ticket", "Take the next ticket", "#process"]);
        if (reach > 75 && rnd() < 0.3) clicks.push([`#wall-board > figure:nth-of-type(${1 + Math.floor(rnd() * 8)})`, "Print", "#branding"]);
        if (reach > 85 && rnd() < 0.3) clicks.push(["#ring-to-send", "Ring to send", "#about"]);
        const z = {}, s = (key, from, secs) => { if (reach > from) z[key] = Math.round(2 + rnd() * secs); };
        s(".shopfront", 0, 14); s("#work", 18, 30); s("#special", 36, 16); s("#process", 52, 20); s("#branding", 68, 9); s("#about", 82, 22);
        open("/", true, Object.values(z).reduce((a, b) => a + b, 0), Math.round(reach), z, clicks);
        if (reach > 80 && rnd() < 0.16) row(visit + "-g", "goal", "/", { name: pick([["email", 4], ["linkedin", 4], ["resume", 5], ["slip", 2]]) });
      }
      for (let k = 0; k < left; k++) {
        const p = pick(slugs.map((x, i) => [x, 10 - i])), depth = 20 + Math.pow(rnd(), 0.8) * (late ? 66 : 80), z = { ".cs-head": Math.round(4 + rnd() * 8), ".cs-cover": Math.round(2 + rnd() * 5) };
        if (depth > 24) z[".cs-outcomes"] = Math.round(2 + rnd() * 7);
        if (depth > 27) z[".cs-owned"] = Math.round(3 + rnd() * 10);
        if (!p.sections) continue;
        p.sections.forEach((x, i) => { if (depth > 25 + (i / p.sections.length) * 65) z["#" + x.id] = Math.round(3 + rnd() * 25); });
        const clicks = [];
        if (rnd() < 0.4) clicks.push(["#main > div:nth-of-type(1) > button", "Enlarge cover", ".cs-cover"]);
        if (rnd() < 0.3 && p.sections.length > 2) clicks.push([`#main > div:nth-of-type(2) > nav > ol > li:nth-of-type(${1 + Math.floor(rnd() * p.sections.length)}) > a`, "Contents link", ""]);
        if (p.metrics && p.metrics.length && rnd() < 0.14) clicks.push(["#main > section:nth-of-type(1) > div > div:nth-of-type(1)", "First outcome number", ".cs-outcomes", undefined, undefined, { dead: true }]);
        if (depth > 88 && k < left - 1) clicks.push(["#main > nav > a", "Next project", ".cs-next"]);
        open("/work/" + p.slug + "/", !homeFirst && k === 0, Object.values(z).reduce((a, b) => a + b, 0), Math.round(depth), z, clicks);
        if (rnd() < 0.05) row(visit + "-g" + k, "goal", "/work/" + p.slug + "/", { name: pick([["email", 3], ["linkedin", 4], ["resume", 5]]) });
      }
      if (rnd() < 0.008) { const view = visit + "-404"; row(view, "view", "/404/", { from, wanted: "/old-portfolio/" }); row(view, "leave", "/404/", { secs: 4, speed: {} }); }
    }
  }
  return out;
};
