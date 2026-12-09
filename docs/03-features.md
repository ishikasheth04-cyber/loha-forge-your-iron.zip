# 03 · Feature specifications

## 1. About you (personal information)

Screen `profile` (onboarding step 1, editable later from Me).

| Field | Rules |
| --- | --- |
| Name | Required. Hint: "As it appears on your lab report" (used to match uploaded reports). |
| Gender | Required: Female, Male, Prefer not to say, Other (optional free text). Drives the "Heavy periods" symptom option and period-related campaign copy. |
| Birthday | Optional date picker, cannot be in the future. When set, age is worked out from it and the age field becomes read-only. |
| Age | Typed in years when no birthday is given. If both exist and differ, the birthday wins and the user is told. |
| Height (cm or ft + in), weight (kg or lbs) | Optional. Stored in cm and kg, shown in the chosen unit with the other alongside. Private. Never used for scores, rankings, BMI or targets; kept only to share with a doctor if the user chooses. |
| Forge colour | Onboarding only; cosmetic. |

Age logic (live as the user types):

- Under 14: blocked with "LOHA is for ages 14 and up. Please ask a doctor about care for younger children."
- 14 to 17: "Under 18: Junior mode turns on." The next screen is **Parent or guardian consent**, automatically.
- 18 and over: adult mode.

Re-checking: editing the birthday later re-evaluates Junior mode; if a player becomes 18 the account moves to adult mode with their own consent (roadmap).

## 2. Parent or guardian consent (under 18)

Fields: parent's name, relationship (Mother, Father, Guardian), 10-digit mobile number. "Send consent request" sends an SMS link (simulated); the parent confirms identity and signs (simulated by "Parent signed (demo)"). Play cannot start until consent is recorded.

Parental controls shown and enforced: copy of care reminders; sees care steps only (never food logs or quiz scores unless the teen shares); approves every real-world reward; 20 minutes of play a day with nudges stopping at 9 pm; can view uploaded reports with the teen.

## 3. Food preferences

Multi-select: Vegetarian, Non-vegetarian, Eggetarian, Vegan, Jain, Gluten-free. Base diets (vegetarian, non-vegetarian, eggetarian, vegan) are mutually exclusive; Jain and Gluten-free combine with any base. The food list, recipes and AI photo checks all respect these choices. Function: `dietOk(food, diet)`.

## 4. Symptom check (multi-select, repeatable)

Onboarding step 3 and a weekly check-in (Quests › Week). The player taps as many as apply in the last two weeks, plus free text:

Tired most days · Breathless on stairs or walking · Dizzy or light-headed · Pale skin, lips or inner eyelids · Fast or pounding heartbeat · Headaches · Cold hands and feet · Brittle or spoon-shaped nails · More hair fall than usual · Cracks at the corners of the mouth · Sore or smooth tongue · Craving ice, clay or chalk · Restless legs at night · Hard to concentrate · Dry or rough skin · Dry eyes · Getting sick often · Heavy periods (hidden when gender is male).

Response copy never diagnoses: "Some of these can come from low iron, and many have other causes. Only a blood test and a doctor can tell." Danger signs are not in this list; they live in Help Now. Each check-in is stored privately with its programme day so trends can be shown to a doctor.

## 5. Health records with AI verification

Screen `records` (Me › Health records, or from a T4/T18 code screen: "No code? Verify with my lab report").

Two upload buttons: **Lab report** and **Medical history**. Accepts images (camera on phones) and PDFs (first page rendered with pdf.js). Max 15 MB.

Verification pipeline (`handleUpload` in file 06):

1. **Duplicate check**: SHA-256 of the file bytes. A file already uploaded is rejected: "Each file counts once."
2. **Preview**: the image is downscaled (max 1280 px) for the check; only a 96 px thumbnail is stored.
3. **AI identity-and-date check** (Claude, image input; prompt in `docs/08-ai-prompts.md`) returns document type, name on report, age and gender on report, collection date, report date and time, lab name, whether the name matches the user, any age or gender conflict, and signs of editing. **It never returns or interprets test values.**
4. **Decision rules**:

| Result | Condition |
| --- | --- |
| Rejected | Not a medical document; name does not match the profile; date in the future; duplicate file |
| Needs review | Signs of editing; age or gender conflict; no date found; a "retest" not newer than the first test |
| Medical history | Uploaded as history, or dated more than 30 days ago, or a report after T4 that is not the retest |
| Verified new report | Own name, dated within 30 days, no conflicts |

5. **Effects**: a verified new report after T3 completes **T4** (+300 XP, 30 coins). During Act 4 a verified report newer than the first test completes **T18**. File metadata shown to the user: upload time and the file's own modified time.
6. **Offline**: without AI, the file is saved as "AI check offline"; the care team's one-time code remains the way to complete the task.

Production: run the check server-side, keep originals encrypted, add lab-signed QR or digital signature verification, and route "needs review" to a human (see roadmap).

## 6. Meal logging: Iron Plate builder, recipes and photo AI

Inside each Power Hour:

- **Plate builder**: foods filtered by diet, each with a household serving and approximate iron (mg), protein (g) and carbs (g). +/− portions (0 to 5). Live totals for iron, protein and carbs. No calories, ever.
- **Meals you can make**: 10 recipes filtered by diet, each with ingredients, time, a vitamin C tip and approximate iron; tapping one fills the plate.
- **Snap my plate**: camera or photo upload. Duplicate photos are refused. Claude identifies foods, estimates grams, iron, protein and carbs, flags tea or coffee with the meal (prompting a Chai Countdown), flags foods outside the user's diet, and gives one tip on adding iron or vitamin C. The user confirms ("Looks right · log this plate"); otherwise they edit using the builder.
- Logging a plate stores items and nutrient estimates in `S.mealLog`, counts towards the Daily Forge Iron Plate, T11 and Triple Strikes. XP is the same whether the plate was picked or photographed (no extra reward for photos, so there is no incentive to fake them).

Nutrient values in `FOOD` are approximate prototype values; replace with the Indian Food Composition Tables (IFCT 2017, NIN) before launch.

## 7. Self-paced 90-day programme

- Quests › **90 days** shows Day N of 90, the four Acts with suggested day ranges, progress per Act and a pace message ("Suggested pace: 9 tasks by now; you have 7"). No task is ever locked by date except care steps set by the doctor (retest date).
- The Season Pass spans the programme. After day 90 the counter continues ("day 104") so slower players keep going without penalty.
- Armour Day happens when the 20th task is done. Armour Renewal (after the programme) brings a check-in at the doctor's next date.

## 8. Help Now

Four yes/no danger-sign questions. Any yes pauses the game (red bar across every screen), shows "Please see a doctor now" and a call button for 108. "I'm safe · resume" unpauses. Never shows medical advice beyond seeking care.

## 9. Notifications (simulated as lock-screen banners and an inbox)

Medicine plan reminder ("Time for your plan. Tap Taken or Snooze."), refill 3 days before supply runs out, appointment the day before, result ready, Power Hour nudges (max 3 game nudges a day), streak reminder at night (not for Junior), Friday Boss, new week, new campaign, new Season. Care reminders always arrive, including in Exam Mode.
