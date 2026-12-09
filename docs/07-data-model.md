# 07 · Data model (prototype state `S`)

Stored as JSON in `localStorage['loha-play-v2']`. Defined in `fresh()` in `public/js/01-art-and-data.js`.

```js
{
  v: 2, scr, tab, qtab,                  // version, current screen, nav tab, quest tab
  start,                                 // programme day 1 (UTC midnight, ms)
  day, slot,                             // programme day; 0 breakfast, 1 lunch, 2 dinner, 3 night
  name, col, pledge,
  P: {                                   // personal information
    gender, genderOther, dob, age,       // age derived from dob when present
    height, weight,                      // optional, never scored
    diet: ['v'|'n'|'e'|'vg'|'j'|'gf'],
    pName, pRel, pPhone, consent, sent, approved   // parent consent (under 18)
  },
  sym: [{ day, list: [string], other }], // symptom check-ins
  records: [{ id, kind: 'report'|'history', name, up, mod, thumb, status, why: [string], ai: {...} }],
  hashes: [sha256],                      // every uploaded file and meal photo
  mealLog: [{ day, slot, items, fe, pr, cb, photo }],
  xp, sxp, coins, streak, best, freezes, examLeft, examUses, paused,
  T: { 1: true, … 20: true },            // armour tasks
  advice, path: 'follow'|'prev', booked, bookedRe, bookedReal, testDay, resultDay, firstTest, prescribed, askQs, usedCodes,
  plan: { on, time, supply },
  cnt: { chai, nimbu, plate, nashta, gyaan, forge, triple, thali, plan, goals, energy, boss, forgeSinceT5, early },
  d: { plate, nashta, gyaan, bonus, meals: { [slot]: { plate, nimbu, chai, triple, fe } }, plan, rule, gyaanI, nudges },
  w: { target, set, forges, boss, energy, family, selfCoins, fog, rule, idea, thali },
  camp: { m, done: [0..3], finished },
  season, claims, owned, equip, disc, chestIn, badges, inbox, unread, banner, queue, pending,
  quiz, boss, flash, sheet, plateQ, photo, photoPlate, recipeTip, busy, recFor, comeback, mastery, masterWin, fame, myQuest, hist
}
```

## Production entities (suggested)

| Entity | Key fields |
| --- | --- |
| User | id, phone (verified), name, gender, dob, junior flag, created |
| ParentConsent | user_id, parent name, relationship, phone, method, signed_at, revoked_at |
| Profile | diet[], height, weight (encrypted, optional) |
| SymptomCheckin | user_id, day, items[], other, created |
| HealthRecord | user_id, kind, storage_key (encrypted), sha256, file_modified, uploaded_at, ai_result (identity and dates only), status, reviewer |
| CareCode | code, issuer (lab or clinic), type (test, doctor, clinic, retest), issued_to user_id, used_at |
| Task | user_id, task_no, done_at, evidence (code or record id) |
| MealLog | user_id, day, slot, items[], iron_mg, protein_g, carbs_g, photo_record_id |
| Ledger | user_id, kind (xp or coin), amount, reason, self_reported, created |
| Redemption | user_id, item, coins, parent_approved_at, sponsor_code |
