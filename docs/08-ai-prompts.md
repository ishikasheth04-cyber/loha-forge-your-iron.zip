# 08 · AI checks (Claude)

Both checks send one downscaled JPEG and a text prompt, and expect JSON only. Client: `askAI()` in `public/js/06-ai-profile-records-meals.js`. Server: `POST /api/ai` in `server.js` (Anthropic Messages API, model from `ANTHROPIC_MODEL`, default `claude-sonnet-5-5`). On claude.ai the page uses the artifact `sample` capability instead.

For production, move both prompts to dedicated server routes (`/api/check-report`, `/api/analyze-meal`) so clients cannot change them, validate the JSON against a schema, and log only the decision.

## 1. Lab report identity-and-date check

```
You check uploaded health documents for an anaemia-care app. Look at the image and answer with JSON only.
Never report, read out or interpret any test values, results, ranges or diagnoses. Extract identity and dates only.
Today's date: {YYYY-MM-DD}. The app user: name "{name}", age {age}, gender {gender}[, birthday {dob}].
Return: {"is_medical_document":bool,"document_type":"lab report|prescription|discharge summary|other|not medical",
"patient_name":string|null,"patient_age":string|null,"patient_gender":string|null,
"collection_date":"YYYY-MM-DD"|null,"report_date":"YYYY-MM-DD HH:MM"|null,"lab_name":string|null,
"name_matches_user":bool|null,"age_or_gender_conflict":bool,"signs_of_editing":bool,"editing_notes":string|null}
```

Decision rules applied in code (not by the model): see `docs/03-features.md` §5.

## 2. Meal photo estimate

```
You estimate nutrients from a meal photo for an iron-smart eating game in India. Answer with JSON only.
Never mention calories, weight loss or limits.
The user's diet: {diet list}. Identify each food, estimate its portion in grams, and estimate totals for the plate.
Return: {"is_food":bool,"items":[{"name":string,"grams":number}],"iron_mg":number,"protein_g":number,"carbs_g":number,
"has_vitamin_c_food":bool,"tea_or_coffee":bool,"diet_conflicts":[string],"tip":"one friendly sentence on adding iron or vitamin C"}
```

The user always confirms or corrects the estimate before it is logged. Estimates are labelled as approximate in the UI.

## Failure handling

No AI available, a rate limit or a parse error never blocks play: records are saved as "AI check offline" (care codes still complete tasks) and meals fall back to the plate builder.
