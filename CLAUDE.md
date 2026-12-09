# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

LOHA: Forge Your Iron is a playable prototype of a self-paced 90-day health game for anaemia in India. Plain HTML, CSS and vanilla JavaScript in `public/`, served by a zero-dependency Node server (`server.js`) that proxies AI calls to the Anthropic Messages API. The product source of truth is `docs/`; read `docs/02-game-design.md` and `docs/06-safety-privacy-anti-cheat.md` before changing game rules.

## Commands

- `npm start` serves on http://localhost:5173 (`PORT` to change). Set `ANTHROPIC_API_KEY` to enable AI checks; `ANTHROPIC_MODEL` defaults to `claude-sonnet-5-5`.
- `npm test` checks that all scripts parse together and are loaded by `index.html`. Run it after every edit.
- `npm run build:single` writes `dist/loha.html` (single file, used for the hosted artifact version).

## Architecture

- `public/js/*.js` are **classic scripts loaded in numeric order**. Top-level `const`/`let`/`function` names are shared across files (one global scope), so names must be unique across all files. Do not convert one file to an ES module on its own.
- One mutable state object `S` (see `docs/07-data-model.md`), saved to `localStorage` key `loha-play-v2` after every render. Bump the key and `S.v` when the shape changes incompatibly.
- Screens are functions on `sc` returning HTML strings; `render()` in `07-render-actions.js` draws the active screen, overlays (sheets, Flash Raid, reward modals, notification banner) and the demo panel.
- Every interactive element carries `data-a="actionName"` and optional `data-v`. One delegated click handler calls `H[actionName](value)` then `render()`. Extra actions live in `H2` (file 06) and are merged with `Object.assign(H, H2)`.
- Rewards always go through `gain(xp, coins, {self, fog, quiet})`, tasks through `task(n)`, badges through `badge(id)`. These queue celebrations (rank up, armour piece, badge, chest) in `S.queue`.
- Time is simulated: `S.day` (programme day), `S.slot` (0 breakfast, 1 lunch, 2 dinner, 3 night). `advance()`, `endDay()` and `endWeek()` in `02-engine.js` run streaks, resets, reminders and weekly settlement.
- Rewards are logged by `gain()` into `S.ledger` and `S.earn` (care, habit, learn) via `logReward` in `08-gamify.js`; pass `why:[label, kind]` in `gain`'s options when the reward is not tied to a tap. `08-gamify.js` loads last and starts the app.
- AI: `askAI(prompt, imageBlobs)` in file 06 uses the Claude artifact `sample` capability when hosted on claude.ai, otherwise `POST /api/ai` on this server. Always handle `AI.mode === ''` (offline) with a working manual fallback.

## Product rules that must never break

1. The app never diagnoses, never prescribes and **never reads, shows or interprets test values**. AI document checks extract identity and dates only.
2. No XP, coin, badge or rank ever depends on a blood value.
3. Any honest Plan Check answer ("took it", "missed", "no plan today") earns the same 5 XP.
4. No calories, BMI, weight targets or "eat less" messages. Height and weight are optional, private and never used in scoring. Food features only ever add iron-rich foods.
5. Lock-screen and notification text never names a medicine or condition ("Time for your plan.").
6. Care reminders always come through (including Exam Mode); game nudges are capped at 3 a day with quiet hours.
7. Under 18 means Junior mode: parent or guardian consent before play, parent approval for real-world rewards, 20-minute daily play limit, no food logs or quiz scores shared unless the teen chooses.
8. Any yes to a danger sign (breathless at rest, chest pain, fainting, very heavy bleeding) pauses the game and shows how to get urgent care (108 in India).
9. No leaderboards, friend lists or chats. Friends join only by invite link.
10. Uploaded files count once (SHA-256 dedupe). A report counts as a new test only if the name matches the profile and it is dated within 30 days; older ones are saved as history.

## Conventions

- Escape every user- or AI-provided string with `esc()` before it enters HTML.
- Keep copy plain, warm and short; sentence case; no emoji icons.
- Colours, type and spacing come from the tokens in `public/index.html` and `docs/04-design-system.md`.
- Every touch target is at least 44 px; keep `aria-pressed`, `aria-current` and `role` attributes when editing controls.
- Nutrient values in `FOOD` are approximate prototype values; label them as estimates in the UI.

## Testing a change by hand

Open the app, then: complete onboarding as a 16-year-old (consent step must appear), book a test, skip a day, upload a report (offline mode marks it saved), log a plate, fast-forward two weeks, jump to Friday and win the boss, open Bazaar and Me. Check the browser console for errors.

## Production roadmap

See `docs/09-roadmap.md`: real accounts and backend, encrypted health records, lab and clinic code issuance, verifiable parental consent, server-side prompts, IFCT-based food database, Hindi and regional languages, native app.
