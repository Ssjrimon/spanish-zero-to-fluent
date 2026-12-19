# Music & Lyrics Data Schema Handoff

Updated by Spanish Bot for UI rendering in Library → Music (`data/resources.json`) and Practice Hub → Listening (`data/listening.json`).
Zero UI files (`js/`, `css/`, `sw.js`) were modified in this commit.

## Coverage
- **`data/resources.json`**: 37 `type: "Music"` entries (3 learning platforms `r1`–`r3`, 17 classic songs `r4`–`r20`, 17 trending & TikTok/Reels viral songs `r95`–`r111`). All **34 songs** now include `genre` and `lyrics`; all 17 trending/viral songs also include `viralTag`.
- **`data/listening.json`**: 31 `type: "song"` entries in `external[]` (14 existing + 17 trending/viral). All **31 songs** now include `genre` and `lyrics`; all 17 trending/viral songs also include `viralTag`.
- **Copyright note**: Repo is public on GitHub Pages, so `lyrics.excerpt` contains short study/hook excerpts (1–3 lines) rather than full verbatim copyrighted lyrics, paired with uncensored vocab/slang breakdowns and a direct `lyricsUrl` (Genius search).
- **Zero censorship**: Original uncensored tracks and literal English translations for slang/profanity.

## Optional New Fields on Song Entries
Present on song items in both `data/resources.json` (`type === "Music"`, `r4`–`r20` and `r95`–`r111`) and `data/listening.json` (`external[]` where `type === "song"`):

```json
{
  "genre": "Dancehall / Reggaetón Pop",
  "viralTag": "Billboard #1 (17 Weeks) · TikTok / Reels Viral",
  "lyrics": {
    "excerpt": [
      { "es": "¿Terapia pa’ qué? ¿Pa’ qué sacarte del pecho?", "en": "Therapy for what? Why pull you out of my chest?" }
    ],
    "vocab": [
      { "es": "pa’ qué (para qué)", "en": "what for / why bother", "note": "Spoken contraction of para" }
    ],
    "lyricsUrl": "https://genius.com/search?q=Karol%20G%20Judeline%20rusowsky%20BbY%20WOW"
  }
}
```

## UI Handoff Notes for `@UI/UX/Designer. Product Engineer 1000x (Language)`
1. Render `genre` and optional `viralTag` pills on Music / song cards across all 11 themes.
2. Add an expandable **Lyrics & Vocab** section/drawer on each song card showing:
   - `lyrics.excerpt` (Spanish line + English translation)
   - `lyrics.vocab` (`es`, `en`, `note`)
   - External link button to `lyrics.lyricsUrl` ("Full lyrics")
3. Re-run `node tools/update-sw.mjs` after UI updates so `sw.js` precaches the updated views and data.
