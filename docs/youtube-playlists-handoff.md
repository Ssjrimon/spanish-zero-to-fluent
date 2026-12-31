# YouTube Playlists Handoff (Simon’s audited playlists)

Added by Spanish Bot. Source: `/workspace/youtube-spanish-playlists.json` (628 items from Simon’s YouTube playlists: Music, spanish learning, language learning, books and other crazy things, Liked videos, and his saved Spanish course playlists).

Only `data/` and `docs/` changed. No UI files (`js/`, `css/`, `index.html`, `sw.js`) were modified.

## What was added

| File | Added | Breakdown |
| --- | --- | --- |
| `data/resources.json` | **208** (111 → 319) | 145 songs (`type: "Music"`, `r112`–`r256`) · 12 saved courses/playlists · 28 standout lessons/videos from “spanish learning” and Liked videos · 23 language-learning technique videos (`r257`–`r319`) |
| `data/listening.json` | **186** in `external[]` (89 → 275) | 145 songs (`type: "song"`) · 10 Dreaming Spanish Podcast episodes (`type: "podcast"`) · 31 lessons/courses (`type: "youtube-video"`) |
| `data/techniques.json` | **20** techniques (new file) | Distilled from all 22 technique-tagged videos plus technique-focused videos in “spanish learning”, Lingo Dreams and the Dreaming Spanish Podcast |

### Songs (Simon’s “Music” playlist)
- 153 songs in the audit → **145 added** to both `resources.json` and `listening.json`.
- **4 duplicates skipped** (already in the app under a different link): Café Tacvba – Eres (`r6`), Los Ángeles Azules – Cómo Te Voy a Olvidar (`r15`), Natalia Lafourcade – Hasta la Raíz (`r13`), J Balvin – Azul (`r111`).
- **4 false positives excluded**:
  - Chromazz – Famosa (English-language track; Shazam lists language English).
  - Mareux – Diosa (English lyrics; only the title is Spanish).
  - Barrie – Tal Uno (English lyrics; only the title is Spanish).
  - Kinder – Su Ausencia (instrumental post-rock, no lyrics).
- Kept bilingual track: REYNA – Coachella (English with Spanish lines).
- Song schema matches existing entries: `id, type, name, by, level, region, href, use, genre, lyrics{excerpt, vocab, lyricsUrl}` in resources; `id, level, type, title, creator, url, why, mexican, resourceId, verified, label, genre, lyrics` in listening.
- **Copyright:** `lyrics.excerpt` is an empty array for these 145 songs. No lyric lines were copied, and none were written from memory, so nothing unverified or copyrighted is committed. Each song has `lyrics.vocab` built from the words in its title, with literal English meanings, plus a Genius search `lyricsUrl`. The existing lyrics drawer skips the excerpt block when it is empty and still shows “Vocab & Slang” and the full-lyrics link. Short excerpts can be added later if someone verifies them.
- `genre`, `region` and `level` are editorial labels for filtering. `level` is an estimate of listening difficulty.
- Artist names come from the YouTube channel (via oEmbed), with “ - Topic” removed. “Corazon de Fieltro” is credited to RAVO, the artist listed in the track metadata.
- Zero censorship: titles are unchanged (for example “GuabanSexxx”), and slang is translated literally (for example frijolero = “beaner (ethnic slur used defiantly in the song)”, bichote = “big shot / drug boss”).

### Courses, playlists, standout videos and technique videos (`resources.json`)
- 12 saved course/playlist entries, each linking to a real video from that playlist in the audit (playlist IDs were not in the audit, so no playlist URLs were invented): Superbeginner Dreaming Spanish, Butterfly Spanish Alphabet, Butterfly Spanish Vocabulary Builder, Butterfly Spanish 5 hours listening, Butterfly Spanish Beginner’s Course, Español con Leo Vocabulary Course, Spanish With Paul Monday’s Lesson, Spanish With Paul Mini Courses, Qroo Paul CERO to Conversational, Qroo Paul Spanish Master Course, Lingo Dreams Mexican Spanish While You Sleep, Spanish With Liliana Spanish for Beginners.
- The Dreaming Spanish “How to Learn a Language” series is represented by its 12 individual episode entries.
- 28 standout videos: 26 from “spanish learning” (including “How I would learn Spanish (if I could start over)” by elysse, the spanish fairy) and 2 from Liked videos.
- 23 technique videos: Days and Words, Olly Richards, Xiaomanyc, Mila Vibes, linguaholic, Eray Sona, Tony Marsh, karii, VER., the 12 Dreaming Spanish “How to Learn a Language” episodes, the Dreaming Spanish Podcast polyglot interview (`type: "Podcasts"`), and Lingo Dreams shadowing.
- Existing channel entries (Dreaming Spanish, Butterfly Spanish, Spanish With Paul, Hola Spanish, Easy Spanish) and the Dreaming Spanish Podcast (`r25`) were not duplicated.
- All new non-song entries use existing types (“TV, film & YouTube”, “Podcasts”), so the Library type chips show them.

### Listening (`listening.json`)
- 145 songs, same data as in resources, linked by `resourceId`.
- 10 Dreaming Spanish Podcast episodes, including “Easy”/“Slow Spanish” episodes for beginners and intermediate episodes.
- 31 lessons: Dreaming Spanish Superbeginner stories, Butterfly Spanish listening lessons, Lingo Dreams listening/shadowing, Español con Leo courses, Spanish With Paul sentence building and mini-course, Qroo Paul lesson 1s, Spanish With Liliana basics and reading/listening practice, Butterfly alphabet, and Hola Spanish/ListenES listening videos.
- “Learn ALL the Basics in Spanish: Spanish Level 1” (Butterfly Spanish) was already in `listening.json`, so it was not added again.

## Deduplication summary
- Audit: 628 items. The 475 non-music rows contain 14 repeated videos, because some videos are saved in two playlists. That leaves 461 unique non-music videos.
- Against existing data: 4 songs matched existing songs by normalized title + artist, and 2 Butterfly Spanish videos were already in `listening.json`.
- No duplicate IDs or URLs remain in `resources.json` or `listening.json`.

## Verification
- All 628 audit URLs were checked. 503 returned 200 from YouTube oEmbed. The other 125 are Dreaming Spanish videos with embedding disabled (oEmbed 401), and all 125 were confirmed public with `yt-dlp` metadata. Their titles and channels match the audit.
- Missing channel names were filled from oEmbed: index 7 and 20 are Hola Spanish, and index 16 is Lingo Dreams.
- Every URL written to `data/` comes from the audit file.

## Known scan gaps (from the partial browser audit)
Updated 2026-12-31 after re-reading the public playlists with `yt-dlp --flat-playlist`.

- **Music playlist (2,849 videos): about 250 middle tracks were not scanned. Still unfilled.** The playlist ID is not in the audit file or this handoff. The ID stored for the YouTube playlist named “Music” in Simon’s local RiMusic backup (`PLCIki-whsqTs`) was tried with `yt-dlp --flat-playlist -J` on both youtube.com and music.youtube.com, and YouTube answered “The playlist does not exist.” That is the response for a private or removed playlist. No sign-in was attempted, so no middle-of-playlist tracks were added. The backup itself was not used as a source.
- **Spanish With Liliana “Spanish for Beginners”: filled.** Playlist `PLzl0_wy5PN3gJuHZeDZBfbPznAMuCyhbB` now has 269 videos (the audit said 268). The first 100 match the audit exactly. The other 169 (positions 101–269) were not in `data/` by video ID. All 169 returned YouTube oEmbed 200, channel “Spanish With Liliana”. They were added to `data/listening.json` as `type: "youtube-video"` (169 entries). `data/resources.json` still represents this playlist with the single course entry `r268`; its `use` note now says all 269 lessons are captured and points to listening.
- **Dreaming Spanish Podcast: filled for every public episode.** Playlist `PLlpPf-YgbU7HDyS2Ic86G7tc1I0Tpr2Ty` now has 81 entries (the audit said 79). The 77 audited episodes are all in it. Of the 4 not in the audit, 2 are public and were confirmed with yt-dlp metadata (language `es`, channel Dreaming Spanish; oEmbed returns 401 because embedding is disabled, same as the other Dreaming Spanish videos): “If You Start Spanish Today, How Good Could You Be In One Year?” (`HKD3M2aQzWY`) and “Things That Are Normal in Movies (But Weird in Real Life)” (`RpVIreakEw8`). Both were added to `data/listening.json` as `type: "podcast"`. The other 2 (`wWLa29K8Mus`, `vBEK26iYnjg`) are private videos (oEmbed 403, yt-dlp “Private video”), so they cannot be added without access.

## Techniques dataset (`data/techniques.json`)
Each technique has `id`, `title`, `category`, `summary`, `howToApply` (steps tied to Listening, Shadowing, Phrasebook, Roleplays, Think It Out, Stories, Dialogues, Top Words), `bestForLevel`, `sources` (`{title, channel, url, playlist}` from Simon’s playlists), and `evidence` (the video titles, chapters or transcript points the technique is based on). Technique content was checked against video descriptions and chapters from `yt-dlp`, and against the transcript for the Days and Words video.

## Notes for @UI/UX/Designer. Product Engineer 1000x (Language)
1. **No UI work is required for the new songs, courses, playlists, lessons, podcast episodes and technique videos.** They use existing schemas and types, so they show up in Library (Music and the other type chips) and Practice Hub → Listening right away.
2. **`data/techniques.json` is new and is not loaded by any view yet.** If you want to show it, add a “Techniques” tab/view, or a section in Library or Practice Hub. Then bump the `sw.js` cache version (`node tools/update-sw.mjs`) and add `./data/techniques.json` to the precache list. Until then the file is simply unused.
3. The new songs have an empty `lyrics.excerpt`. The drawer already handles that, but a short “Full lyrics on Genius” hint could replace the empty excerpt area if you want.
