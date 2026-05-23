# Once Upon a Pegel 💍

An open-source wedding planning portal. Built originally for Austin & Elle's wedding at Capen House (May 22, 2027), now freed to be forked, remixed, and used by any couple planning their day.

**Live demo:** [onceuponapegel.com](https://onceuponapegel.com)

**Just want to deploy your own?** → [QUICKSTART.md](QUICKSTART.md) (30 minutes, zip to live site)

---

## What it is

A single-page web app that gives a couple, their wedding party, and their guests a beautiful place to manage and experience the wedding. It works offline, runs in any browser, and costs $0 in infrastructure to run (just a domain).

**Four role-based portals from one URL:**

| Role | What they see |
|---|---|
| **Guest** | RSVP, dietary needs, gift links (Venmo/Zelle/registries), wedding details, color palette |
| **Bride** | Full task management, budget editor, guest list, vendor contacts, AI chatbot |
| **Groom** | Same as bride — separate view, separate ownership filtering |
| **Coordinator** | Logistics-first view + 24-month timeline + day-of operations |

**Features:**

- ✅ **Three budget scenarios** with real numbers (and a custom path) — couples decide together which to commit to
- ✅ **Tasks with approved/booked distinction** — the gap that loses weddings, visualized
- ✅ **Guest RSVP flow** — meal selection, allergies, plus-ones, notes
- ✅ **Gift links** — Venmo, Zelle, Honeyfund, Amazon registry, Crate & Barrel
- ✅ **AI chatbot** — bring your own Claude or ChatGPT key, talk to the portal in plain English to make real edits
- ✅ **Budget charts** — live doughnut + bar charts via Chart.js
- ✅ **Color coding** for guest tiers (family / wedding party / friend / work / plus-one)
- ✅ **iOS-friendly** — installable as a PWA, calendar export (.ics), native share sheet
- ✅ **Mobile-first** — designed to be used on a phone in the rehearsal hall or on a couch
- ✅ **Zero backend** — saves to browser localStorage, exportable to JSON

---

## Quick start

### Run it locally (60 seconds)

```bash
git clone https://github.com/YOUR_USERNAME/once-upon-a-pegel.git
cd once-upon-a-pegel
npm install
npm run dev
```

Then open `http://localhost:8080` in your browser. That's it. No backend, no database setup.

### Deploy to your domain (10 minutes)

The recommended stack is **Vercel + Cloudflare DNS** (both free):

1. Fork this repo on GitHub
2. Sign up at [vercel.com](https://vercel.com) and import your fork
3. Vercel deploys automatically on every push
4. Add your custom domain in Vercel's project settings → Domains
5. Point your domain's DNS to Vercel (Cloudflare instructions in [docs/DEPLOY.md](docs/DEPLOY.md))

Total cost: **$10–12/year for the domain.** Hosting is free at this scale.

See [docs/DEPLOY.md](docs/DEPLOY.md) for Netlify, GitHub Pages, and self-hosted options too.

---

## Fork it for your wedding

This repo is meant to be forked. To customize for your own wedding:

1. Fork the repo
2. Edit `src/config.js` (couple names, date, venue, address, gift links, color palette)
3. Replace the seed data in `src/state.js` with your own tasks/guests/vendors
4. Deploy

A walkthrough lives in [docs/FORK.md](docs/FORK.md).

---

## Architecture

```
once-upon-a-pegel/
├── public/
│   └── index.html           # Single-page entry, loads everything
├── src/
│   ├── config.js            # Your wedding details (edit this first!)
│   ├── styles.css           # All styling
│   ├── state.js             # State management, seed data, AI client
│   ├── budget.js            # Three-scenario budget decision flow
│   ├── views.js             # All page renders (home, tasks, guests, etc.)
│   └── app.js               # Modals, chatbot UI, main render loop
├── scripts/
│   └── build.js             # Bundles everything into a single HTML file
├── docs/
│   ├── DEPLOY.md            # Deployment guides
│   ├── FORK.md              # Customization walkthrough
│   ├── AI_SETUP.md          # How to wire up Claude/ChatGPT
│   └── ROADMAP.md           # Where it's going next
└── package.json
```

**Why no React/Next.js?** Two reasons. First, this needs to run as a single static file on a phone in a barn with bad wifi. Second, the people maintaining it (a couple, their planner, their friends) shouldn't need to learn a framework to fix a typo. Vanilla JS + one CSS file + one HTML file. Total bundle ~120KB. Zero build step required (a build script exists for convenience but isn't necessary).

---

## The roadmap

What's built today is **v3 — standalone mode.** It works fully offline on one device. Coming next:

- **v4 — Supabase sync** (Q3 2026): Real database, multi-device sync, real RSVPs, server-side AI keys
- **v5 — Email + SMS** (Q4 2026): RSVP confirmations, vendor reminders, day-of texts
- **v6 — Multi-wedding** (TBD): Make it work as a SaaS where anyone can spin up their own wedding portal without forking

Full roadmap and how to contribute: [docs/ROADMAP.md](docs/ROADMAP.md)

---

## Contributing

PRs welcome. Especially if you've used the portal for your own wedding and have improvements. Some natural starter issues:

- Add more gift platforms (PayPal, Cash App, international registries)
- Internationalization (currently English/USD only)
- Light/dark mode toggle
- Accessibility audit
- Real-time sync via Supabase
- iCal feed for guests (subscribe to wedding events from their calendar app)

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Credits

Originally built for **Austin & Elle Pegel**, getting married May 22, 2027 at The Capen House, Winter Park, Florida.

Planning team: Shelby, Loren, Elle (project management) · Daniel Rueda (best man, AI infrastructure) · Austin (groom) · Elle (bride, vision)

Built with the help of [Claude](https://claude.ai) by Anthropic.

---

## License

MIT — see [LICENSE](LICENSE). Use it for your wedding. Fork it. Sell a service built on top of it. Just don't claim you wrote it from scratch and don't blame us if something breaks on your big day. (Test before you ship.)

---

*A wedding is the one project where everybody's a stakeholder. This is software built that way.*
