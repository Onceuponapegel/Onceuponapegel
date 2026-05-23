# Quickstart — From Zip to Live Site in 30 Minutes

You have:
- ✅ This zip file
- ✅ `onceuponapegel.com` purchased from GoDaddy

You need:
- A GitHub account (free)
- A Vercel account (free)
- About 30 minutes

## Step 1 — Unzip and look around (2 min)

```bash
unzip once-upon-a-pegel-source.zip
cd once-upon-a-pegel
```

You can open `dist/index.html` in your browser right now to see the site working locally.

## Step 2 — Put it on GitHub (5 min)

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `once-upon-a-pegel`
3. Public (so it's open source — your friends and Austin/Elle can see the code)
4. Don't initialize with anything (we already have files)
5. Click **Create repository**

Then in your terminal:

```bash
cd once-upon-a-pegel
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/once-upon-a-pegel.git
git push -u origin main
```

Refresh your GitHub repo page. Your code is now there.

## Step 3 — Deploy to Vercel (5 min)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New...** → **Project**
3. Find `once-upon-a-pegel` in the import list → click **Import**
4. Build settings:
   - **Framework Preset:** Other
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**

In about 60 seconds you'll get a URL like `once-upon-a-pegel-xyz.vercel.app`. Click it — your site is live. Bookmark this URL; you'll use it to verify each step below.

## Step 4 — Connect the domain (15 min including DNS wait)

### In Vercel:
1. Open your project → **Settings** → **Domains**
2. Type `onceuponapegel.com` and click **Add**
3. Vercel will say "Invalid Configuration" and tell you to add an A record at `76.76.21.21` — that's expected
4. Also add `www.onceuponapegel.com` — same thing, it'll want a CNAME

Keep this tab open.

### In GoDaddy:
1. Log into [godaddy.com](https://godaddy.com)
2. **My Products** → find `onceuponapegel.com` → click **DNS** (the link, not the dropdown)
3. You'll see existing DNS records. **Delete these auto-added ones:**
   - Any `A` record on `@` that points to a GoDaddy IP (will be in 15.x.x.x range usually)
   - Any `CNAME` on `www` pointing to anything GoDaddy or parking-related
4. **Add these two:**

   | Type | Name | Value | TTL |
   |---|---|---|---|
   | A | @ | `76.76.21.21` | 600 seconds |
   | CNAME | www | `cname.vercel-dns.com` | 600 seconds |

5. **Save**

### Wait for DNS:
- Usually 5–15 minutes for GoDaddy
- Maximum ~1 hour
- Verify with [whatsmydns.net](https://www.whatsmydns.net) — enter `onceuponapegel.com`, check globally for `76.76.21.21`

### Back in Vercel:
Once DNS propagates, Vercel auto-detects it and switches the status to "Valid Configuration ✓". HTTPS is provisioned automatically (Let's Encrypt). About 1 minute after DNS propagates, **your site is live at `https://onceuponapegel.com`**.

## Step 5 — Customize for Austin & Elle (3 min)

In your local copy:

```bash
# Open the one file you need to edit
code src/config.js   # or: nano src/config.js
```

Edit the values for Austin & Elle's wedding (you're probably already good — most are already correct). Then:

```bash
git add src/config.js
git commit -m "Personalize for Austin and Elle"
git push
```

Vercel auto-detects the push and re-deploys within 60 seconds. The change is live.

**This auto-deploy flow is the magic.** Every future change (typo fixes, new gift platforms, vendor updates) is just: edit → commit → push → live in a minute.

## Step 6 — Tell people about it (whenever)

**Send guests:** `https://onceuponapegel.com?as=guest`

The `?as=guest` query string skips the role picker and drops them directly into the RSVP/gifts experience.

**Send Austin/Elle/Coordinator:** `https://onceuponapegel.com`

They'll see all four role options on the landing page.

---

## What to do if something breaks

**DNS hasn't propagated after 2 hours:** Check that you actually saved at GoDaddy. Run `nslookup onceuponapegel.com` in your terminal — if it doesn't show `76.76.21.21`, the records aren't live yet.

**Site loads but looks unstyled:** Hard refresh (Cmd+Shift+R on Mac, Ctrl+F5 on Windows). Probably cached old version.

**Vercel build fails:** Check the build log in Vercel. Usually a typo in `src/config.js`. Vercel keeps the previous successful version live, so your site doesn't go down.

**Need to roll back a bad change:** In Vercel → Deployments → click the previous good deploy → "Promote to Production". Done.

---

## What's NOT included yet (be honest with Austin & Elle)

- **Multi-device sync** — Elle's edits don't appear on Austin's phone until v4 ships (Supabase). For now, both should export the JSON weekly and share via Drive.
- **Real-time RSVPs** — Guests can RSVP in their own browser, but the data only lives on whoever opens the URL. Without sync, treat guest RSVPs as "demo mode" for now.
- **Email notifications** — Not built. Add when v4 ships.
- **Native iOS app** — Not happening. The PWA install (Safari → Share → Add to Home Screen) is the closest equivalent.

These limitations are real but solvable. The v4 Supabase migration is the priority once Austin and Elle are actually using it daily and asking for sync.

---

## Cost summary

| Item | Cost |
|---|---|
| `onceuponapegel.com` domain (GoDaddy) | ~$20/year |
| Vercel hosting | $0 |
| GitHub | $0 |
| Anthropic Claude API (if AI used) | ~$5–10 for the whole engagement |
| **Total** | **~$25–30 for everything** |

Once it's live, you're done with infrastructure. Focus on the wedding.
