# AI Assistant Setup

The portal has a built-in chatbot that lets the couple and coordinator make changes by typing in plain English. "Mark Mission BBQ as booked." "Add a task to call the florist next week." "How many guests have RSVP'd yes?"

It uses **your** API key (Claude or ChatGPT) — keys never touch the developer's servers because there are no developer's servers.

## Setting up Claude

1. Go to [console.anthropic.com](https://console.anthropic.com/settings/keys).
2. Sign up or log in. You get $5 in free credit on signup.
3. Settings → API Keys → Create Key.
4. Copy the key (starts with `sk-ant-`).
5. In the wedding portal → tap ⚙ Settings → AI assistant setup.
6. Pick **Claude** tab.
7. Paste the key.
8. Save.

The key now lives in your browser's localStorage. It is **not** sent anywhere except directly to Anthropic when you send a message.

**Cost:** roughly $0.003 per message. A heavy planning week might run $0.50. The $5 signup credit covers months of normal use.

## Setting up ChatGPT

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys).
2. Sign up or log in.
3. Add a payment method (no free tier, but you can set a $5 hard cap).
4. Create new secret key.
5. Copy the key (starts with `sk-proj-`).
6. In the wedding portal → ⚙ Settings → AI assistant setup → **ChatGPT** tab.
7. Paste the key.
8. Save.

Uses `gpt-4o-mini` by default — fast and cheap (~$0.001/message).

## What the chatbot can do

The chatbot has a system prompt that tells it about the wedding's constraints (venue, budget, vendor restrictions). When you ask it to make a change, it returns a structured action that the portal executes immediately.

**Supported actions:**

- Update a task (mark booked, change owner, change priority, change notes)
- Add a new task
- Update a budget line (spent amount, budget amount)
- Add a guest
- Update a guest (RSVP, meal, allergies)
- Add a vendor

For destructive actions (delete a task, remove a guest), the chatbot asks for confirmation in plain English first, then executes only after you confirm.

## Example prompts that work

- "What's most urgent this week?"
- "Mark the venue contract as booked."
- "How much have we spent on attire?"
- "Add a task for Elle to call three photographers, P1 priority."
- "Add Sarah Johnson as a friend on the bride's side."
- "Set Daniel's RSVP to yes."
- "What categories are we over budget on?"
- "Suggest three things to do this weekend based on our timeline."

## Example prompts that *won't* work

- "Book a photographer for us" — the chatbot can't make external API calls or do real-world transactions
- "Email the vendor" — no email integration yet
- "Show me a photo of the venue" — no image generation
- "What's the weather on May 22, 2027?" — no real-time data access (Claude knows historical weather averages, not forecasts)

## Switching between Claude and ChatGPT

You can switch providers anytime. Both keys can live in the portal at once. The active provider is chosen via the toggle in Settings → AI setup. Chat history persists across switches.

## Privacy & security

- **Keys live in YOUR browser only.** They are written to `localStorage` and read back only when you send a message.
- **Messages go directly to Anthropic/OpenAI.** Not to any third party, not to this project's developers.
- **Wedding data is sent with each message** so the assistant has context. This means your guest list, budget, etc. is visible to whichever AI provider you're using, governed by their privacy policy.
- **Anthropic does not train on API requests by default.** OpenAI's API has the same policy.
- **The "Export backup" feature strips API keys** from the exported JSON so you can share backups safely.

## Rate limits

- **Anthropic:** generous limits on the API. Hard to hit during normal use.
- **OpenAI:** rate limits depend on usage tier. If you hit one, wait a few seconds and retry.

If the chatbot stops responding, open the browser console (F12) — you'll see the actual API error.

## v4 (Supabase) plans

When the portal moves to a real backend, API keys will move to server-side environment variables. The couple will still be able to BYO key in admin settings, but it will then be stored encrypted at the server level rather than in each user's browser. Guests will still never have access to chatbot functionality.

## Why direct browser access?

This portal uses Anthropic's `anthropic-dangerous-direct-browser-access` header. Anthropic publishes this header explicitly to support browser-side use cases like this one. The "dangerous" naming is to remind developers that keys are visible to the browser user — which is fine when, as here, the browser user *is* the key owner.

For a multi-tenant SaaS deployment, this approach would be wrong. For a personal wedding tool where each user enters their own key, it's exactly right.
