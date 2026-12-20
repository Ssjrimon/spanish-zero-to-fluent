# Spanish With Paul Mini Courses: what was added

Added by Spanish Bot after Simon asked for all of the Spanish With Paul mini courses and Paul’s sentence-building drills (“Yes all of it”). Source: the 14 videos in Simon’s “Spanish With Paul Mini Courses (course)” playlist in the playlist audit.

Only `data/` and `docs/` changed. No UI files (`js/`, `css/`, `index.html`, `sw.js`) were modified.

## Verification
- Every video was checked with `yt-dlp` metadata (title, channel, duration, description, chapters) and YouTube oEmbed (HTTP 200). English auto-captions were downloaded for Mini Courses 1–10 to confirm the patterns Paul actually drills.
- Mini Course topics below come from those descriptions, chapters and captions. Nothing was guessed from titles alone.
- `OG5c5s-t7R8` (“Learn Spanish” in the playlist) is a real lesson: **“Learn Spanish Lessons - 2000 Words In Just Minutes A Day!”** (7:07), Paul’s vocabulary-pattern lesson. It was included.
- `yXPobdiiJGY` (saved in the playlist as “Monday's Spanish Lesson - Spanish With Paul”) is really **“The SUPER USEFUL Present Progressive Tense - Spanish With Paul”**. It was already in `resources.json` as `r263`, so it was not duplicated there. It was missing from `listening.json`, so it was added there and linked to `r263`.
- `WgQOcN_zBBk` (“Learn Spanish - The Essentials Series”) is **“Learn Spanish Essentials (1): Once, Twice, Three Times”** (2:34).

## Counts added

| File | Before | After | Added |
| --- | --- | --- | --- |
| `data/resources.json` | 319 | 331 | **12** (`r320`–`r331`) |
| `data/listening.json` (`external[]`) | 275 | 288 | **13** |
| `data/drills.json` | 444 | 506 | **62** |
| `data/think-it-out.json` | 37 chains | 47 chains | **10 chains** (67 steps) |
| `data/techniques.json` | 20 | 21 | **1** (+ Mini Course links added to `tech-sentence-patterns`) |

Mini Course 1 (`gBJMt1_xjTM`) was already `r264` and already in `listening.json`. It was not duplicated. Its Library name now says “Mini Course 1”, and its note describes what it teaches.

## Videos added to Library (`resources.json`) and Listening (`listening.json`)

| Resource | Name | URL | Length | Level | What it covers |
| --- | --- | --- | --- | --- | --- |
| r320 | Spanish With Paul – Mini Course 2 | https://www.youtube.com/watch?v=VLGhEfLB_Tk | 32:30 | Zero to A1 | Mini Course 2: me gusta / me gustaría, new modal verbs and everyday vocabulary, past-tense phrases with “fue” (it was), doing things “yo mismo/yo misma”, and longer sentences that reuse Mini Course 1. |
| r321 | Spanish With Paul – Mini Course 3 | https://www.youtube.com/watch?v=fxb-O2xPRso | 39:04 | A1 | Mini Course 3: moves from “I” to he/she/it (puede, quiere, tiene que, le gustaría), calling someone (llamarme), “él mismo / ella misma”, esperar (to wait / wait for me) and “ya no” (anymore). |
| r322 | Spanish With Paul – Mini Course 4 | https://www.youtube.com/watch?v=Hx54i93bRgM | 35:33 | A1 | Mini Course 4: the “you” forms of the power verbs (quieres, puedes, tienes que), decir and explicar, why / the reason why (por qué, la razón por la que), object pronouns me/te/le hooked onto verbs (decirte, llamarle, darte), and “what happened” (lo que pasó). |
| r323 | Spanish With Paul – Mini Course 5 | https://www.youtube.com/watch?v=ekxnE5Yazu4 | 35:49 | A1 to A2 | Mini Course 5: Paul’s “magic trick” for the past, acabar de + verb (“I just…”), with object pronouns (acaba de decirme), que (“that”), and review of Mini Courses 1–4 in longer sentences. |
| r324 | Spanish With Paul – Mini Course 6 | https://www.youtube.com/watch?v=aw_1ZNeGGd8 | 32:05 | A1 to A2 | Mini Course 6: nadie, alguien and todo el mundo (no one, someone, everyone), the new modal verb debería (should), “no sé si…” and “para mí está bien así”, and three-verb stacks like “debería poder hacerlo”. |
| r325 | Spanish With Paul – Mini Course 7 | https://www.youtube.com/watch?v=BOlEJbq43bI | 33:23 | A1 to A2 | Mini Course 7: the “we” forms podemos, queremos and tenemos que, going there (ir allí), entonces (“so”), urgente, and natural word order with time words after “si” (si mañana…). |
| r326 | Spanish With Paul – Mini Course 8 | https://www.youtube.com/watch?v=E1crvxg5y0s | 30:42 | A1 to A2 | Mini Course 8: tengo ganas de (I feel like), me pregunto (I wonder), dónde está, and the “they” forms pueden, quieren and tienen que, completing the power verbs can / want / have to. |
| r327 | Spanish With Paul – Mini Course Test | https://www.youtube.com/watch?v=PBNnXsVeaes | 32:05 | A1 to A2 | Mini Course Test: a compilation of translation questions reviewing Mini Courses 1–8, to check whether to revise or move on to Mini Course 9. |
| r328 | Spanish With Paul – Mini Course 9 | https://www.youtube.com/watch?v=ThcU0KWJCUk | 33:41 | A1 to A2 | Mini Course 9: the easy future with voy a + verb, “entonces” linking sentences, verb stacking (voy a poder hacerlo), intentar, and polite phrases (gracias por…, ¿alguien puede ayudarme, por favor?). |
| r329 | Spanish With Paul – Mini Course 10 | https://www.youtube.com/watch?v=Pc9ND3-sAxc | 27:57 | A1 to A2 | Mini Course 10: va a for he/she/it is going to (and someone/no one/everyone is going to), pasar (to happen), qué significa (what it means), and the -ant → -ante vocabulary trick for free words. |
| r330 | Spanish With Paul – Learn Spanish Lessons - 2000 Words In Just Minutes A Day! | https://www.youtube.com/watch?v=OG5c5s-t7R8 | 7:07 | A1 to B1 | Short Spanish With Paul lesson (from Simon’s Mini Courses playlist): “Spanish Vocabulary Genius”, turning thousands of English words into Spanish with word-ending patterns (the same Latin-roots trick previewed in Mini Course 10). |
| r331 | Spanish With Paul – Learn Spanish - The Essentials Series: "Once, Twice, Three Times" | https://www.youtube.com/watch?v=WgQOcN_zBBk | 2:34 | A1 | The Essentials Series, part 1: saying once, twice, three times (una vez, dos veces, tres veces) for sentences like “I tried 3 times” or “She called me twice”. |

Listening also got “The SUPER USEFUL Present Progressive Tense - Spanish With Paul” (`yXPobdiiJGY`, `resourceId` `r263`).

Schemas match existing entries: resources `id, type, name, by, level, region, href, use` (`type` = “TV, film & YouTube”, `region` = “Neutral”); listening `id, level, type, title, creator, url, why, mexican, resourceId, verified, label` (`type` = “youtube-video”).

## Paul’s progressive sentence-building drills

### Mini Course progression (verified)
1. **Mini Course 1**: es / no es + descriptions (normal, importante, perfecto, fantástico), para mí, necesito, quiero, tengo que, puedo, saber si, time words.
2. **Mini Course 2**: me gusta / me gustaría, fue (it was), yo mismo/a, longer sentences reusing course 1.
3. **Mini Course 3**: he/she/it (puede, quiere, tiene que, le gustaría), llamarme, él mismo / ella misma, esperar, ya no / más (anymore).
4. **Mini Course 4**: you (quieres, puedes, tienes que), decir, explicar, por qué / la razón por la que, pronouns me/te/le on verbs (decirte, llamarte, darte), lo que pasó.
5. **Mini Course 5**: acabar de (“I just…”), acaba de decirme que…, que.
6. **Mini Course 6**: nadie, alguien, todo el mundo, debería (should), no sé si, three-verb stacks (debería poder hacerlo).
7. **Mini Course 7**: we (podemos, queremos, tenemos que), ir allí, entonces, urgente, time word after si.
8. **Mini Course 8**: tengo ganas de, me pregunto, dónde está, they (pueden, quieren, tienen que).
9. **Mini Course 9**: voy a + verb, entonces, verb stacking (voy a poder hacerlo), intentar, polite phrases.
10. **Mini Course 10**: va a (he/she/it is going to), pasar (happen), qué significa, -ant → -ante vocabulary trick.
- **Mini Course Test** reviews courses 1–8. **Essentials 1** teaches una vez, dos veces, tres veces.

### Think It Out (`data/think-it-out.json`): 10 chains, 67 steps
`think-paul-mc1` … `think-paul-mc10`. Each chain starts from a short prompt and stacks chunks into a longer sentence, the same way Paul builds sentences. The first step of each chain is prefixed “Spanish With Paul Mini Course N:”. Each chain uses an **existing course unit** so the stage filter, the label and the “Open unit →” link all work:

| Chain | Unit |
| --- | --- |
| think-paul-mc1 | 0-4 |
| think-paul-mc2 | 2-2 |
| think-paul-mc3 | 1-6 |
| think-paul-mc4 | 2-1 |
| think-paul-mc5 | 2-5 |
| think-paul-mc6 | 3-4 |
| think-paul-mc7 | 1-3 |
| think-paul-mc8 | 2-2 |
| think-paul-mc9 | 1-6 |
| think-paul-mc10 | 1-6 |

### Hands-free drills (`data/drills.json`): 62 drills
6 drills per Mini Course 1–10 plus 2 Essentials drills (`drill-paul-mc1-01` … `drill-paul-mcess-02`). Each cue starts with “(Paul Mini Course N)”. They are filed under the same units as the chains (Essentials under 0-3), with `order` continuing after each unit’s existing drills. Schema: `id, unit, order, cueEn, answerEs, accepted, pauseSec, reaskOf, label`. `pauseSec` scales with sentence length (4–7).

Spanish is neutral Latin American and uncensored. Answers follow Paul’s wording; common variants are in `accepted` (for example “así que” for “entonces”, “Voy a llamarle” for “Voy a llamarlo”, ocupada for female speakers).

## Technique (`data/techniques.json`)
- New: `tech-paul-progressive-sentence-building`, “Spanish With Paul: Progressive Sentence-Building (Chunk Stacking)”, with steps that point to Think It Out and Hands-free drills, and sources linking Mini Courses 1–10, the Test, Essentials 1 and “How To Build Sentences In Spanish (Episode 1)”.
- `tech-sentence-patterns` now also links the Mini Courses and mentions the new technique.

## UI status and notes for @UI/UX/Designer. Product Engineer 1000x (Language)
1. **No UI change is required for the content to show.** New videos use existing types and appear in Library → “TV, film & YouTube” and Practice Hub → Listening. The new chains appear in Think It Out’s chain dropdown (All stages, or their stage), labelled by their unit. The new drills appear in Hands-free drills under All, their stage, or their unit. The new technique appears in Practice Hub → Techniques.
2. **There is no dedicated “Spanish With Paul” set or filter.** A new unit id would not appear in the drills unit dropdown (it is built from `course.json` units) and would make Think It Out’s “Open unit →” link show “Unit not found.” So the Paul items are filed under existing units and marked in their text. An optional UI improvement: a “Spanish With Paul” filter or grouping in Think It Out and Drills (for example by id prefix `think-paul-` / `drill-paul-`), or an optional `title` field on chains used as the dropdown label.
3. The Practice Hub cards hard-code “444 drills” and “37 chains” in `js/views/practice-hub.js`. Those counts are now 506 and 47. Optional fix: compute them from the data.
