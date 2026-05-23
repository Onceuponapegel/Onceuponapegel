# Roadmap

A wedding has a hard deadline, so the roadmap is too. Items below are tied to Austin & Elle's planning calendar (target: May 22, 2027).

## ✅ v3 — Standalone portal (current)

Released May 2026.

- ✅ Role-based portals (Guest, Bride, Groom, Coordinator)
- ✅ Task management with approved/booked distinction
- ✅ Three-scenario budget decision flow with editor
- ✅ Live budget charts (Chart.js)
- ✅ Guest RSVP with meal, allergies, plus-ones
- ✅ Gift links (Venmo, Zelle, Honeyfund, registries)
- ✅ Color coding for guest tiers
- ✅ Vendor management with one-tap call/text/web links
- ✅ AI chatbot (BYO Claude or ChatGPT key)
- ✅ iOS-installable PWA
- ✅ Calendar export (.ics)
- ✅ JSON export/import for backup

**Known limitations of v3:**
- Single device only (localStorage)
- No real-time sync between Austin's phone and Elle's phone
- AI keys live in browser (acceptable for personal use, wrong for SaaS)
- No email notifications

## 🚧 v4 — Sync & notifications (Q3 2026)

Target: August 2026, before save-the-dates go out.

- **Supabase backend** for real-time multi-device sync
- **Real guest RSVPs** — guests submit, admin sees live
- **Server-side AI keys** via Vercel/Cloudflare functions
- **Email notifications** ("Sarah RSVP'd yes for 2 with gluten-free request")
- **Unique guest invite links** (replaces open RSVP)
- **Row-level security** so guests can't see admin data
- **Migration path from v3** — Export from v3 portal, import to v4

## 📋 v5 — Polish & day-of (Q4 2026)

Target: December 2026.

- **SMS reminders** to vendors and wedding party
- **Day-of operations dashboard** for the coordinator (vendor arrival tracking, runs ahead/behind)
- **Photo upload from guests** post-wedding
- **Thank-you note tracker** (who gave what, what was sent)
- **Seating chart builder** with drag-and-drop
- **Multi-language support** (Spanish first, given the planner's heritage)

## 🎯 v6 — Multi-wedding (post-May 2027)

After Austin & Elle's wedding, the project can become a real SaaS.

- **Sign up your own wedding** without forking
- **Per-wedding subdomain or path** (`onceuponapegel.com/yourname-and-yourname`)
- **Stripe billing** for paid features (premium themes, more guest invites)
- **Vendor marketplace** integration (book directly through the portal)
- **AI planning agent** — a chatbot that doesn't just edit data but proactively suggests next steps based on the calendar

This would compete with The Knot, Zola, etc. — but open-source and self-hostable.

---

## How to contribute

### Easy starter issues

- Add more gift platforms (PayPal, Cash App, international)
- Light/dark mode toggle
- Accessibility audit (the portal targets WCAG AA but hasn't been formally tested)
- Print stylesheet for the budget tab (so couples can print spreadsheet view)
- iCalendar feed for guests (they subscribe to wedding events from their phone's calendar app)

### Medium issues

- Replace localStorage with IndexedDB for better data resilience
- Add wedding website mini-feature inside guest portal (story, photo gallery, FAQ)
- Build a "share my RSVP" social card
- Implement undo for destructive actions

### Big issues

- v4 Supabase migration (biggest single project on the roadmap)
- Real-time sync without Supabase (using WebRTC peer-to-peer?)
- Native mobile app via Capacitor

### Tested before merging

This project ships software couples are using for the most important day of their life. Before any PR is merged:

1. **Manual test** of all four role flows on mobile + desktop
2. **No console errors** in browser
3. **Doesn't break existing JSON exports** (backward compatibility)
4. **README + docs updated** if behavior changes
5. **Screenshot** of any UI change in the PR description

---

## Anti-goals

Things this project will **not** do:

- ❌ Track users with analytics, even "privacy-respecting" ones. This is a personal tool. Nobody needs to know how often Austin checks the budget.
- ❌ Add a paywall to features that already work. Open-source means open.
- ❌ Require an account to use. The portal works the moment you open the page.
- ❌ Become a generic "event planning" tool. This is for weddings specifically. Different events have different shapes.
- ❌ Add complex JavaScript frameworks. The 120 KB bundle is part of the value.
- ❌ Pretend to be a CRM, project management tool, or full planning suite. It's a *portal* — a focused place for a specific couple and their people. The bigger systems (Trello, Google Drive, Notion) are still valuable and welcome alongside.

---

## A note on naming versions after weddings

Once Austin & Elle get married in May 2027, the project will release **v3.5 "Wedding Day Edition"** as a frozen, archival version with their final data sanitized out. That version becomes the canonical demo. Future versions (v4+) will be developed separately as the project enters its multi-wedding phase.

This way the original purpose is honored even as the project grows.
