# 05 · Screens and flows

Images of each screen are in `docs/screens/`.

## Onboarding flow

```
Story intro (3 slides)
  → About you (name, gender, birthday or age, height, weight)
      → age < 14: blocked
      → age 14–17: Parent or guardian consent → (signed)
  → Food preferences (multi-select)
  → Symptom check (multi-select + other)
  → The Lohar's Pledge                       [T1 done]
  → Iron 101 quiz (5 questions, pass 4)      [T2 done, badge]
  → The Forge (home)
```

## Care flow (follow-up path)

```
Book a test (place + date)            [T3]
  → day of test: Test Code  or  upload lab report → AI identity/date check   [T4]
  → next day: Result ready notification
  → Doctor Code + advice (no follow-up / visit / more tests / plan)            [T5, Helmet]
      → no follow-up: prevention path
  → Ask-the-doctor card (3 questions)   [T6]
  → Clinic Code (+ was a plan prescribed?)  [T7]  · free Care Ride in Bazaar
  → Plan reminders (time, days of supply)   [T8]  → nightly Plan Check
  → 7 Plan Checks                       [T9]
  → Help Now quiz                       [T10, Chestplate]
  … Act 3 habits complete [T11–T16, Gauntlets] …
  → Book retest on the doctor's date    [T17]
  → Test Code or verified newer report  [T18]
  → Doctor Code review                  [T19]
  → Armour Day reflection               [T20, Shield, Armour Complete]
```

## Screen inventory

| ID | Screen | Key interactions | File |
| --- | --- | --- | --- |
| S1 | Story intro | 3 slides, skip | 03 |
| S2 | About you | Gender, birthday/age with live Junior detection, optional height and weight | 06 |
| S3 | Parent or guardian consent | Name, relationship, phone, SMS request, signed | 06 |
| S4 | Food preferences | Multi-select diets with live food suggestions | 06 |
| S5 | Symptom check | Multi-select chips, free text, non-diagnostic message | 06 |
| S6 | Pledge | Seal the Lohar's Pledge | 03 |
| S7 | Quiz | Iron 101, Help Now, Myth Busters, Mastery | 03 |
| S8 | The Forge (home) | Fog Meter, armour progress, Iggy, today's quests | 03 |
| S9 | Care Quest | Acts tabs, task list with the next "Go" | 03 |
| S10 | Book a test / retest | Place and date | 04 |
| S11 | Enter a code | Code, advice or prescription choice, "verify with report" | 04 |
| S12 | Health records | Upload report or history, AI status, extracted identity and dates | 06 |
| S13 | Ask-the-doctor card | Pick 3 questions | 04 |
| S14 | My doctor's plan | Plan Check, reminder time, days of supply, refill | 04 |
| S15 | Power Hour | Iron Plate builder, Snap my plate, recipes, Nimbu Hit, Chai Countdown | 04 + 06 |
| S16 | Meals you can make | Diet-filtered recipes | 06 |
| S17 | Chai Countdown | 60-minute ring, fast-forward (demo) | 04 |
| S18 | Daily Forge | Plate status, Nashta Check, Gyaan Card, Rule Breaker card | 04 |
| S19 | Quest Map | Tabs: 90 days, Today, Week (goal, boss, Thali, check-in, campaign), Season, Tiers | 05 + 06 |
| S20 | Friday Boss | HP bar, questions, perfect-fight badge | 05 |
| S21 | Thali Lab | Preset, base, iron, green, vitamin C | 05 |
| S22 | Loot Bazaar | Care Ride, skins, real-world items with rank, testing and parent gates | 05 |
| S23 | Me | Personal info, food, symptoms, records, consent, streaks, heatmap, badges, Rule Breaker, care circle, invite, Exam Mode | 05 |
| S24 | Help Now | Danger signs, pause, call 108 | 05 |
| S25 | Notifications | Inbox of care and game reminders | 05 |
| S26 | Welcome back | After 7 quiet days; Comeback quest | 05 |
| S27 | Armour Day | Reflection, certificate | 05 |
| Overlays | Quick log sheet, Flash Raid, rank up, armour forged, badge, Mystery Chest, lock-screen banner | 07 |
