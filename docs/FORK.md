# Forking for your own wedding

You found this repo. You're getting married. You want your own version. Here's how, in about 30 minutes.

## Step 1 — Fork the repo

Go to [github.com/austinandelle/once-upon-a-pegel](https://github.com/austinandelle/once-upon-a-pegel) and click **Fork** in the top right. Pick your own GitHub account.

Then clone your fork locally:

```bash
git clone https://github.com/YOUR_USERNAME/once-upon-a-pegel.git
cd once-upon-a-pegel
npm install
npm run dev
```

## Step 2 — Edit `src/config.js`

Open `src/config.js`. This is the only file you *have* to edit. Everything important is here:

```js
coupleNames: 'Your & Names',
coupleFirstNames: { partner1: 'Your', partner2: 'Name' },
domainName: 'yourdomain.com',
weddingDate: '2027-09-15T17:00:00',
weddingDateDisplay: 'September 15, 2027',
venue: { name: 'Your Venue', address: '123 Main St', ... },
ceremony: '5:00 PM',
dressCode: 'Black tie optional',
rsvpDeadline: 'August 1, 2027',
palette: { primary: '#YOURHEX', ... },
giftLinks: [ ... ],
roles: { bride: { name: 'Partner1' }, groom: { name: 'Partner2' } }
```

Save. Refresh `localhost:8080`. It's now your wedding.

## Step 3 — Replace the seed data

The portal ships with Austin & Elle's tasks, vendors, and guest names as examples. To remove them and start fresh, open `src/state.js` and find the `DEFAULT_DATA` object.

**For tasks:** Replace the `tasks: [...]` array with your own. Each task looks like:

```js
{
  id: 't1',
  cat: 'Venue',
  name: 'Book venue',
  meta: 'Notes here',
  priority: 'P0',  // P0 most urgent, P3 least
  owner: 'Partner1',
  approved: false,
  booked: false,
  visibleTo: ['groom', 'bride', 'coordinator']  // who sees it
}
```

**For vendors:** Replace `vendors: [...]` with your shortlist. Status can be `'open'`, `'pending'`, or `'booked'`.

**For guests:** Replace `guests: [...]`. Each guest has:

```js
{
  id: 'g1',
  firstName: 'Sarah',
  lastName: 'Smith',
  email: '',
  side: 'bride',  // or 'groom'
  tier: 'family', // 'family' | 'wp' | 'friend' | 'work'
  rsvp: 'pending', // updated when they RSVP
  plusOne: false,
  partyName: '',
  meal: '',
  allergies: [],
  notes: ''
}
```

**For budget scenarios:** Open `src/budget.js`. The three scenarios (A, B, C) are configured here. You can edit category labels, default amounts, and the descriptions shown on each scenario card.

## Step 4 — Test it

Run `npm run dev`, then walk through every flow:

1. **Guest flow:** Open in incognito or another browser. Pick "I'm a guest", find a name (yours), RSVP yes, pick a meal, add allergies, check gifts. Make sure everything saves.
2. **Bride flow:** Switch role to Partner 1 (whatever you renamed bride). Confirm tasks load. Toggle one. Check budget tab.
3. **Groom flow:** Same.
4. **Coordinator flow:** Confirm the timeline tab makes sense for your dates.
5. **AI chatbot (optional):** Settings → AI assistant setup → paste a Claude or ChatGPT key → try "what's urgent this week?"

## Step 5 — Deploy

See [DEPLOY.md](DEPLOY.md). Recommended: Vercel + Cloudflare DNS. Total cost: domain only (~$12/year).

## Step 6 — Share the right link

- **For guests:** share `https://yourdomain.com?as=guest` — this skips the role picker and drops them directly into the guest portal.
- **For the wedding party (bride/groom/coordinator):** share `https://yourdomain.com` — they'll see all four role options.

## Things to know

### iOS install
Tell guests with iPhones: "Open in Safari → Share button (square with arrow) → Add to Home Screen." It then opens like a native app.

### Calendar export
The Settings menu has "Add to Calendar" which downloads an `.ics` file. Tap on iPhone → adds every wedding deadline to their Calendar app.

### Backups
Hit Export → save the JSON. Drop it in a shared Google Drive folder so both partners always have the latest. Without a backend (until v4 ships), localStorage is the only data layer.

### AI chatbot keys
You'll need your own Anthropic or OpenAI API key:
- **Claude:** Get one at [console.anthropic.com](https://console.anthropic.com/settings/keys). $5 free credit on signup, then pay-as-you-go.
- **ChatGPT:** Get one at [platform.openai.com](https://platform.openai.com/api-keys). No free tier but cheap to use.

Each user enters their own key — they stay in that browser only. Never shared, never sent to your server (because you don't have one).

### Custom colors
The wedding's color palette in `config.js` flows through to:
- The header `&` ampersand color
- Active buttons and tabs
- The countdown card background
- The color-swatch strip on the guest home page
- Various accents throughout

Test your palette in both the bride and guest views to make sure it reads well.

### What to delete vs keep
Keep these as-is unless you understand them:
- `src/styles.css` (touch only if you want a different look)
- `src/views.js`, `src/app.js`, `src/budget.js` (rendering logic)

Definitely customize:
- `src/config.js` — yours
- `src/state.js` `DEFAULT_DATA` — yours
- Maybe `src/budget.js` `BUDGET_SCENARIOS` if you want different default budget paths

## What if I want a totally different design?

Cool. The CSS lives in one file (`src/styles.css`). All colors are CSS variables at the top (`:root { --bg: ...; --terracotta: ...; }`). Change those five variables and the whole site shifts. Want darker? Edgier? More floral? Mostly just changing the palette + maybe the fonts will get you 80% there.

If you want totally different structure (e.g. a single-page scroll instead of tabbed nav), that's a bigger lift but everything is plain HTML strings in `src/views.js` and `src/app.js` — no framework to fight.

## Contributing back

If you add a feature that other couples would benefit from (a new gift platform, an internationalization layer, better mobile gestures), open a PR back to the main repo. Keep your own wedding-specific stuff in your fork; push the generally useful pieces upstream.

Happy planning. May the venue not require Mission BBQ.
