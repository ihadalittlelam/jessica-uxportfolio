# Your visitor dashboard

**Quick way in:** go to **jessica.design/dashboard**. In a browser where you're signed in, there's also a **Back office** link at the very bottom of every page; visitors don't see it.

Your dashboard lives at **/dashboard/** on your site. It shows who visits, where they click, how far they scroll and where they give up.

Until it is connected to a database it shows **sample data**. You can always see the sample at `/dashboard/?sample`.

## What each report tells you

| Report | Use it to answer |
|---|---|
| **Overview** | How many people came, from where, and did they open a case study or contact me? |
| **Progress** | Which areas got better or worse compared with an earlier period? |
| **Heatmaps: Clicks** | What do people try to press? |
| **Heatmaps: Scrolling** | Where do they stop? Darker means fewer people got there. |
| **Heatmaps: Attention** | Which sections hold them longest? |
| **Journeys** | Which pages do they see, in what order, and where do they drop off? |
| **Problems** | What looks clickable but isn't? What is slow or broken? |

Under about 30 visits, treat patterns as hints. One unusual visitor can change the numbers.

## Checking whether a change helped

1. Publish your change and note the date.
2. Wait until you have at least 7 full days since then, and ideally 30 or more visits.
3. Open **Progress** and set **Period** to cover the days since the change.
4. Leave **Compare with** on **The period before**, or pick **A period I choose** and enter the first day of an earlier stretch. It always compares the same number of days.

An area is marked **Improved** or **Got worse** only when both periods have 30 or more views of it and the change is bigger than normal ups and downs would explain. A few can still be chance, so look for changes that make sense with what you did. Changing one thing at a time makes it easier to tell what worked.

## Connecting it

The database is **Supabase**. **Parts 1 and 2 were done on 15 December 2026.** Part 3 is yours because it sets your password; then Claude can do part 4 for you.

1. **Create the tables.** In Supabase, open **SQL Editor**, paste in everything from `supabase/visits-setup.sql`, and press **Run**. Do this once.
2. **Point the site at it.** In Supabase, open **Project Settings → API Keys**. Copy the project URL and the **publishable** key into `js/visits-config.js`. Never use the *secret* key there.
3. **Create your login.** In Supabase, open **Authentication → Users → Add user → Create new user**. Enter your email and a new password, and tick **Auto Confirm User**.
4. **Add yourself as the owner.** In the SQL Editor, run this with your own email:
   ```sql
   insert into public.visit_owners (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
5. **Publish.** Commit and push in GitHub Desktop, wait for Vercel, then sign in at `/dashboard/`.

## Good to know

- **Your own visits** aren't counted in any browser where you've signed in to the dashboard. The link at the bottom of the dashboard changes that.
- **Previews on your computer** (localhost) are never counted.
- **Not collected:** anything typed into a form, names, emails, IP addresses or cookies. The password-protected case study only records visits and time.
- **Some visitors won't appear.** People who send "Do Not Track" or "Global Privacy Control" are skipped, and some ad blockers stop tracking.
- **After a redesign**, older clicks may not find their item on the new page. They still count in the totals.
- **If the dashboard stops loading**, check that Supabase hasn't paused the project. Free projects pause when they sit unused.
- **To switch tracking off**, empty `url` and `key` in `js/visits-config.js`.
