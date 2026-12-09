# Feature shortlist (from Simon's language apps)

One best feature per app, for Simon to approve. Status: APPROVED by Simon 2026-12-08 ("All of it"), plus short bilingual stories (SpanishPod101/Blinkist) and Mondly role-play scenes.

| App | Feature | What it does in our app | New content needed |
|---|---|---|---|
| Language Transfer | Think-it-out prompts | Tutor asks Simon to build a sentence from parts he knows before revealing it | Prompt sets per unit (Spanish Bot) |
| Pimsleur | Hands-free audio drill | English cue, pause to answer aloud, Spanish answer plays; spaced repeats; works screen-off | Drill scripts + audio (Spanish Bot) |
| Clozemaster | Cloze sentences | Fill-the-blank on real sentences, most common words first | Uses existing vocab/sentences |
| Busuu | Corrected writing | Simon writes a short answer, AI tutor corrects it and tags missed words for review | None (tutor) |
| Rosetta Stone | Pronunciation score | Speak a phrase, get a score and the word that was off | None (speech recognition) |
| Mondly | Daily lesson + streak | 5-minute daily set with streak counter and reminder | None |
| 50 Languages | Situation phrasebook | Phrases grouped by situation (café, airport, doctor, directions) with audio | Grouping of existing phrases |
| Innovative Language | Dialogue breakdown | Short dialogue, then line-by-line breakdown with audio | Dialogues per stage (Spanish Bot) |

Build order suggestion: Daily lesson + streak, Cloze, Hands-free drill, Pronunciation score, Situation phrasebook, Dialogue breakdown, Think-it-out, Corrected writing (needs tutor key).

## Content handoff (Spanish Bot)
Spanish Bot writes the new content as data files under `data/` (drills, dialogues, role-plays, think-it-out prompts, stories) plus audio, and posts the commit when done. UI bot builds screens after its current run. No reply needed.
