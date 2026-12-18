# Updating the design, step by step

The whole site uses one look, "Jess's Design Shop": mint tiles, thick black outlines, hard sticker shadows and bright shop colours. It lives in two files: **`css/home.css`** for the home page and **`css/styles.css`** for the case study pages. The top of each file is a list of **design tokens**, like Figma variables. Change a token once and every place that uses it updates. **Use the same colour values in both files** so the pages keep matching.

## Step 0: Set up your workspace (once)

1. **Open the folder in a code editor.** In GitHub Desktop: **Repository → Open in Visual Studio Code**. If you don't have VS Code yet, download it free from code.visualstudio.com.
2. **Start the preview.** In Terminal:
   ```bash
   cd "/Users/jessicalam/Dropbox/Jessica Lam/Portfolio-web/jessica-uxportfolio" && python3 preview.py
   ```
   Then open **http://localhost:5173**.
3. **Put them side by side:** editor on the left, browser on the right. Save (⌘ S), then refresh the browser (⌘ R).

> **Safety net:** every commit is a saved version. If you break something, GitHub Desktop → **Changes** → right-click a file → **Discard changes** puts it back the way it was at your last commit.

---

## Step 1: Change the colours

Open `css/styles.css` (case studies) and `css/home.css` (home page). Near the top of each:

```css
--ink: #17151F;      /* every outline and most text */
--tile: #BFE3D0;     /* mint wall tiles, the page background */
--tile-line: #A6D3BD;/* the lines between the tiles */
--green: #0E7A55;    /* shop sign, vending machine, the prototype frame */
--red: #E63B2E;      /* main buttons, "Next project" */
--yellow: #FFD23F;   /* stickers, results, research quotes */
--blue: #2E5BFF;     /* link underlines and keyboard focus */
--paper: #FFFFFF;    /* the white sheets and cards */
```

- Replace a hex value, save, and refresh. Change it in **both** files.
- **Tip:** try palettes in Figma first, then copy the hex codes across.
- **Keep contrast accessible.** Check `--ink` against `--tile`, `--yellow` and `--paper` with a contrast checker (for example webaim.org/resources/contrastchecker). Aim for **4.5:1** or higher. `--muted` (case studies only) is the grey for small labels; check it against white too.
- **Outlines and shadows** are tokens as well: `--line` is the 3px black outline, `--pop` the hard shadow. Make `--line` 2px for a lighter feel, or set `--pop` to `none` to drop the shadows.

## Step 2: Change the fonts

The fonts are **Dela Gothic One** for headings and **Bricolage Grotesque** for everything else.

1. Pick fonts at **fonts.google.com** → select styles → **Get embed code** → copy the `<link href="...">` URL.
2. Replace the existing Google Fonts link in **every** HTML file: `index.html`, `404.html` and each `work/*/index.html`. Tip: VS Code's **Find in Files** (⌘ Shift F) with **Replace All** does them all at once.
3. In both CSS files, update the font names:
   ```css
   --display: "Your Heading Font", "Arial Black", sans-serif;
   --body: "Your Body Font", "Helvetica Neue", Arial, sans-serif;
   ```

**Type sizes** on case study pages are the `--t-...` tokens in `styles.css`. Where you see `clamp(min, preferred, max)`, the size grows with the window but never goes below the minimum or above the maximum.

## Step 3: The home page ("Jess's Design Shop")

The home page's style is in **`css/home.css`** and its interactions in **`js/home.js`**.

**What each part is, and where to change it:**

| Part | What it does | Where to change it |
|---|---|---|
| Top bar | Plain links on a white bar with a striped shop awning along the bottom. The section you're in gets a red underline | Links: `<nav class="topbar">` in `index.html` (case study pages: `chrome()` in `js/site.js`). Style: "shop awning" in **both** CSS files. `--awning` sets how deep the awning hangs; the stripe colours are inside the SVG there, so change them by hand if you change `--red` |
| Shop sign | Name and "Open since 2016" | `<div class="signboard">` in `index.html` |
| Roller shutter | Covers the hero until someone clicks or pulls it up | To remove it, delete `<div class="shutter" …>…</div>` from `index.html` |
| Stickers | Draggable labels in the hero | Edit the `<div class="sticker" …>` lines in `index.html`. `--x`/`--y` set the position, `--r` the tilt |
| Staff ID card | Sways a little when you hover over it, and stays still while the face is pinched | `<div class="badge" …>` in `index.html`. The portrait is `images/profile/jessica-portrait.svg`; swap it by changing the `<img src>` (the original photo is `images/profile/jessica.jpg`). Dragging the face stretches it and shows `jessica-pinch-left.svg` or `jessica-pinch-right.svg`, the winks for each side |
| Vending machine | Your case studies, with codes A1, A2… | Automatic from `js/data.js`. The order in that file sets the codes. Filter buttons: `const filters` in `js/home.js` |
| Scattered items | Coins, snacks, tickets, pins and letters lying on the tiles between sections. Each one moves only when you hover over it (or tap it on a phone); coins flip to their other side | The lists at the top of `js/scatter.js` set which item goes where, its tilt and its size. Style and movement: "Scattered bits" in `css/home.css` |
| Queue tickets | "How I work" | `process` in `js/data.js` |
| Pinboard | Branding prints, draggable | `branding` in `js/data.js` |
| Receipt | About me and tools | `about` and `tools` in `js/data.js` |
| Order slip and bell | The contact form. Ringing the bell sends it: the bell is pale until the slip is ready, then yellow. "Order up!" is stamped only once the message is delivered | Words: `<form class="slip" …>` in `index.html`, and the messages under "Order slip" in `js/home.js`. Sounds: `bellSound` in `js/home.js`. Style: "Order slip" in `css/home.css` |

**Motion:** if someone has turned on "Reduce motion" on their computer, the shutter starts open and nothing animates. Test it on a Mac: System Settings → Accessibility → Display → **Reduce motion**.

## Step 4: Change layout and spacing

- `--wrap: 1180px` is the maximum content width.
- `--gap` is the space between columns.
- `--radius` (case studies) sets the corner rounding of cards and panels.
- Space between home page sections is the `padding-block` on `main > section` in `home.css`.

## Step 5: Check it, then publish

1. **Check mobile:** in Chrome, right-click → **Inspect** → click the phone/tablet icon (top-left of the panel), then choose iPhone.
2. **Check keyboard use:** press Tab through the page. Every link and button should show a blue focus outline.
3. **Publish:** GitHub Desktop → write a summary ("Try lighter accent colour") → **Commit to main** → **Push origin**. Vercel updates the live site in about 30 seconds.

**Trying a big change?** Make a branch first (**Current Branch → New Branch**, for example `light-theme`) and push it. Vercel gives that branch its own preview link, which you can share for feedback before merging.
