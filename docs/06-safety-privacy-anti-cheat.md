# 06 · Safety, privacy and anti-cheat

## Medical safety

| Rule | Where it is enforced |
| --- | --- |
| Never diagnose, prescribe, or read or interpret test values | Copy everywhere; AI report prompt extracts identity and dates only and is told never to report values |
| Doctor makes every medical decision | Advice is recorded as one of four choices; plan details are never asked for |
| Danger signs pause the game | Help Now: any yes sets `S.paused`, shows a red bar and 108 |
| No medicine names on screen or lock screen | Plan labelled "My doctor's plan"; reminder says "Time for your plan." |
| Honest answers never cost points | Plan Check gives 5 XP for "took it", "missed" or "no plan today" |
| Missed tablets are never "fixed" by the game | Copy says to ask the doctor; no double-dose advice |
| No disordered-eating triggers | No calories, BMI, weight goals or "eat less"; height and weight optional and unscored; food features only add foods |
| Symptoms are not a diagnosis | Symptom check copy points to a test and a doctor |

## Privacy

- Health data (profile, symptoms, records, meals) is private to the player; for under-18s the consenting parent sees care steps and can view reports with the teen, but not food logs or quiz scores unless shared.
- Prototype: everything stays in the browser's localStorage; only 96 px thumbnails of uploads are stored. AI checks send the downscaled image to Claude for that one check.
- Production: encrypted storage, consent records, data minimisation and deletion on request in line with India's Digital Personal Data Protection Act, 2023 and its rules (verifiable parental consent for under-18s).

## Anti-cheat and loopholes

| Loophole | Rule that closes it |
| --- | --- |
| Fake food logs to farm coins | Self-report coins capped at 20 a week; real rewards rest on verified care steps |
| Same meal photo used again | SHA-256 duplicate check; photo plates earn the same XP as picked plates |
| Someone else's lab report | AI compares the name on the report with the profile name; mismatch is rejected |
| An old report passed off as new | Collection or report date must be within 30 days; older files go to medical history |
| A retest that is really the first test | Must be dated after the first verified test |
| Edited or doctored report | AI flags signs of editing; the file goes to review and the one-time code remains required |
| Same file uploaded twice | SHA-256 duplicate check across all uploads |
| Sharing or reusing a care code | Each code works once (prototype stores used codes; production: codes issued per player by the lab or clinic) |
| Several accounts | Production: one account per verified phone number; real rewards only after a verified test |
| Rule Breaker card or custom quest used to skip care | Both can change only food and learning tasks, from a fixed safe list |
| Endless Exam Mode | Up to 14 days at a time, twice a year |
| Guessing quiz answers for coins | Coins only from a Boss win or a correct Flash Raid; one answer per Flash Raid |
| Lying about medicine for points | Any honest answer earns the same XP |
| Rewards for being healthy, so people hide results | No reward depends on a blood value; a healthy result moves to the prevention path |
| Teen spending without permission | Real-world rewards need parent approval; no data top-ups in Junior mode |
| Parent over-monitoring | Parent sees care steps only |
| Too many notifications | 3 game nudges a day, quiet hours, smart skipping |
| Age entered falsely to avoid consent | Birthday and typed age are cross-checked; production: age verified with the parent's consent flow and the lab report's age |
