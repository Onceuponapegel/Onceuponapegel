# Changelog

All notable changes to this project.

## [3.1.0] — 2026-05-22

### Released as open source 🎉

This is the first public release. The project moves from private development to public, MIT-licensed open source.

### Added
- Full open-source repo structure (LICENSE, README, CONTRIBUTING, docs/)
- `src/config.js` — single file to customize for any wedding
- Vercel, Netlify, Cloudflare Pages, and GitHub Pages deployment configs
- Build script that bundles everything into a single HTML file
- Fork guide for other couples

### Changed
- Renamed source files for clarity (`data_chat.js` → `state.js`, `ui.js` → `views.js`, `modals_chat_main.js` → `app.js`)
- Decoupled wedding-specific data from rendering logic
- All Austin & Elle specifics now configurable

## [3.0.0] — 2026-05-21

### Added
- AI chatbot — bring your own Claude or ChatGPT API key
- Guest portal — RSVP, gifts, color coding, allergies
- Three-scenario budget decision flow
- Budget editor with live charts
- Multi-role portal system (Guest, Bride, Groom, Coordinator)

### Changed
- Capen House venue constraints applied (catering preferred vendors, 9 PM exit)
- Mission BBQ flagged as not-allowed (was approved, surfaced during research)
- Real Capen House pricing baked in ($3,050 off-season Saturday)

## [2.0.0] — 2026-05-08

### Added
- Wedding tracker with approved/booked distinction
- 24-month timeline working backward from May 22, 2027
- Vendor management
- Task priority levels (P0-P3)

## [1.0.0] — 2026-04-15

### Initial private build
- Wedding intake questionnaire
- Master plan generation
- Budget breakdown
