# Updating the design, step by step

The case study pages are styled by **`css/styles.css`**; the home page has its own file, **`css/home.css`** (see Step 3). The top of that file is a list of **design tokens**, like Figma variables. Change a token once and every place that uses it updates.

## Step 0: Set up your workspace (once)

1. **Open the folder in a code editor.** In GitHub Desktop: **Repository → Open in Visual Studio Code**. If you don't have VS Code yet, download it free from code.visualstudio.com.
2. **Start the preview.** In Terminal:
   ```bash
   cd "/Users/jessicalam/Dropbox/Jessica Lam/Portfolio-web/jessica-uxportfolio" && python3 -m http.server 5173
   ```
   Then open **http://localhost:5173**.
3. **Put them side by side:** editor on the left, browser on the right. Save (⌘ S), then refresh the browser (⌘ R).

> **Safety net:** every commit is a saved version. If you break something, GitHub Desktop → **Changes** → right-click a file → **Discard changes** puts it back the way it was at your last commit.

---

## Step 1: Change the colours

Open `css/styles.css`. Near the top:

```css
--bg: #0a0f1f;          /* page background: deep navy */
--surface: #111934;     /* panels, cards, the prototype stage */
--surface-2: #18223f;   /* raised items: chips, flow nodes */
--text: #e8ebf5;        /* main text */
--muted: #98a1bb;       /* secondary text */
--accent: #5b6bff;      /* links, buttons, selected states */
--signal: #ffe27a;      /* data: metrics, ticker, research quotes */
```

- Replace a hex value, save, and refresh.
- **Tip:** try palettes in Figma first, then copy the hex codes across.
- **Keep contrast accessible.** Check `--text` and `--muted` against `--bg` with a contrast checker (for example webaim.org/resources/contrastchecker). Aim for **4.5:1** or higher.
- `--accent-soft` is the accent at low opacity. If you change `--accent`, update its numbers too: `rgba(R, G, B, 0.18)` using your new colour's RGB.

**Want a light theme instead?** Swap the values: light `--bg` and `--surface`, dark `--text`. Also change `color-scheme: dark` to `light` near the top of the file.

## Step 2: Change the fonts

1. Pick fonts at **fonts.google.com** → select styles → **Get embed code** → copy the `<link href="...">` URL.
2. Replace the existing Google Fonts link in **every** HTML file: `index.html`, `404.html` and each `work/*/index.html`. Tip: VS Code's **Find in Files** (⌘ Shift F) with **Replace All** does them all at once.
3. In `styles.css`, update the font names:
   ```css
   --sans: "Your Font", "Helvetica Neue", Arial, sans-serif;
   --mono: "Your Mono Font", ui-monospace, Menlo, monospace;
   ```
   `--sans` is used for everything; `--mono` only for the "inspector" labels (numbers, tags, dimensions).

**Type sizes** are the `--t-...` tokens. `--t-hero` is the big headline. `clamp(min, preferred, max)` means it grows with the window but never goes below the minimum or above the maximum.

## Step 3: The home page ("Jessica's Design Shop")

The home page has its own look and its own two files: **`css/home.css`** (style) and **`js/home.js`** (interactions). The case study pages still use `styles.css`, so Steps 1 and 2 change those pages, and this step changes the home page.

**Colours and fonts:** the tokens are at the top of `css/home.css`:

```css
--ink: #17151F;      /* every outline and most text */
--tile: #BFE3D0;     /* mint wall tiles, the page background */
--green: #0E7A55;    /* shop sign and vending machine */
--red: #E63B2E;      /* main buttons */
--yellow: #FFD23F;   /* stickers, ID card, highlights */
--blue: #2E5BFF;     /* focus outlines, the round sticker */
```

The fonts are **Dela Gothic One** (headings) and **Bricolage Grotesque** (everything else). Change them the same way as Step 2, in `index.html` and in `--display` / `--body`.

**What each part is, and where to change it:**

| Part | What it does | Where to change it |
|---|---|---|
| Shop sign | Name and "Open since 2017" | `<div class="signboard">` in `index.html` |
| Roller shutter | Covers the hero until someone clicks or pulls it up | To remove it, delete `<div class="shutter" …>…</div>` from `index.html` |
| Stickers | Draggable labels in the hero | Edit the `<div class="sticker" …>` lines in `index.html`. `--x`/`--y` set the position, `--r` the tilt |
| Staff ID card | Swings when you hover over it | `<div class="badge" …>` in `index.html`. Swap the logo for a photo by changing the `<img src>` |
| Vending machine | Your case studies, with codes A1, A2… | Automatic from `js/data.js`. The order in that file sets the codes. Filter buttons: `const filters` in `js/home.js` |
| Queue tickets | "How I work" | `process` in `js/data.js` |
| Pinboard | Branding prints, draggable | `branding` in `js/data.js` |
| Receipt | About me and tools | `about` and `tools` in `js/data.js` |

**Motion:** if someone has turned on "Reduce motion" on their computer, the shutter starts open and nothing animates. Test it on a Mac: System Settings → Accessibility → Display → **Reduce motion**.

## Step 4: Change layout and spacing

- `--wrap: 1180px` is the maximum content width.
- `--gap` is the space between columns.
- `--radius-s` (small) and `--radius-l` (large) are the corner radiuses.
- Section padding is the `padding-block` on `.work, .process, .branding, .about`.

## Step 5: Check it, then publish

1. **Check mobile:** in Chrome, right-click → **Inspect** → click the phone/tablet icon (top-left of the panel), then choose iPhone.
2. **Check keyboard use:** press Tab through the page. Every link and button should show a yellow focus outline.
3. **Publish:** GitHub Desktop → write a summary ("Try lighter accent colour") → **Commit to main** → **Push origin**. Vercel updates the live site in about 30 seconds.

**Trying a big change?** Make a branch first (**Current Branch → New Branch**, for example `light-theme`) and push it. Vercel gives that branch its own preview link, which you can share for feedback before merging.
