# Editing your portfolio

## Where things live

```
index.html            Home page layout (you rarely touch this)
work/<project>/       One folder per case study. Each holds the same small index.html
404.html              "Page not found"
css/home.css          The home page's look (the "Design Shop")
css/styles.css        Case study pages: colours, fonts, spacing. Tokens at the top
js/data.js            ★ ALL YOUR WORDS: bio, case studies, metrics, images, user flows
js/prototype.js       ★ Clickable prototypes: screens and hotspots
js/home.js            How the home page behaves (no need to edit)
js/links.js           Keeps # out of page addresses (no need to edit)
js/pages.js           The page templates, shared by the browser and build.js (no need to edit)
js/site.js            How the case study pages behave (no need to edit)
images/projects/...   Case study images, one folder per project
images/branding/      Branding and print work
sitemap.xml           The list of pages Google should know about
robots.txt            Points search engines to sitemap.xml
build.js              Saves your words into the pages so Google can read them. Run it after editing data.js
preview.py            Shows the site on your own computer
vercel.json           Hosting settings, section addresses like /process/, and redirects from your old Squarespace URLs
.image-sources.txt    Which Squarespace image each file came from
```

## Change some words
Open `js/data.js`, find the text, edit it, save, refresh. Text in `backticks` can include `<strong>bold</strong>` and links.

**Then run the build**, from the `jessica-uxportfolio` folder, and commit and push as usual:
```bash
node build.js
```
This saves your words into each page, with its title and description, so search engines can read them without running any scripts. If you forget, visitors still see your latest words, but some search tools read the old ones.

### Titles for Google
`seoTitle` in a project is the title shown in the browser tab and in Google, followed by your name. Keep it under about 45 characters and say what the project is, for example "Decathlon gift card wallet: app UX case study". The heading on the page still uses `title`.

## Add a new case study
1. Put images in a new folder, for example `images/projects/new-thing/01.png`, `02.png` and so on.
2. In `js/data.js`, copy a whole project block (from `{` to `},`) and paste it where you want it in the list. The order in the file is the order on the home page.
3. Change `slug` to something like `new-thing`. That becomes the page address `/work/new-thing/`.
4. Duplicate any folder inside `work/` (for example `work/kollabo`) and rename the copy to the same slug. Open its `index.html` and change the address lines (`canonical` and `og:url`) and the image lines to match the new project.
5. Update the text, `img("new-thing", 1, "png", "Alt text")` image calls, metrics and flow.
6. Add the new address to `sitemap.xml`, so Google finds it.
7. Run `node build.js`. It fills in the title, description and text.

If you later change a project's cover in `data.js`, change the image lines in its `index.html` too.

### What I owned
`owned` is a list of three short texts, always in this order: how you **took the initiative**, how you **studied the evidence**, and how you **made the decision**. They appear in the green panel near the top of a case study. Only write what you can talk through in an interview.

### Hide a case study from the home page
Add `hidden: true,` under its `slug` in `js/data.js`. It leaves the vending machine and the "Next project" links, but its own link still works, so you can send it to someone. Delete that line to bring it back.

### Metrics
```js
{ value: 2.93, from: 1.49, suffix: "%", decimals: 2, label: "storefront conversion, up from 1.49%" }
```
`from` is optional: the number counts up from there when it scrolls into view. Put the context in `label` so the number makes sense on its own.

### Diagrams made of text
A section can have an `extra` block of HTML, which appears full width under its text.

### Password-protected case study
`decathlon-membership` is locked. `data.js` only holds its public teaser (title, summary, cover). The real case study is encrypted in `work/decathlon-membership/locked.json`, and the readable version is **outside this folder** so it never reaches GitHub:

`Portfolio-web/private-case-studies/decathlon-membership/`
- `content.js`: the words. Edit these.
- `password.txt`: the password. Change it here if you need a new one.
- `lock.js`: run this after changing either file, then commit and push as usual:
  ```bash
  node "/Users/jessicalam/Dropbox/Jessica Lam/Portfolio-web/private-case-studies/decathlon-membership/lock.js"
  ```

Never paste the case study's text into `data.js`, because everything in that file is public.

### User flow
`columns` lists the steps left to right. Several steps in one column means a branch. `edges` connects steps by `id`. Add `isNew: true` to highlight steps your redesign introduced.

---

## Turn your Figma screens into a clickable prototype

You don't need separate files for each screen. A prototype cuts each screen out of **one exported board**.

1. **In Figma**, put your screens side by side in one frame and export it as PNG at 1x or 2x. Save it as, for example, `images/projects/marketplace/proto.png`.
2. **Find its size:** in Finder, select the file and press ⌘ I (look under More Info → Dimensions).
3. **Find each screen's crop:** in Figma, select a screen. Its X, Y, W and H relative to the exported frame are the crop. If you exported at 2x, multiply them by 2.
4. **In `js/prototype.js`**, copy the `giftcard` block, rename it (for example `marketplace`), and fill in `image`, `imageSize`, `start` and the `screens` with their `crop`. Start with empty `hotspots: []`.
5. **In `js/data.js`**, add `prototype: "marketplace",` to the project, and add a section with `prototype: true` where the phone should appear:
   ```js
   { id: "prototype", title: "Try the prototype", prototype: true, body: `<p>…</p>` },
   ```
6. **Draw hotspots visually:** open the case study with `?edit` at the end of the address, for example
   `http://localhost:5173/work/decathlon-marketplace/?edit`
   Drag a box over anything tappable. The code for that hotspot is copied to your clipboard. Paste it into that screen's `hotspots`, then change `SCREEN_ID` to where it should go and write a label ("Open the cart"). The label is what screen-reader users hear.
7. Remove `?edit` and click through it.

**Tips**
- `to: "back"` returns to the previous screen.
- `scroll: "bottom"` opens a tall screen scrolled to the end, which is useful for toasts and sticky footers.
- `states` adds buttons under the phone for jumping to edge cases. Recruiters love seeing empty and error states.
- `flowMap` links user-flow steps to screens, so clicking a step in the diagram opens that screen.
- Screens can come from **different images**: give a screen its own `image` and `imageSize`.
- **Before/after (A/B) toggle:** give two screens `pair` (pointing at each other) and `version: "before"` / `"after"`. A "Show the original / Show my redesign" button appears under the phone. The Marketplace prototype is the example to copy.

**Prototypes still in Adobe XD:** Italian Tomato and Kollabo link to their XD prototypes with buttons. Adobe has stopped developing XD, so those links may stop working one day. Recreating them in Figma, or with the method above, protects them.

---

## UX writing guide for your case studies

The copy in `data.js` follows these rules. Keep using them as you add work.

1. **Lead with the outcome.** Hiring managers skim. The summary line states the problem and the result in two sentences: "Shoppers couldn't tell X. I made Y visible, and conversion nearly doubled."
2. **One idea per paragraph, at most 3 sentences.** If a paragraph needs a fourth sentence, it's two paragraphs.
3. **"I" for your decisions, "we" for team results.** "I ran the affinity map." "We ran a 50/50 A/B test." Be clear about what was yours.
4. **Numbers with context.** Not "+180%", but "+180% gift cards used". Say what changed, compared with what, and over what period.
5. **Show the honest results too.** The shipping test didn't move its main metric, and the page says so, then explains why it still launched. That shows judgment, and it reads as more credible than a page where every test won.
6. **Name things like users do.** "Gift Cards Wallet", not "stored value instrument module".
7. **Use the user's words in research.** The yellow sticky notes are for real quotes. The ones in there now paraphrase what each case study describes, so **replace them with verbatim quotes from your interviews or reviews** where you have them.
8. **Sentence case for everything.** Buttons say what they do: "Email me", "Open the app prototype".
9. **Alt text describes the image's job.** "Mid-fi product page with seller terms", not "image 14".
10. **End with a reflection:** what you'd do next time. It shows you keep learning.

### Case study structure
**Problem → Research → User flow → (Prototype) → Design → Results.** The outcome numbers sit at the top as well, for skimmers.
