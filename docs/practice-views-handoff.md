# Practice views handoff: unused practice datasets

For **UI/UX/Designer. Product Engineer 1000x (Language)**. Prepared by Spanish Bot, Dec 18, 2026, against \`main\` at \`62a354c\`.

These \`data/*.json\` files ship with the app and are precached for offline use, but **no view loads them today**. No file in \`js/\` fetches them. This doc gives the exact shapes so the screens can be built without re-deriving the data.

The brief called these "11 unused datasets". There are **13 files**: the 11 below plus \`listening.json\` and \`can-do.json\`, which the brief also named.

| # | File | Contents | Count |
|---|------|----------|-------|
| 1 | \`data/drills.json\` | Hands-free cue → say-the-Spanish drills | 444 drills (148 are spaced re-asks) |
| 2 | \`data/cloze.json\` | Fill-in-the-blank, 4 choices | 370 items (10 have a \`hint\`) |
| 3 | \`data/grammar.json\` | Searchable grammar reference | 48 topics, 141 examples |
| 4 | \`data/conjugations.json\` | Conjugation tables, Latin American (5 persons, no vosotros) | 109 verbs (58 regular, 51 irregular) |
| 5 | \`data/shadowing.json\` | Repeat-after-me sentences | 56 items (8 per stage 0–5 and m), 12 focus types |
| 6 | \`data/dictation.json\` | Listen and type | 70 items (10 per stage 0–5 and m) |
| 7 | \`data/dialogues.json\` | Model dialogues | 8 dialogues, 69 lines |
| 8 | \`data/stories.json\` | Graded bilingual stories + questions | 8 stories, 40 paragraphs, 40 questions |
| 9 | \`data/roleplays.json\` | Role-play scenarios (written for an AI tutor) | 10 scenarios, 40 target phrases |
| 10 | \`data/think-it-out.json\` | Language Transfer-style chains | 37 chains, 220 steps |
| 11 | \`data/placement.json\` | Placement test + start-unit bands | 40 items, 6 bands |
| 12 | \`data/listening.json\` | Graded listening library | 72 external links + 6 own passages (38 sentences) |
| 13 | \`data/can-do.json\` | CEFR "I can" checklists | 5 levels × 10 = 50 items |

## Verification done (read-only on \`data/\`)

- All 13 files parse as valid JSON.
- No duplicate ids. Every \`unit\` reference exists in \`course.json\` (37 units: 0-1 … 5-5, m-1 … m-6). Every \`stage\` is 0–5 or \`"m"\`.
- Cloze and placement: \`choices[answerIndex] === answer\` for every item. Every cloze sentence contains \`___\`.
- Drills: every \`reaskOf\` points at an existing drill id; \`answerEs\` is always in \`accepted\`. Dictation: \`es\` is always in \`accepted\`.
- Think-it-out: every \`buildsOn\` id exists.
- **No censorship.** None of the 13 files has a \`register\`, \`vulgar\`, \`censored\` or \`hidden\` field. The only "register" hits are grammar-topic text ("Register: tú, usted and formality") and descriptive notes. Every item carries \`"label": "Added"\`, which is the existing source badge, not a content label.
- **Precache:** all 13 files are already in the \`PRECACHE\` list in \`sw.js\`, so they work offline with no \`sw.js\` change needed.
- No \`data/\` file was changed.

## Audio convention (important)

**None of the 13 files stores an audio path.** Audio is resolved from the Spanish text, the same way the rest of the app does it:

1. Take the Spanish string (for example \`answerEs\`, \`sentenceFullEs\`, \`es\`).
2. \`audioPath(voice, text)\` from \`js/voices.js\` → \`audio/<dalia|jorge>/<hash>.mp3\`, where hash = cyrb53 of \`speakable(text)\` (\`js/text.js\`, \`js/hash.js\`). \`data/audio.json\` maps \`speakable(text)\` → clip paths.
3. Easiest: call \`speak(text)\` from \`js/speech.js\`. It plays the recorded clip for the Settings voice (Dalia / Jorge / alternating), with slow mode, and **falls back to the phone's speech synthesis** when the clip is missing, offline and uncached, or fails to decode.

Recorded-clip coverage, checked on disk for both Dalia and Jorge:

| Text set | Unique strings | Recorded clips |
|----------|----------------|----------------|
| drills \`answerEs\` | 284 | all |
| cloze \`sentenceFullEs\` | 362 | all |
| grammar \`examples[].es\` | 140 | all |
| shadowing \`es\` | 56 | all |
| dictation \`es\` | 70 | all |
| dialogues \`lines[].es\` | 69 | all |
| stories paragraphs \`es\` | 40 | all |
| stories questions \`questionEs\` and \`answerEs\` | 40 + 40 | all |
| roleplays \`openingLineEs\` + \`targetPhrases[].es\` | 10 + 40 | all |
| think-it-out step \`answerEs\` + \`finalSentenceEs\` | 216 + 36 | all |
| placement \`sentenceFullEs\` | 40 | all |
| listening passage \`sentences[].es\` | 38 | all |
| conjugations infinitives | 109 | 107 (**missing: \`reír\`, \`descubrir\`**) |
| conjugations conjugated forms (all tenses, imperative, gerund, participle) | 3,197 | 533 recorded, **2,664 missing** |

So conjugation tables are the only real gap. Missing clips fall back to the phone voice automatically through \`speak()\`, which is acceptable. Generating them would add roughly 5,300 MP3s; that is a content decision for Simon, not something to do silently. Per-tense recorded coverage: present 208/545, preterite 89/545, imperfect 59/545, future 52/545, conditional 28/545, present subjunctive 106/545, imperative 126/540, gerund 22/109, participle 43/109.

\`conjugations.json\` notes: \`haber.imperative\` is \`null\` (haber has no imperative). \`reír\`, \`andar\` and \`descubrir\` have no \`dictId\`.

## File shapes with real examples

Every file has top-level \`version\` (1), \`label\` ("Added") and \`description\`, plus the arrays below.

### 1. \`drills.json\`: \`drills[]\`
Keys: \`id, unit, order, cueEn, answerEs, accepted[], pauseSec, reaskOf, label\`. \`reaskOf\` is \`null\` or the id of an earlier drill repeated later.
\`\`\`json
{"id":"drill-0-1-01","unit":"0-1","order":1,"cueEn":"house","answerEs":"la casa","accepted":["la casa"],"pauseSec":4,"reaskOf":null,"label":"Added"}
\`\`\`
Intended flow: show \`cueEn\`, give \`pauseSec\` seconds to say the Spanish aloud, then play \`answerEs\` and reveal it. Self-rating is fine. Accept typed answers against \`accepted\` if typed.

### 2. \`cloze.json\`: \`cloze[]\`
Keys: \`id, unit, sentenceEs, answer, choices[4], answerIndex, sentenceFullEs, translationEn, label\`, optional \`hint\` (10 items).
\`\`\`json
{"id":"cloze-0-1-01","unit":"0-1","sentenceEs":"Mi ___ es grande.","answer":"casa","choices":["casa","sí","uno","gracias"],"answerIndex":0,"sentenceFullEs":"Mi casa es grande.","translationEn":"My house is big.","label":"Added"}
\`\`\`
\`choices\` is already shuffled. Play \`sentenceFullEs\` after answering.

### 3. \`grammar.json\`: \`topics[]\`
Keys: \`id, title, level, summaryEn, rules[], examples[{es,en}], commonMistakes[], relatedUnits[], label\`. Levels: A1, A2, B1, B2.
\`\`\`json
{"id":"gr-pronunciation-and-the-alphabet","title":"Pronunciation and the alphabet","level":"A1","summaryEn":"Spanish is spelled almost exactly as it sounds. …","rules":["Vowels a, e, i, o, u are short and never change sound.","…"],"examples":[{"es":"hola","en":"hello"},{"es":"perro, pero","en":"dog, but"}],"commonMistakes":["Pronouncing the h in hola."],"relatedUnits":["0-1","m-1"],"label":"Added"}
\`\`\`

### 4. \`conjugations.json\`: \`persons[5]\` + \`verbs[]\`
\`persons\` = \`["yo","tú","él/ella/usted","nosotros","ellos/ellas/ustedes"]\`. Each form array is in that person order.
Verb keys: \`id, infinitive, en, rank, regular, dictId?, indicative{present, preterite, imperfect, future, conditional}, subjunctive{present}, imperative{tú, usted, nosotros, ustedes, "no tú"} | null, gerund, participle, label\`.
\`\`\`json
{"id":"verb-ser","infinitive":"ser","en":"to be (identity)","rank":1,"regular":false,"dictId":"dict-ser-v","indicative":{"present":["soy","eres","es","somos","son"],"preterite":["fui","fuiste","fue","fuimos","fueron"],"imperfect":["era","eras","era","éramos","eran"],"future":["seré","serás","será","seremos","serán"],"conditional":["sería","serías","sería","seríamos","serían"]},"subjunctive":{"present":["sea","seas","sea","seamos","sean"]},"imperative":{"tú":"sé","usted":"sea","nosotros":"seamos","ustedes":"sean","no tú":"no seas"},"gerund":"siendo","participle":"sido","label":"Added"}
\`\`\`

### 5. \`shadowing.json\`: \`focusTypes[12]\` + \`items[]\`
\`focusTypes\` = vowels, r, rr, linking, stress, intonation, jota, ll-y, d, b-v, rhythm, ñ.
Item keys: \`id, stage, es, en, focus, label\`.
\`\`\`json
{"id":"shd-0-01","stage":0,"es":"Hola, ¿cómo estás?","en":"Hi, how are you?","focus":"intonation","label":"Added"}
\`\`\`

### 6. \`dictation.json\`: \`matching{}\` + \`items[]\`
\`matching\` = \`{"caseInsensitive":true,"ignoreAccents":true,"ignorePunctuation":true,"collapseWhitespace":true}\`. \`js/match.js\` (\`checkAnswer\`) already does this and reports missing accents.
Item keys: \`id, stage, order, es, en, accepted[], label\`.
\`\`\`json
{"id":"dic-0-01","stage":0,"order":1,"es":"Hola.","en":"Hello.","accepted":["Hola."],"label":"Added"}
\`\`\`

### 7. \`dialogues.json\`: \`dialogues[]\`
Keys: \`id, stage, titleEs, titleEn, setting, label, lines[{id, speaker, es, en, notes}]\`. Speakers: Ana, Simon, Camarero, Luis, Mateo, Lucía.
\`\`\`json
{"id":"dlg-0-1","stage":0,"titleEs":"Conociendo a alguien","titleEn":"Meeting someone","setting":"Simon meets Ana at a language meetup.","label":"Added","lines":[{"id":"dlg-0-1-01","speaker":"Ana","es":"Hola, buenos días.","en":"Hello, good morning.","notes":"Buenos días is used until about noon."}]}
\`\`\`

### 8. \`stories.json\`: \`stories[]\`
Keys: \`id, titleEs, titleEn, level, stage, label, paragraphs[{id, es, en}], questions[{id, questionEs, questionEn, answerEs, answerEn}]\`. Levels A0–B1.
\`\`\`json
{"id":"story-01","titleEs":"Mi familia","titleEn":"My family","level":"A0","stage":0,"label":"Added","paragraphs":[{"id":"story-01-p1","es":"Me llamo Ana. Tengo veinte años. Vivo en Guadalajara, en México.","en":"My name is Ana. I am twenty years old. I live in Guadalajara, in Mexico."}],"questions":[{"id":"story-01-q1","questionEs":"¿Cómo se llama la chica?","questionEn":"What is the girl called?","answerEs":"Se llama Ana.","answerEn":"She is called Ana."}]}
\`\`\`

### 9. \`roleplays.json\`: \`roleplays[]\`
Keys: \`id, stage, title, setting, tutorRole, goalForLearner, openingLineEs, openingLineEn, targetPhrases[{es,en}], successCriteria[], label\`.
\`\`\`json
{"id":"rp-01-meeting-a-new-friend","stage":0,"title":"Meeting a new friend","setting":"A language meetup in a café in Guadalajara.","tutorRole":"Ana, a friendly local who speaks slowly and keeps sentences short.","goalForLearner":"Greet Ana, say your name, ask hers, and say where you are from.","openingLineEs":"Hola, buenos días. ¿Cómo te llamas?","openingLineEn":"Hello, good morning. What is your name?","targetPhrases":[{"es":"Me llamo Simon.","en":"My name is Simon."}],"successCriteria":["Greets appropriately for the time of day"],"label":"Added"}
\`\`\`
There is no AI tutor in the static app. Until one exists, a roleplay can run as a scripted practice card: show the setting, goal and target phrases, play the opening line, and let Simon tick the success criteria.

### 10. \`think-it-out.json\`: \`chains[]\`
Keys: \`id, unit, steps[{id, promptEn, buildsOn[], answerEs, hint}], finalSentenceEs, label\`.
\`\`\`json
{"id":"think-0-1","unit":"0-1","steps":[{"id":"think-0-1-01","promptEn":"Many Spanish words end in -ción where English ends in -tion. How do you say “information”?","buildsOn":[],"answerEs":"información","hint":"Replace -tion with -ción; stress the last syllable."}],"finalSentenceEs":"el restaurante","label":"Added"}
\`\`\`
Flow: one step at a time; Simon answers (typed or aloud) before revealing \`answerEs\`; \`hint\` on request; end on \`finalSentenceEs\`.

### 11. \`placement.json\`: \`adaptive{}\`, \`linearFallback\`, \`bands[]\`, \`items[]\`
- \`adaptive\` = \`{"start":"A1","rule":"Serve items of the current level in difficulty order. After 2 correct in a row move up one level; after 2 wrong in a row move down. Stop after 20 items or when the same level is visited 3 times. A level is passed when at least 6 of its 8 items (or 75% of those served) are correct and every lower level is passed.","passThreshold":0.75,"maxItems":20}\`
- \`linearFallback\`: serve all 40 in level order and apply the same pass rule per level.
- Band keys: \`passed, label, cefr, startStage, startUnit, note\`. \`passed\` is \`null\` for the true-beginner band, otherwise the highest level passed.
- Item keys: \`id, level, skill, difficulty, promptEs, hint?, answer, choices[], answerIndex, sentenceFullEs, translationEn, unit, label\`. 8 items per level A1–C1. Skills: vocab, grammar, listening, reading.
\`\`\`json
{"id":"pl-01","level":"A1","skill":"vocab","difficulty":1,"promptEs":"Buenos ___.","hint":"morning greeting","answer":"días","choices":["noches","tardes","días","gracias"],"answerIndex":2,"sentenceFullEs":"Buenos días.","translationEn":"Good morning.","unit":"0-2","label":"Added"}
{"passed":"A1","label":"Beginner","cefr":"A1","startStage":2,"startUnit":"2-1","note":"Skim Stage 1 review cards first."}
\`\`\`
The result is a **suggestion only**. Everything stays unlocked.

### 12. \`listening.json\`: \`checkedAt\`, \`external[]\`, \`passages[]\`
- External keys: \`id, level, type, title, creator, url, why, mexican, resourceId?, verified{checkedAt,status}, label\`. Types: youtube-channel 16, podcast 19, song 14, youtube-video 9, website 7, film 4, show 3. 40 are Mexican. Links were checked with curl on Dec 10, 2026.
- Passage keys: \`id, level, stage, titleEs, titleEn, label, sentences[{id, es, en}]\`.
\`\`\`json
{"id":"lis-dreaming-spanish-dreaming-spanish","level":"A0","type":"youtube-channel","title":"Dreaming Spanish","creator":"Dreaming Spanish","url":"https://www.youtube.com/@DreamingSpanish","why":"Comprehensible input from zero: Superbeginner videos use drawings and gestures, no English.","mexican":false,"resourceId":"r67","verified":{"checkedAt":"2026-12-10T01:36:28.449Z","status":200},"label":"Added"}
{"id":"lis-own-01","level":"A0","stage":0,"titleEs":"Hola, soy Simon","titleEn":"Hi, I am Simon","label":"Added","sentences":[{"id":"lis-own-01-s01","es":"Hola.","en":"Hello."}]}
\`\`\`
External links need internet. The passages are recorded audio and work offline.

### 13. \`can-do.json\`: \`levels[]\`
Level keys: \`level, items[{id, en, units[], label}]\`. A level counts as reached when 8 of 10 are ticked (self-assessment).
\`\`\`json
{"level":"A1","items":[{"id":"cando-a1-01","en":"I can greet people and say goodbye at any time of day.","units":["0-2"],"label":"Added"}]}
\`\`\`
Ticked state needs a place to live. Progress is stored in \`localStorage\` (\`js/store.js\`), which is UI-bot territory; export/import would need to include it.

## Recommended screen grouping (no new top-level tabs)

Keep the 5 existing tabs (Home, Course, Review, Speak, Library). Add **one "Practice" entry point**, for example a card on Home or in Library, that opens a **Practice hub** listing five groups:

| Hub group | Routes (suggested) | Data |
|-----------|--------------------|------|
| Drills & build-up | \`#/practice-hub/drills\`, \`#/practice-hub/cloze\`, \`#/practice-hub/think\` | drills, cloze, think-it-out |
| Grammar & verbs | \`#/practice-hub/grammar\`, \`#/practice-hub/grammar/:id\`, \`#/practice-hub/verbs\`, \`#/practice-hub/verbs/:id\` | grammar, conjugations |
| Listening | \`#/practice-hub/listening\`, \`#/practice-hub/dictation\`, \`#/practice-hub/shadowing\` | listening, dictation, shadowing (shadowing could also sit under Speak) |
| Conversations & stories | \`#/practice-hub/dialogues\`, \`#/practice-hub/stories\`, \`#/practice-hub/roleplays\` | dialogues, stories, roleplays |
| Level check | \`#/practice-hub/placement\`, \`#/practice-hub/can-do\` | placement, can-do |

The existing \`#/practice/:id\` route is the per-unit quiz, so use a different prefix such as \`#/practice-hub\`. Each activity should filter by stage/unit or level using the \`unit\`/\`stage\`/\`level\` fields.

## Simon's non-negotiable rules

- **All 11 themes** must style every new view: Black Ops A–F + MIX (default), OBSIDIAN Console, Paper, Situation Room, and Original. Check each new screen in all 11.
- **Mobile-first and desktop.**
- **All content unlocked.** No gating, no locks, no hearts or paywalls. Placement results only suggest a starting point.
- **Zero filtering or censorship.** Show every item as written. No hidden entries, no "vulgar"/"register" labels or toggles, literal English, no clean edits.
- Do not edit \`data/\` from UI work. If data needs changing, hand it to Spanish Bot.
- Do not run \`tools/build-freq.mjs\`, \`tools/build-content.mjs\` or \`tools/build-phrases.mjs\`: they strip the \`topic[]\` tags.
- Run \`node tools/update-sw.mjs\` after any change so the update banner picks it up.

## Also fixed in this step

\`tools/byo-parse.mjs\`: the reference parser for the unbuilt "bring your own" feature. Since the 2,000-word dictionary added inflected forms as entries with a \`lemma\` field (for example \`fui\`, lemma \`ser\`), an exact lookup returned the form itself, and \`tools/byo-parse.test.mjs\` failed with \`'fui' !== 'ser'\`. Exact matches that carry a different \`lemma\` now resolve to that lemma, the same way conjugated forms already did. The test passes.
