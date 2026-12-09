# Spanish: Zero to Fluent

A mobile-first, installable, fully offline **Spanish course app** for one learner (Simon): true beginner → fluent, neutral Latin American Spanish first, then a Mexican Spanish track. It is a plain static site (HTML, CSS, vanilla JS ES modules): no backend, no build step.

Live URL (GitHub Pages): <https://ssjrimon.github.io/spanish-zero-to-fluent/>

## What's inside

- **Home**: today's lesson (next incomplete unit), reviews due, daily streak, overall progress, the 35-minute routine.
- **Course map**: Stages 0–5 plus the Mexican track. Units unlock one after another; the first unit of a stage unlocks after the previous stage check is passed. The Mexican track opens once Stage 3 is reached (the course says to start it there). Per-stage progress bars. *Settings → Unlock all units* removes the locks.
- **Lesson**: goals, grammar notes, vocabulary/phrases with tap-to-hear, source badges (*From the video* / *Added* / *Correction*), video chapter chips, and buttons for Practice, Flashcards, Speaking and Mark complete.
- **Practice**: one question at a time, typed (or tap choices). Matching ignores case, punctuation and ¿¡, accepts missing accents with a "Watch the accents" note, and accepts alternatives written with `/` or `or`. 70% or more completes the unit.
- **Flashcards / Review**: SM-2-lite spaced repetition (Again / Good / Easy). Opening a unit puts its cards in the global deck; the Review tab queues everything due plus a daily quota of new cards.
- **Speaking**: say a phrase into the mic (`SpeechRecognition`, `es-MX`) and get a 0–100 word-level score with missed words highlighted. If the mic is unsupported or blocked, it falls back to listen-and-repeat with self-rating.
- **Stage checks**: a can-do self-check plus a 10-question quiz drawn from that stage's exercises; 70% passes and unlocks the next stage.
- **Library**: all 94 resources with type chips, level chips, a Mexican filter and search. Links open in a new tab with `rel="noopener noreferrer"`.
- **Recorded voices**: every tap-to-hear uses real recorded neural voices (Microsoft edge-tts, Mexican Spanish: Dalia and Jorge), not the phone's robot voice. *Settings → Voice* picks Dalia, Jorge or Alternate (switches speaker on every play). The phone's own `speechSynthesis` is only a fallback if a clip is missing or unavailable.
- **Accents** (`#/accents`, linked from Home, Speak and the Mexican-track lessons; best after Stage 1): the same ~58 phrases from Stages 0–2 in 12 voices across Mexico, United States, Spain, Colombia, Argentina, Puerto Rico and Cuba. *Listen* (one row per voice, play all, slow), *Which country?* (multiple choice with a short hint about each accent, score and streak) and *Type it* (type what you heard; case, punctuation and missing accents are forgiven). Stats are kept in `accentStats` in the progress store.
- **Settings**: theme (auto/light/dark), speech speed (normal / slow 0.75×, `playbackRate` with pitch preserved), flashcard direction, new cards per day, exercise style, unlock-all, and **export / import / reset** of your progress.
- **Streak**: a day counts when you do any lesson, exercise, review or speaking activity (local date).

All progress is stored in `localStorage` under the key `szf:v1`. Nothing leaves the device.

## Install on Android (OnePlus Open, Chrome)

1. Open <https://ssjrimon.github.io/spanish-zero-to-fluent/> in **Chrome** and let it finish loading once (this caches everything for offline use).
2. Tap the **⋮** menu → **Install app** (or **Add to Home screen** → **Install**). The Home screen also shows an *Install* button when Chrome offers it.
3. Launch **Español** from the home screen. It opens full screen and works with no connection.
4. For speaking scores, allow the **microphone** when asked. If you tapped "Block" by mistake: Chrome → ⋮ → Settings → Site settings → Microphone → allow the site.
5. Voices are recorded audio files. Clips you play are saved on the phone automatically; to have everything offline, use **Settings → Offline audio → Download audio** on Wi-Fi. Only if a clip is missing and not saved does the phone's text-to-speech (es-MX preferred, then es-US, then any Spanish voice) speak instead.

Back up your progress occasionally with **Settings → Export**.

## Project layout

```
index.html              app shell
manifest.webmanifest    PWA manifest (relative start_url/scope)
sw.js                   service worker (precache + offline, versioned cache)
css/style.css
js/                     app.js, router.js, store.js, data.js, srs.js, speech.js (audio player), text.js (speakable, pure), hash.js, voices.js (pure, shared with the tools), offline.js, match.js, progress.js, theme.js, pwa.js, install.js, util.js
js/views/               home, course, lesson, practice, check, cards, review, speak, accents, library, settings, about, quiz
data/                   course.json, resources.json (generated), accents.json (curated accent phrases + voices)
audio/                  manifest.json (generated), sizes.json, dalia/, jorge/, accents/<voice id>/ (mp3 files named by hash)
icons/                  PNG icons (192/512 + maskable) + SVG
tools/                  audio-manifest.mjs, gen-audio.mjs, extract.mjs, parse-tree.mjs, make-icons.mjs, update-sw.mjs, course-source.txt (the source of truth)
```

## Tooling (Node 18+, no dependencies)

```sh
node tools/extract.mjs      # course-source.txt -> data/course.json + data/resources.json, prints a verification report
node tools/make-icons.mjs   # regenerates the PNG/SVG icons
node tools/update-sw.mjs    # REQUIRED after changing any app file: refreshes the precache list and cache version
node tools/audio-manifest.mjs   # every string the app speaks -> audio/manifest.json
node tools/gen-audio.mjs        # generate the mp3 files with edge-tts (see Recorded audio)
python3 -m http.server      # or any static server, then open http://localhost:8000
```

`extract.mjs` does not invent lessons. Content the source does not contain is reported rather than filled in (see *Known gaps* in the final notes of the build).

## Recorded audio

Audio is generated offline with [edge-tts](https://github.com/rany2/edge-tts) (Microsoft neural voices) and committed as static files; the app never calls a TTS service.

```sh
node tools/audio-manifest.mjs && node tools/gen-audio.mjs   # (re)generate; safe to re-run
```

- **File names**: `audio/<voice>/<hash>.mp3` where `hash = hash(speakable(text))` (`js/hash.js`, cyrb53 as 12 hex chars; `speakable()` in `js/text.js` is the normalizer). Voices: `dalia` = es-MX-DaliaNeural, `jorge` = es-MX-JorgeNeural, plus accent voices in `audio/accents/<voice id>/` (es-US Paloma/Alonso, es-ES Elvira/Alvaro, es-CO Salome/Gonzalo, es-AR Elena/Tomas, es-PR Karina, es-CU Manuel). Dalia/Jorge clips for the accent phrases are the normal files in `audio/dalia` and `audio/jorge` (no duplicates).
- **`audio-manifest.mjs`** lists the exact strings the app speaks (flashcards, lesson vocabulary, speaking practice, quiz/check "Hear it" answers, the Settings test phrase and the accent phrases) using the same helpers as the views (`vocabText`, `exerciseText`, `speakable`, `target` in `js/text.js`). If you add a `speak(...)` call site, add it there too or its audio will be missing.
- **`gen-audio.mjs`** skips existing non-empty files, retries with backoff, writes to a temp file then renames, prints progress and a failures list, exits non-zero if anything failed (re-run to retry), and writes `audio/sizes.json` (totals for the download size estimate). Env: `EDGE_TTS` (binary, default `/workspace/tts-venv/bin/edge-tts`), `CONC` (default 6), `AUDIO_DIR` (output dir), `MANIFEST`, `LIMIT` (first N texts, for tests).
- **Slow mode** plays the same file at `playbackRate` 0.75 with pitch preserved; there are no separate slow files.
- **Fallback**: if a clip 404s, errors, or is unavailable offline, the player falls back to the phone's `speechSynthesis`.

### Offline audio

The service worker precaches the app shell only, **not** audio. Requests under `audio/*.mp3` are served cache-first from a separate cache, `audio-v1`, filled the first time a clip is played and *not* deleted when the app version bumps. Range requests from the `<audio>` element are answered from the cached full file (206). *Settings → Offline audio* downloads everything in advance for the current voice, both voices, or both voices plus accents (size estimate from `audio/sizes.json`, progress bar, cancel) and has a *Delete downloaded audio* button. `audio/manifest.json` and `sizes.json` are fetched network-first. After changing any app file run `node tools/update-sw.mjs`.

## Updates

When you push a new version (after `node tools/update-sw.mjs`), the installed app notices the new service worker, shows a **"A new version is ready — Reload"** banner, and switches over on tap. *Settings → Check for updates* forces a check.

## Deploy to GitHub Pages

Push the repo root to GitHub, then Settings → Pages → *Deploy from a branch* → `main` / `(root)`. All paths are relative, so it works under `/spanish-zero-to-fluent/`.

## Audio content asset (`data/audio.json`)
Portable manifest for other apps (e.g. a Convex/React rewrite) that seed from `data/course.json`:
```
{ version, audioFormat, hash, normalizer, slowMode,
  voices: { <key>: { edgeVoice, label, locale, country, gender, main } },   // keys: dalia, jorge, es-US-PalomaNeural, ...
  accentPhraseIds: [ { id, text } ],            // ids match data/accents.json phrases[].id
  stats: { texts, clips, bytes },
  clips: { "<speakable(text)>": { dalia: "audio/dalia/<hash>.mp3", jorge: "...", "es-ES-ElviraNeural": "audio/accents/es-ES-ElviraNeural/<hash>.mp3", ... } } }
```
Look up a clip by `speakable(vocab.say || vocab.es)` (see `js/text.js`). `data/accents.json` holds the 58 accent phrases (`id, es, en, src, tags`), the 12 voices and per-country hints. Rebuild with `node tools/audio-manifest.mjs && node tools/gen-audio.mjs && node tools/build-audio-json.mjs`.

## Added content and schema additions (`data/course.json`)
Everything the original video source lacked lives in `tools/additions.mjs` (labelled "Added") and is merged by `tools/apply-additions.mjs`, which `tools/extract.mjs` runs automatically. Pipeline: `node tools/extract.mjs` (extract + merge) → `node tools/audio-manifest.mjs && node tools/gen-audio.mjs && node tools/build-audio-json.mjs` → `node tools/update-sw.mjs`.

Existing shapes are unchanged. New, backward-compatible fields:
- `unit.goals` (string[], now filled for every unit) plus `unit.goalsLabel: "Added"`. Goals read as "You can… <goal>".
- New exercises (4.4, 5.5, M1–M5) and new vocab (M1, M5) use the existing shapes and carry `label: "Added"`; units that gained content have `"Added"` in `unit.sources`; filled-in vocab sets `unit.vocabSource: "added"`.
- `stage.check.questions[]` for stages 0–5 and `mexicanTrack.check` = `{title, items, itemsLabel, questions[], questionsLabel}` (route `#/check/m`). A question is `{id ("chk-<stage|m>-q<n>"), prompt, answer, explanation, kind, accepted[], choices?[], label: "Added"}` with `kind` one of:
  - `typed`: type the answer (`accepted[0]` is the spoken form); optional `choices` gives tap options.
  - `choice`: tap one of `choices` (includes `answer`); no audio.
  - `reveal`: show answer, self-rate.
  Stages without `check.questions` fall back to 10 random unit exercises.
