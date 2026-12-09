# 02 · Game design

All values are design proposals; change them in `public/js/01-art-and-data.js` and the engine together.

## Story

- **Thakaan**: a grey fog of tiredness. The **Fog Meter** on the Forge shows how much was cleared this week (resets each Monday).
- **Iggy**: a cheerful spark from the forge. One contextual line after key actions, always naming the health reason.
- **Iron Armour**: Helmet, Chestplate, Gauntlets, Shield. Forged piece by piece; never taken away.
- **Thakaan Rakshas**: the Friday Boss, the fog given a face.

## Main campaign: 20 tasks

| Act | Tasks |
| --- | --- |
| 1 · Spot It · Helmet | T1 Create your Lohar (About you, food preferences, symptom check, pledge; Junior: parent consent) · T2 Pass Iron 101 · T3 Book a test (camp, lab or clinic) · T4 Give your sample: Test Code from the lab **or** a verified lab report upload · T5 Record the doctor's advice with a Doctor Code |
| 2 · Treat It · Chestplate | **Follow-up path:** T6 Ask-the-doctor card · T7 Clinic visit (Clinic Code) · T8 Set plan reminders if prescribed (auto-complete if no plan) · T9 First 7 Plan Checks (or 7 Daily Forges without a plan) · T10 Help Now quiz. **Prevention path** (doctor advised no follow-up): T6 Myth Busters quiz · T7 14 Daily Forges · T8 3 Thali Lab plates · T9 2 check-ins · T10 Help Now quiz |
| 3 · Fuel It · Gauntlets | T11 First Iron Plate · T12 21 Chai Countdowns · T13 30 Nimbu Hits · T14 3 Thali Remixes · T15 5 Triple Strikes · T16 4 Weekly Forge Goals met |
| 4 · Beat It · Shield (opens when Acts 2 and 3 are forged) | **Follow-up path:** T17 Book the retest on the doctor's date · T18 Retest: Test Code or verified report newer than the first test · T19 Review with the doctor (Doctor Code). **Prevention path:** T17 Finish a monthly campaign · T18 Beat a Master-tier Boss · T19 Vajra Mastery Quiz. **Everyone:** T20 Armour Day reflection |

Act 3 counters run from day 1, so habits build while care steps happen.

## Challenge layers

| Layer | Challenges | Reward |
| --- | --- | --- |
| Power Hour (breakfast, lunch, dinner) | Iron Plate (first of the day counts for the Daily Forge: 10 XP; later plates 5 XP + 1 coin) · Nimbu Hit (5 XP, 1 coin) · Chai Countdown, 60 minutes (5 XP, 1 coin) · Triple Strike, all three at one meal, from Glow tier (+10 XP, 2 coins) | Fog cleared, streak progress |
| Surprise | Flash Raid: one question at a random meal hour (30% chance) | 5 XP and 5 to 20 coins |
| Daily Forge (resets at midnight) | Iron Plate · Nashta Check (breakfast before first class or work) · Gyaan Card (one fact, one question) | +5 XP, 2 coins and a Hot Streak day when all three are done |
| Plan Check (only with a prescribed plan) | "Took it", "missed" or "no plan today" | 5 XP for any honest answer |
| Weekly | Weekly Forge Goal 3 / 5 / 7 (Novice / Expert from Glow / Master from Furnace): 40 / 60 / 80 XP + 5 coins · Friday Boss: 30 XP, 3 coins (Master 6) · Thali Remix: 40 XP, 4 coins · Energy and symptom check-in: 10 XP · Family Plate (Junior): 40 XP | Settles Sunday night |
| Monthly | Campaign on the Indian calendar, 4 tasks | 150 XP, 50 coins; campaign chest 20 to 60 coins from Blaze |
| Programme | 30-tier free Season Pass across the 90 days (one tier per 150 XP), Armour Day | See Season Pass |
| Care steps | Test 300 XP + 30 coins · Doctor advice 100 + 10 · Clinic follow-up 300 + 30 · Retest 300 + 30 · Retest review 100 + 10 | Verified by code or report |

Coins from self-reported actions are capped at 20 a week, so most real-world value comes from verified care steps.

## Ranks and tiers

| Rank | XP | Tier | New challenges | Rewards | Perks |
| --- | --- | --- | --- | --- | --- |
| 1 Kachcha Loha (raw ore) | 0 | Spark | One Iron Plate, one Chai Countdown, Novice Boss | Standard XP and coins | Starter avatar; Iggy guides every step |
| 2 Tapta Loha (heated) | 1,000 | Glow | Triple Strikes, Expert Boss, weekly goal of 5 | +10 XP, 2 coins per Triple Strike; 60 XP goal | Store tier 2; Glow aura; one extra Streak Freeze a month |
| 3 Dhala Loha (cast) | 3,000 | Blaze | Five Forges a week, three Chai Countdowns a day | Campaign chest 20 to 60 coins | Store tier 3; 10% off one item a month; early Season access |
| 4 Faulad (steel) | 6,000 | Furnace | Thali Lab week, Master Boss | Master Boss 6 coins, Master frame; 80 XP goal | Maratha Steel skin; create your own quest |
| 5 Vajra (thunderbolt) | 9,000 | Vajra | Mastery Quiz | 300 XP; Vajra badge | Hall of Fame (opt-in, rank only); Health Champion certificate |

## Reward visibility (the bridge)

- A progress strip on every screen with the top bar: level, XP to the next rank, armour tasks and XP earned today (daily target 50 XP, display only).
- The Rewards screen shows the bridge in four steps: real step, XP and coins, armour, rank and Season tiers, then real-world rewards; plus where XP came from (care, habits, learning), next unlocks, what each step earns, and a ledger of recent rewards.
- Care steps worth 100 XP or more open a full reward card.

## Quizzes and the Friday Boss

Quizzes use four options and applied questions: Iron 101 pass 6 of 8, Help Now 5 of 6, Myth Busters 5 of 6, Mastery 7 of 8. The Boss has 50, 60 or 70 HP by tier and the player has 3 hearts; a wrong answer costs a heart and at zero the Boss escapes (retry, nothing lost).

## Streaks and recovery

- **Hot Streak**: consecutive days with a full Daily Forge. Best streak is kept forever.
- **Streak Freeze**: 2 a week (plus one a month from Glow), used automatically on a missed day.
- **Exam Mode**: freezes the streak and pauses game nudges for up to 14 days, twice a programme year; care reminders continue.
- **Welcome back** after 7 quiet days: nothing earned is lost; one small Comeback quest (a Daily Forge) earns Comeback Kid.

## Variable rewards

- Flash Raids at random meal hours (variable interval).
- Mystery Chest after a random 3 to 6 Daily Forges (variable ratio): 10 to 40 coins, an avatar aura, or 10% off one store item.

## Badges (17)

Iron 101 · Spot It · Rakshas Slayer (Boss with no wrong answer) · Chai Champion (21) · Nimbu Ninja (30) · Nashta Nawab (21) · Triple Threat (5) · Thali Artist (3) · Myth Buster · Steady Hand (28 Plan Checks, any honest answer) · Rule Breaker (idea adopted) · Comeback Kid · Family Chef (Junior) · Friend Link · Armour Complete · two hidden (Early Bird: 7 breakfasts logged in the morning window; Fog Buster: 100% fog cleared in a week).

## Season Pass (free, 30 tiers across the programme)

Tier 5: 50 coins · 10: Chola Bronze armour skin · 15: Fruit and Pulse Basket coupon (if sponsored) · 20: 100 coins · 25: animated forge flame · 30: Season armour skin.

## Loot Bazaar

| Item | Coins | Opens | Junior |
| --- | --- | --- | --- |
| Mumbai Neon armour skin | 150 | Rank 1 | Yes |
| Lohar kurta outfit | 80 | Rank 1 | Yes |
| Care Ride, Rs 50 ride credit to clinic or lab | Free | When the doctor advises follow-up or a retest | With a parent |
| Loha Thali (partner canteen) | 200 | Rank 2 and tested | Parent approves |
| Fruit and Pulse Basket, Rs 50 coupon | 250 | Rank 2 and tested | Parent approves |
| Data Booster, 1.5 GB | 300 | Rank 2 and tested | Not in Junior mode |
| Book and Stationery, Rs 150 | 400 | Rank 2 and tested | Parent approves |
| Movie Night, Rs 100 off | 500 | Rank 3 | Parent approves |
| Sports Kit, Rs 200 | 700 | Rank 3 | Parent approves |

No cash, supplements or junk food. Sponsors see only anonymous redemption codes. Spending never lowers rank.

## Player types (design and marketing lens; never shown or chosen)

| Type | Elements that help them play well | Reached in marketing through |
| --- | --- | --- |
| Achiever | Armour progress bars, ranks, badge collection, tiers with a finish line (Armour Day certificate) | Rank ladder and certificate |
| Reward seeker | XP and coins shown up front, Loot Bazaar tied to verified care, Flash Raids and chests, Season Pass | Care Ride, Bazaar, Season prizes |
| Disruptor | Own Weekly Forge Goal, Rule Breaker card (swap a learning task for a safe challenge), idea box, own quest at Furnace, Myth Busters | Myth Busters |

## Theory links

Habit loop at every meal; goal-gradient (always show the next finish line; Kivetz et al., 2006); self-determination theory (choice, competence, connection; Ryan & Deci, 2000); flow via tiers (Sweetser & Wyeth, 2005); overjustification managed by moving from real-world rewards to mastery and status as ranks rise (Deci et al., 1999); Hexad user types (Tondello et al., 2016); text-message reminders and adherence (Thakkar et al., 2016).
