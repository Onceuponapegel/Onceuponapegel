# Contributing

Thanks for considering a contribution. This project ships software couples rely on for the most important day of their life — quality matters more than speed.

## Before you open a PR

1. **Open an issue first** if it's anything bigger than a typo fix. Saves both of us time.
2. **Test on a real phone**, not just desktop. This is mobile-first by design.
3. **Walk through all four role flows** — Guest, Bride, Groom, Coordinator — to make sure your change doesn't break a view you weren't looking at.
4. **Don't add dependencies** without discussion. The whole project is intentionally one HTML file + Chart.js. Adding React would change the project's identity.
5. **Update docs** in `docs/` if your change affects behavior couples will encounter.

## Code style

- Vanilla JavaScript, no TypeScript
- 2-space indentation
- Single quotes for JS, double quotes for HTML attributes inside template strings
- `const` by default, `let` when reassigning, never `var`
- Functions named in camelCase, constants in SCREAMING_SNAKE
- Keep functions under 50 lines when reasonable
- No JSX or framework patterns — template strings + DOM manipulation only

## Commit messages

Conventional commits, lightly:

```
feat: add Cash App to gift platforms
fix: budget chart not re-rendering after scenario switch
docs: clarify Vercel deploy steps
style: tighten guest list spacing on mobile
refactor: extract task renderer into views.js
```

## What gets merged fast

- Bug fixes with clear repro steps
- New gift platform integrations (PayPal, Cash App, international registries)
- Translations
- Accessibility improvements
- Documentation improvements

## What needs discussion first

- Anything that touches the AI chatbot system prompt
- Changes to the data schema (`DEFAULT_DATA` in `src/state.js`)
- New role types beyond the four existing ones
- Build tooling changes
- New external dependencies

## What probably won't be merged

- Adding React, Vue, Svelte, or any framework
- Splitting into many small files (the constraint is intentional)
- Analytics / telemetry / user tracking
- Anything that requires a backend before v4 ships

## Code of conduct

Be kind. People are planning weddings here.
