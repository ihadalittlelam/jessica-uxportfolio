# Putting your portfolio online: GitHub + Vercel + your domain

This takes about an hour the first time. After that, publishing a change takes about a minute.

**What each piece does**

| Piece | What it does | Analogy |
|---|---|---|
| **This folder** | Your website's files (HTML, CSS, JS, images) | The Figma file |
| **GitHub** | Stores every saved version of those files online | Version history, in the cloud |
| **Vercel** | Turns the files on GitHub into a live website, and republishes whenever GitHub changes | Figma's "Publish" button |
| **Your domain** | The address people type | Your name on the door |

The loop you'll use forever: **edit files → preview locally → commit and push to GitHub → Vercel updates the live site automatically.**

---

## Part 0: Look at the site on your own computer

You need to be able to see changes before anyone else does.

1. Open the **Terminal** app (press ⌘ Space and type "Terminal").
2. Paste this and press Return:
   ```bash
   cd "/Users/jessicalam/Dropbox/Jessica Lam/Portfolio-web/jessica-uxportfolio" && python3 preview.py
   ```
3. Open **http://localhost:5173** in your browser. That's your site.
4. Leave Terminal open while you work. To stop the preview, click into Terminal and press **Ctrl C**.

After editing a file, save it and refresh the browser.

> Your résumé lives in two places: the page people read online (**resume/index.html**) and the PDF they download (**resume.pdf**). When you change one, change the other too.

---

## Part 1: Put the files on GitHub

### 1.1 Create a GitHub account
Go to **github.com** → **Sign up**. Use your design email. Pick a username you're happy for recruiters to see (for example `jessicalamdesign`).

### 1.2 Install GitHub Desktop
A Git app with buttons instead of commands. Download it from **desktop.github.com**, open it, and sign in with your GitHub account.

### 1.3 Turn this folder into a repository

> **Already made the repo on github.com and cloned it?** Then GitHub Desktop created a new, empty folder, and your site files have to go *inside* that folder. (That's how this site ended up in `Portfolio-web/jessica-uxportfolio`.) Skip to 1.4.

A *repository* ("repo") is a folder that Git keeps a history of.

1. In GitHub Desktop: **File → Add Local Repository…**
2. Choose the folder that holds `index.html`.
3. It will say "This directory does not appear to be a Git repository". Click **create a repository**.
4. Name: `portfolio`. Leave **Git ignore** as None (one is already included). Click **Create Repository**.

### 1.4 Make your first commit
A *commit* is a saved snapshot with a note about what changed.

1. On the left you'll see every file listed as new.
2. Bottom left, in **Summary**, type: `First version of portfolio site`
3. Click **Commit to main**.

### 1.5 Publish to GitHub
1. Click **Publish repository** (top bar).
2. Leave **Keep this code private** ticked if you like. Vercel works either way.
3. Click **Publish repository**. Your files are now on github.com.

> **Dropbox note:** this folder is in Dropbox. That works, but if Dropbox ever creates "conflicted copy" files inside the `.git` folder, GitHub Desktop can get confused. If that happens, move the folder out of Dropbox (for example to `~/Sites/portfolio`) and add it to GitHub Desktop again. GitHub is now your backup anyway.

---

## Part 2: Publish with Vercel

1. Go to **vercel.com** → **Sign Up** → choose **Continue with GitHub**. The Hobby plan is free and enough for a portfolio.
2. On the dashboard, click **Add New… → Project**.
3. Find your `portfolio` repo and click **Import**. If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to it.
4. On the configure screen:
   - **Framework Preset:** `Other`
   - **Root Directory:** leave as `./`
   - **Build and Output Settings:** leave everything empty. This site has no build step.
5. Click **Deploy**. After about 30 seconds you'll get a link like `portfolio-xxxx.vercel.app`. Open it: your site is live.

From now on, **every push to GitHub redeploys the site automatically.**

---

## Part 3: Connect your domain (Cloudflare)

Your domain is registered with Cloudflare, so its DNS records live there too. DNS is the internet's address book: you're adding two entries that say "this domain lives at Vercel". Below, replace `jessica.design` with your real domain.

### 3.1 Add the domain in Vercel
1. In Vercel, open your project → **Settings → Domains**.
2. Type `jessica.design` and click **Add**. Choose the recommended option: add both `jessica.design` and `www.jessica.design`, with one redirecting to the other.
3. Vercel will show **"Invalid Configuration"** and list the records it needs. Keep this tab open. Typically:
   - **A** record, name `@`, value like `76.76.21.21`
   - **CNAME** record, name `www`, value like `cname.vercel-dns.com`

   **Use the exact values Vercel shows you**, since they can differ per project.

### 3.2 Add the records in Cloudflare
1. Log in at **dash.cloudflare.com** and click your domain.
2. In the left menu, open **DNS → Records**.
3. **Clear the way:** if there's already an **A**, **AAAA** or **CNAME** record named `@` (or shown as just your domain) or `www`, delete it (⋯ or **Edit → Delete**). Two records with the same name would fight. Leave **MX** and **TXT** records alone: those are for email.
4. Click **Add record** and fill in:

   | Type | Name | Content | Proxy status | TTL |
   |---|---|---|---|---|
   | `A` | `@` | `76.76.21.21` (Vercel's value) | **DNS only** (grey cloud) | Auto |

   Click **Save**.
5. Click **Add record** again:

   | Type | Name | Target | Proxy status | TTL |
   |---|---|---|---|---|
   | `CNAME` | `www` | `cname.vercel-dns.com` (Vercel's value) | **DNS only** (grey cloud) | Auto |

   Click **Save**.

> **The one Cloudflare gotcha: turn the orange cloud grey.** Cloudflare's "Proxied" setting (orange cloud) puts Cloudflare in front of Vercel. That often stops Vercel from creating your HTTPS certificate, or causes "too many redirects" errors. Click the cloud so it turns grey and says **DNS only**. Vercel already provides speed and security, so you lose nothing.

### 3.3 Wait, then check
Cloudflare is fast, usually a few minutes. Back in Vercel's **Domains** page, the domain turns green ("Valid Configuration") and Vercel sets up HTTPS automatically. Then visit **https://jessica.design**.

### 3.4 Your old domain (jessicalam-art.com)
That one is still on Squarespace. Redirect it, so its years of history with Google pass to the new site:

1. In Vercel's Domains, add `jessicalam-art.com` and `www.jessicalam-art.com`. Set both to **redirect** to `www.jessica.design`, and choose a **permanent** redirect (308 or 301).
2. In Squarespace → Domains → jessicalam-art.com → DNS, delete the "Squarespace Defaults" preset, then add the records Vercel shows under Custom Records.
3. Open `jessicalam-art.com/kollabo` to check. It should land on the Kollabo case study here; the redirects in `vercel.json` match up the old addresses.
4. In [Google Search Console](https://search.google.com/search-console), verify both domains with the same Google account. Submit `sitemap.xml` for `jessica.design`, then open the old domain's **Settings → Change of address**.

You can cancel the Squarespace *website plan* once the redirect works. **Keep renewing the domain itself** (it expires on 5 April 2027). Without it the redirects stop, and someone else could buy the name.

---

## Part 4: Your everyday workflow

1. Edit a file (usually `js/data.js`; see **CONTENT-GUIDE.md**).
2. Preview at http://localhost:5173 and refresh.
3. In GitHub Desktop, write a short summary ("Update Kollabo results") → **Commit to main** → **Push origin**.
4. About 30 seconds later, the live site is updated.

**Want to try something without touching the live site?** In GitHub Desktop, use **Current Branch → New Branch**, then commit and publish that branch. Vercel creates a separate *preview link* for it (you'll find it in the Vercel dashboard). Merge it into `main` when you're happy.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Changes aren't showing locally | Hard refresh: ⌘ Shift R |
| Changes aren't showing live | Check the push worked in GitHub Desktop, then check the **Deployments** tab in Vercel for an error |
| A page is blank | Usually a typo in `js/data.js`, such as a missing comma or quote. In the browser, right-click → Inspect → **Console** shows the line number |
| Domain doesn't load, or shows an old page | DNS hasn't updated yet. Wait, or recheck the records in 3.2 |
| "Too many redirects", or an HTTPS/certificate error | In Cloudflare, set both records to **DNS only** (grey cloud) |
| "Address already in use" when starting the preview | A preview is already running. Use it, or run `python3 preview.py 5174` and open http://localhost:5174 |
