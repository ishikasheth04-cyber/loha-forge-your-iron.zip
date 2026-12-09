# LOHA: Forge Your Iron

A self-paced, 90-day mobile game that helps people in India **get tested for anaemia, follow their doctor's advice, and build iron-smart eating habits**. The player is a Lohar (iron-smith) forging a four-piece Iron Armour while pushing back the Thakaan, a fog of tiredness.

This repository is a **working, playable prototype**: one phone-sized web app plus a demo panel that fast-forwards time, so the whole programme can be played in minutes. AI checks (lab-report verification and meal-photo nutrient estimates) run through Claude when an API key is set.

Team: Ishika Sheth, Chhavi Rathor, Mihika Kumar.

## Run it

```bash
# Node 18 or newer; no npm install needed (zero dependencies)
export ANTHROPIC_API_KEY=sk-ant-...      # optional: turns on AI checks
npm start                                 # http://localhost:5173
```

Without a key the app still works end to end: uploads are saved as "AI check offline" and meals are logged by picking foods.

| Command | What it does |
| --- | --- |
| `npm start` | Serves `public/` and the `/api/ai` proxy |
| `npm run dev` | Same, restarting on server changes |
| `npm test` | Checks every script parses and is loaded by `index.html` |
| `npm run build:single` | Writes `dist/loha.html`, one self-contained file |

## How to play the prototype

1. Story intro, then **About you**: name, gender, birthday or typed age, optional height and weight. Under 18 turns on Junior mode and the parent consent step automatically.
2. **Food preferences** (vegetarian, non-vegetarian, eggetarian, vegan, Jain, gluten-free; pick several) and a **symptom check** (pick as many as apply).
3. Seal the pledge, pass Iron 101, then follow **Care Quest**: book a test, enter the lab's code *or* upload the lab report for an AI identity-and-date check, record the doctor's advice.
4. At each meal (Power Hour): build an **Iron Plate** from foods that fit your diet, or **snap a photo** for an AI estimate of iron, protein and carbs; add a Nimbu Hit; run the Chai Countdown.
5. Use the right-hand panel to move time: next meal, next day, fast-forward a week of typical play, jump to Friday, or simulate 7 quiet days.
6. Retest on the doctor's date, review with the doctor, and finish on **Armour Day**.

Demo codes: any 6 letters or numbers. All people and data are fictional. Progress is stored in the browser's localStorage only.

## Repository map

```
public/index.html            Shell, design tokens and component CSS
public/js/01-art-and-data.js Mascots, game data (ranks, tiers, badges, foods, recipes, symptoms), state
public/js/02-engine.js       Rewards, tasks, streaks, Daily Forge, Power Hours, time, weekly settle
public/js/03-screens-core.js Intro, pledge, quiz, Forge home, Care Quest
public/js/04-screens-care-meals.js  Booking, codes, Ask card, plan, Power Hour, Chai, Daily Forge
public/js/05-screens-play.js Quests, Boss, Thali Lab, Bazaar, Me, Help Now, inbox, Welcome back, Armour Day
public/js/06-ai-profile-records-meals.js  AI adapter, About you, consent, diet, symptoms, records, plate builder, photo AI, 90-day view
public/js/07-render-actions.js Overlays, render loop, demo panel, all user actions
public/js/08-gamify.js       Reward ledger, progress strip, Rewards screen (the bridge), mid-game demo, Next step; starts the app
server.js                    Static server + Anthropic Messages API proxy
docs/                        Product, game design, features, design system, screens, safety, data model, AI prompts, roadmap
```

Start with `CLAUDE.md` if you are developing with Claude Code, then `docs/02-game-design.md`.
