/* Saves the words from js/data.js into the pages themselves, so search engines can read them
   without running any scripts. Also updates each case study's title and description.
   Run after changing js/data.js:  node build.js   (then commit and push as usual) */
const fs = require("fs"), path = require("path");
global.window = {};
require("./js/data.js");
require("./js/pages.js");
const { SITE, PROJECTS, Pages } = window;
const attr = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" }[c]));

// Replaces one piece of a page, and stops with a clear message if that piece is missing
function put(html, find, value, file) {
  if (!find.test(html)) throw new Error(`${file}: couldn't find ${find}`);
  return html.replace(find, (_, before, after) => before + value + after);
}
const inside = (tag, id) => new RegExp(`(<${tag}\\b[^>]*\\bid="${id}"[^>]*>)[\\s\\S]*?(</${tag}>)`);
const meta = (key) => new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(">)`);

function edit(file, steps) {
  const full = path.join(__dirname, file), old = fs.readFileSync(full, "utf8");
  const html = steps.reduce((h, [find, value]) => put(h, find, value, file), old);
  if (html !== old) fs.writeFileSync(full, html);
  console.log(html === old ? "  same    " : "  updated ", file);
}

for (const p of PROJECTS) {
  if (p.locked) continue; // private: nothing from it goes into the page
  const title = attr(Pages.title(p)), about = attr(p.summary);
  edit(`work/${p.slug}/index.html`, [
    [/(<title>)[^<]*(<\/title>)/, title],
    [meta("description"), about],
    [meta("og:title"), title],
    [meta("og:description"), about],
    [inside("header", "site-header"), Pages.header("case")],
    [inside("main", "main"), Pages.caseStudy(p)],
    [inside("footer", "site-footer"), Pages.footer()]
  ]);
}

edit("resume/index.html", [
  [inside("header", "site-header"), Pages.header("resume")],
  [inside("footer", "site-footer"), Pages.footer()]
]);

edit("index.html", [
  [inside("p", "hero-intro"), SITE.heroIntro],
  [inside("h2", "special-h"), attr(SITE.special.title)],
  [inside("p", "special-intro"), attr(SITE.special.intro)],
  [inside("ul", "special-rows"), Pages.specialRows()],
  [inside("div", "about-body"), SITE.about],
  [inside("ul", "tools"), Pages.tools()]
]);
