# 09 · From prototype to product

## What is simulated in this prototype

| Area | Prototype | Production |
| --- | --- | --- |
| Time | Demo panel moves days and meals | Real clock, scheduled push notifications |
| Accounts | One player per browser, localStorage | Phone-number sign-in with OTP, server database |
| Care codes | Any 6 characters accepted once | Codes issued per player by partner labs and clinics, single use, expiring |
| Parent consent | "Parent signed (demo)" | Verifiable consent by SMS link and OTP; audit log; revocable |
| Health records | Thumbnail in localStorage | Encrypted object storage, server-side AI check, human review queue, lab QR or digital signature verification |
| Meal photos | Client sends image to Claude | Server-side route, image deleted after analysis unless the user keeps it |
| Nutrients | Approximate table of 20 foods | IFCT 2017 (NIN) database, regional dishes, recipe calculator |
| Rewards | Codes shown on screen | Sponsor integrations with anonymous redemption codes |
| Notifications | Banners and inbox | Push (FCM/APNs), SMS fallback for care reminders, quiet hours |

## Suggested build order (with Claude Code)

1. Move prompts to `/api/check-report` and `/api/analyze-meal` with JSON-schema validation.
2. Add a small backend (for example Node with SQLite or Postgres) for users, tasks, ledger and records; keep the same state shape on the client.
3. Phone OTP sign-in and the parent consent flow.
4. Care-code issuing portal for labs and clinics (one-time, per player).
5. Replace `FOOD` with an IFCT-based table; add Hindi and two regional languages.
6. Wrap as an installable PWA, then a React Native or Flutter app if native camera and push are needed.
7. Accessibility pass (screen reader labels on every chip, colour-contrast audit, larger text mode).
8. Pilot evaluation with ethics approval: testing uptake, follow-up completion, retest completion, retention at day 90.

## Known gaps to decide

- Whether players aged 46 and over are in scope (the prototype allows them as adults).
- Which partner labs, clinics and sponsors fund real-world rewards.
- Whether the AI report check is advisory only or can complete a care task without a code (prototype: it can complete T4 and T18).
