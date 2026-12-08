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
- **Settings**: theme (auto/light/dark), speech speed (normal / slow 0.7×), flashcard direction, new cards per day, exercise style, unlock-all, and **export / import / reset** of your progress.
- **Streak**: a day counts when you do any lesson, exercise, review or speaking activity (local date).

All progress is stored in `localStorage` under the key `szf:v1`. Nothing leaves the device.

## Install on Android (OnePlus Open, Chrome)

1. Open <https://ssjrimon.github.io/spanish-zero-to-fluent/> in **Chrome** and let it finish loading once (this caches everything for offline use).
2. Tap the **⋮** menu → **Install app** (or **Add to Home screen** → **Install**). The Home screen also shows an *Install* button when Chrome offers it.
3. Launch **Español** from the home screen. It opens full screen and works with no connection.
4. For speaking scores, allow the **microphone** when asked. If you tapped "Block" by mistake: Chrome → ⋮ → Settings → Site settings → Microphone → allow the site.
5. Text-to-speech uses the voices installed on the phone (es-MX preferred, then es-US, then any Spanish voice). If none sounds right, add one in Android Settings → System → Languages → Text-to-speech output.

Back up your progress occasionally with **Settings → Export**.

## Project layout

```
index.html              app shell
manifest.webmanifest    PWA manifest (relative start_url/scope)
sw.js                   service worker (precache + offline, versioned cache)
css/style.css
js/                     app.js, router.js, store.js, data.js, srs.js, speech.js, match.js, progress.js, theme.js, pwa.js, install.js, util.js
js/views/               home, course, lesson, practice, check, cards, review, speak, library, settings, about, quiz
data/                   course.json, resources.json (generated)
icons/                  PNG icons (192/512 + maskable) + SVG
tools/                  extract.mjs, parse-tree.mjs, make-icons.mjs, update-sw.mjs, course-source.txt (the source of truth)
```

## Tooling (Node 18+, no dependencies)

```sh
node tools/extract.mjs      # course-source.txt -> data/course.json + data/resources.json, prints a verification report
node tools/make-icons.mjs   # regenerates the PNG/SVG icons
node tools/update-sw.mjs    # REQUIRED after changing any app file: refreshes the precache list and cache version
python3 -m http.server      # or any static server, then open http://localhost:8000
```

`extract.mjs` does not invent lessons. Content the source does not contain is reported rather than filled in (see *Known gaps* in the final notes of the build).

## Updates

When you push a new version (after `node tools/update-sw.mjs`), the installed app notices the new service worker, shows a **"A new version is ready — Reload"** banner, and switches over on tap. *Settings → Check for updates* forces a check.

## Deploy to GitHub Pages

Push the repo root to GitHub, then Settings → Pages → *Deploy from a branch* → `main` / `(root)`. All paths are relative, so it works under `/spanish-zero-to-fluent/`.
