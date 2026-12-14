# Putting your portfolio online: GitHub + Vercel + your domain

This takes about an hour the first time. After that, publishing a change takes about a minute.

**What each piece does**

| Piece | What it does | Analogy |
|---|---|---|
| **This folder** | Your website's files (HTML, CSS, JS, images) | The Figma file |
| **GitHub** | Stores every saved version of those files online | Version history, in the cloud |
| **Vercel** | Turns the files on GitHub into a live website, and republishes whenever GitHub changes | Figma's "Publish" button |
| **Your domain** (jessicalam-art.com) | The address people type | Your name on the door |

The loop you'll use forever: **edit files → preview locally → commit and push to GitHub → Vercel updates the live site automatically.**

---

## Part 0: Look at the site on your own computer

You need to be able to see changes before anyone else does.

1. Open the **Terminal** app (press ⌘ Space and type "Terminal").
2. Paste this and press Return:
   ```bash
   cd "/Users/jessicalam/Dropbox/Jessica Lam/Portfolio-web/jessica-uxportfolio" && python3 -m http.server 5173
   ```
3. Open **http://localhost:5173** in your browser. That's your site.
4. Leave Terminal open while you work. To stop the preview, click into Terminal and press **Ctrl C**.

After editing a file, save it and refresh the browser.

> Before going live, add your résumé: put the PDF in this folder and name it **resume.pdf**. The "Résumé" links point to it.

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

## Part 3: Point jessicalam-art.com at Vercel

Your domain is probably registered through Squarespace (Squarespace Domains also took over Google Domains). The domain and the Squarespace *website plan* are separate: you'll keep the domain and point it somewhere new.

### 3.1 Add the domain in Vercel
1. In Vercel, open your project → **Settings → Domains**.
2. Type `jessicalam-art.com` and click **Add**. Choose the recommended option: add both `jessicalam-art.com` and `www.jessicalam-art.com`, with one redirecting to the other.
3. Vercel will show **"Invalid Configuration"** and list DNS records to add. Keep this tab open. Typically:
   - an **A** record for `@` with a value like `76.76.21.21`
   - a **CNAME** record for `www` with a value like `cname.vercel-dns.com`

   **Use the exact values Vercel shows you**, since they can differ per project.

### 3.2 Change the DNS records in Squarespace
1. Log in to **squarespace.com** → **Domains** (or account dashboard → Domains) → click **jessicalam-art.com**.
2. Open **DNS** (sometimes called **DNS Settings**).
3. Find the **Squarespace Defaults** preset (the records pointing to your Squarespace site) and **delete** it. Leave any email records (MX, or TXT records for Google Workspace and similar) alone.
4. Under **Custom Records**, add what Vercel gave you:
   - Host `@`, Type `A`, Data `76.76.21.21` (or Vercel's value)
   - Host `www`, Type `CNAME`, Data `cname.vercel-dns.com` (or Vercel's value)
5. Save.

### 3.3 Wait, then check
DNS changes can take from a few minutes to a few hours. Vercel's Domains page turns green ("Valid Configuration") and sets up HTTPS for you. Then visit **https://jessicalam-art.com**.

### 3.4 Wrap up Squarespace
Once the new site has worked for a few days:
- In Squarespace, **cancel the website plan only**, not the domain. Make sure the **domain stays on auto-renew**.
- Your old page addresses (for example `/decathlon-marketplace`) already redirect to the new pages. That's set up in `vercel.json`.

**If your domain is registered somewhere else** (GoDaddy, Namecheap, Cloudflare and so on), the steps are the same: find that provider's DNS settings and add the records Vercel shows.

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
| Domain still shows Squarespace | DNS hasn't updated yet. Wait, or recheck the records in 3.2 |
| "Address already in use" when starting the preview | A preview is already running. Use it, or change `5173` to another number like `5174` |
