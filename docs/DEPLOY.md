# Deployment Guide

Once Upon a Pegel is a static site — no backend, no database, no server-side code (yet). That means it can be hosted essentially anywhere, for free, in minutes.

## The recommended stack

**Vercel + your domain registrar's DNS.** Free. Five minutes. Handles HTTPS automatically.

### Option 1 — Vercel (recommended)

1. **Push your forked repo to GitHub** (you've presumably already done this).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Click "Import" next to your forked `once-upon-a-pegel` repo.
4. **Framework Preset:** Other. **Build Command:** `npm run build`. **Output Directory:** `dist`.
5. Click **Deploy**. You'll get a URL like `once-upon-a-pegel-xyz.vercel.app` in about 60 seconds.
6. In Vercel project settings → Domains, add `onceuponapegel.com` and `www.onceuponapegel.com`.
7. Vercel will give you DNS records to add at your registrar — either an `A` record pointing to `76.76.21.21`, or `CNAME` for `www` pointing to `cname.vercel-dns.com`.

**Total time:** 10 minutes. **Cost:** $0/month (Vercel's hobby plan is generous).

### Option 2 — Netlify

Nearly identical to Vercel.

1. Sign in at [netlify.com](https://netlify.com) with GitHub.
2. **New site from Git** → pick your fork.
3. **Build command:** `npm run build`. **Publish directory:** `dist`.
4. Add custom domain in Site settings → Domain management.

### Option 3 — GitHub Pages

Free, but with limitations (no custom HTTPS for some domains).

1. In your repo: Settings → Pages.
2. Source: GitHub Actions.
3. Add the workflow file at `.github/workflows/deploy.yml` (included in this repo).
4. Push. Your site will be at `YOUR_USERNAME.github.io/once-upon-a-pegel/`.
5. For a custom domain, add a `CNAME` file containing `onceuponapegel.com` to the `public/` directory, then point your DNS at GitHub Pages.

### Option 4 — Cloudflare Pages

Slightly more technical but extremely fast and free with unlimited bandwidth.

1. Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git.
2. Pick your fork. **Build command:** `npm run build`. **Build output:** `dist`.
3. Custom domain → set up in the project settings.

### Option 5 — Self-hosted (any web server)

Just build and copy:

```bash
npm run build
# Then upload the contents of dist/ to any web server.
scp dist/index.html user@yourserver:/var/www/html/
```

The single `dist/index.html` file is everything — no other dependencies on disk.

---

## Connecting your domain

If you bought `onceuponapegel.com` from a registrar (Namecheap, GoDaddy, Cloudflare, Google Domains), you'll set DNS records pointing to your host.

### GoDaddy (most common)

1. Log into GoDaddy → **My Products** → find your domain → click **DNS**.
2. **Delete** any existing parking page records (GoDaddy auto-adds these; they'll conflict). Look for:
   - `A` records pointing to GoDaddy IPs (anything starting with `15.197.` or similar)
   - `CNAME` records pointing to `parkingcrew.net` or `parkpage.godaddy.com`
3. Add these two new records:

   | Type | Name | Value | TTL |
   |---|---|---|---|
   | A | @ | `76.76.21.21` | 600 seconds |
   | CNAME | www | `cname.vercel-dns.com` | 600 seconds |

4. Click **Save**.
5. Back in Vercel → project settings → Domains → add `onceuponapegel.com` and `www.onceuponapegel.com`. Vercel will verify the DNS within a few minutes.

**GoDaddy upsells to skip during setup:**
- ❌ Premium DNS ($30/year) — unnecessary
- ❌ SSL Certificate ($80/year) — Vercel provides free HTTPS
- ❌ Their email product — use Cloudflare Email Routing (free) or Google Workspace if you need an `@yourdomain.com` address
- ✅ Domain Protection / WHOIS privacy — keep this enabled (it's free now)

**Verification:** Visit [whatsmydns.net](https://www.whatsmydns.net), enter your domain, check that the `A` record shows `76.76.21.21` globally. Usually takes 15–60 minutes after saving DNS at GoDaddy.

### Other registrars

**For Vercel from any registrar:**

| Type | Name | Value |
|---|---|---|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

**Optional optimization:** Move your DNS to **Cloudflare** (free, fast, DDoS protection). At Cloudflare → DNS → Records, add the above two records, then in your registrar (GoDaddy/Namecheap/etc.), change the nameservers to Cloudflare's. Skip unless you want the performance bump.

DNS propagation can take 5 minutes to a few hours. Use [whatsmydns.net](https://www.whatsmydns.net) to check status.

---

## Local development

```bash
git clone YOUR_FORK_URL
cd once-upon-a-pegel
npm install
npm run dev
```

Open `http://localhost:8080`. Changes to `src/` files reload on browser refresh (no hot reload — vanilla JS, intentionally).

To preview the bundled single-file build:

```bash
npm run build && npm run preview
```

---

## Environment variables

**There are none.** This is intentional. Currently all configuration lives in `src/config.js` and is bundled into the static file. AI API keys live in each user's browser, not in environment variables.

**Future (v4 with Supabase):** there will be `SUPABASE_URL` and `SUPABASE_ANON_KEY` env vars. They'll be safe to commit because they're public anyway (Row-Level Security handles access control).

---

## Updating the site

Once deployed via Vercel/Netlify/Cloudflare Pages, **every push to your `main` branch auto-deploys.** Edit `src/config.js`, commit, push — live in 60 seconds.

For GitHub Pages, the included workflow at `.github/workflows/deploy.yml` does the same.

---

## Backup strategy

Because all data lives in each user's browser localStorage:

- **Couples should "Export backup" weekly** via the in-app settings menu. JSON file lands in Downloads.
- **Keep backups in a shared Google Drive** so if either Austin or Elle's phone dies, the other has the data.
- **The Import button** restores from any exported JSON.

Once on Supabase (v4), this becomes automatic and continuous.

---

## Troubleshooting

**The site loads but nothing renders.** Check the browser console (F12 → Console). Most likely a typo in `config.js` or a missing comma. The vanilla-JS approach means typos surface as silent failures.

**Custom domain not working.** DNS hasn't propagated yet. Wait an hour, then test with `nslookup onceuponapegel.com`.

**Fonts look wrong.** The Cormorant Garamond and Inter fonts load from Google Fonts. If you're on a corporate network blocking Google Fonts, edit `public/index.html` to use system fonts.

**Chatbot doesn't respond.** The API key in browser localStorage is wrong, expired, or rate-limited. Open Settings → re-enter the key. Check the browser console for the actual error response from Anthropic/OpenAI.

**Guest RSVP shows on Elle's phone but not Austin's.** This is by design in v3 — there's no backend yet. Use Export/Import to sync manually, or wait for v4.

---

## Security notes

- **API keys are stored in browser localStorage.** Anyone with physical access to that browser can read them. Fine for personal use; not fine for shared computers.
- **Anyone with the site URL can RSVP** under any guest name (the `publicRsvp` feature flag in config). For a private wedding, set this to `false` and implement an invite code system.
- **JSON exports include guest emails and notes but exclude API keys** (we strip them on export). Don't share the JSON file in public channels.

When v4 ships with Supabase, AI keys move to server-side environment variables and RSVPs get proper authentication. Until then, treat the site as semi-public.
