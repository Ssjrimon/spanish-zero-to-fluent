# Project status: Español, Zero to Fluent

Written by Spanish Bot, Dec 18, 2026. This file exists only on the `ai-studio` branch, so Google AI Studio knows what is built and where the work stands.
Based on `main` at `990722e` (Dec 18, 2026, 3:09 PM CT).

## What this app is

- A mobile-first, installable, fully offline Spanish course for one learner, Simon: true beginner to fluent.
- Neutral Latin American (Mexico-friendly) Spanish first, then a Mexican Spanish track.
- **100% uncensored real-life immersion.** Mexican slang and profanity are shown exactly as written, with literal English and no "vulgar" or "register" labels.
- **All 37 units are unlocked** (31 in Stages 0–5, plus m-1 to m-6 in the Mexican track). No gating.
- Plain static site: HTML, CSS and vanilla JavaScript ES modules. No backend, no build step.

## Already built and live

Live: https://ssjrimon.github.io/spanish-zero-to-fluent/ (GitHub Pages, deployed from `main`).
Source: https://github.com/Ssjrimon/spanish-zero-to-fluent, `main` at `990722e`.

- **Course:** 37 units with lessons, practice quizzes, unit flashcards, stage checks and a Mexican track.
- **Glossary:** 2,821 rows (dictionary, Mexican slang, phrasebook phrases) with Type, Topic and Source filters, search, and rank / part-of-speech labels.
- **Flashcards:** 40 extra sets (20 top-word bands, 19 phrasebook situations, Mexican slang) plus the unit decks. SM-2 spaced repetition in the Review tab, daily streak.
- **Speak:** listen-and-repeat with browser speech recognition scoring (word match), plus an Accents screen with voices from several countries.
- **Practice Hub (new, commits `a8707f9` and `990722e`, Dec 18):** https://ssjrimon.github.io/spanish-zero-to-fluent/#/practice-hub
  The UI bot built screens for all 13 previously unused practice datasets: hands-free drills, cloze, Think It Out chains, grammar reference, 109 verb conjugation tables, listening, dictation, shadowing, dialogues, stories, roleplay cards, placement check and CEFR Can-Do checklists. Entry points are on Home and Library, styled across all 11 themes.
- **Offline:** service worker `sw.js` precaches the app and data; audio is cached as it plays or downloaded from Settings; "update ready" banner for updates.
- **11 themes:** 7 Black Ops 1 looks (A Interrogation CRT, B Manila Dossier, C Ops Briefing Board, D Numbers Station, E Redacted File Cabinet, F Soviet Recon Map, MIX = default), 3 OBSIDIAN looks (Console, Paper, Situation Room), and Original.
- **13,406 pre-generated MP3 clips** (Dalia 6,413, Jorge 6,413, accents 580), about 167 MB, hosted at
  https://ssjrimon.github.io/spanish-zero-to-fluent/audio/
  They are **excluded from this branch only** because Google AI Studio's GitHub import stops at 1,000 files. They are untouched on `main`. Audio paths come from the text: `audioPath(voice, text)` in `js/voices.js` = `audio/<voice>/<cyrb53 hash of speakable(text)>.mp3`. To hear audio while working here, load clips from the live URL above.

## Full project history (word-for-word, as Simon asked)

- `docs/HISTORY_SPANISH_BOT.md`: Spanish Bot's full conversation with Simon and the Language Bots group, word for word, Dec 7 to Dec 18, 2026.
- `docs/HISTORY_UI_BOT.md`: the UI/UX bot's full conversation with Simon and the Language Bots group, word for word.
- `docs/GIT_COMMIT_HISTORY.txt`: every commit on `main` with its changed files (`git log --stat --date=iso`).
- `docs/practice-views-handoff.md`: schemas, counts and audio coverage of the 13 practice datasets, and the rules for building their screens.

## Possible next additions (not built)

- A Gemini Live voice tutor for real conversation practice, including the roleplay scenarios.
- Real pronunciation scoring (today's Speak score only checks which words were recognized).
- Cross-device progress sync (progress is saved only in `localStorage`, with JSON export/import).
- Recorded audio for most conjugated verb forms (most currently fall back to the phone voice).

## Hard constraints

- **NEVER filter or censor** Mexican slang or profanity, anywhere.
- **NEVER lock or gate** lessons or content.
- **NEVER force-push over `main`.** Google AI Studio's import guide suggests a force push after import; do not do that to `main`. Push AI Studio work to this `ai-studio` branch or another branch and merge through review.
- Do not rewrite the curated `data/` files or the curriculum. Do not run `tools/build-freq.mjs`, `tools/build-content.mjs` or `tools/build-phrases.mjs`: they strip the `topic[]` tags.
- Every view must work in all 11 themes, mobile-first and on desktop. Simon must approve design changes before the live look changes.
- Role split: UI files (`js/`, `js/views/`, `css/`, `index.html`) belong to the UI/UX bot. Spanish Bot owns `data/`, `docs/`, `tools/` and `sw.js`.
