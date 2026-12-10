# Bring your own content (spec for the UI bot)

Simon pastes song lyrics, subtitles (.srt or .vtt) or any Spanish text. The app splits it into sentences, makes every word tappable for a translation, and generates flashcards and cloze items from it. The reference implementation is `tools/byo-parse.mjs`: pure functions with no DOM, so they can run in the browser or in a Convex action. Tests live in `tools/byo-parse.test.mjs`; run them with `node tools/byo-parse.test.mjs`.

## Input

- Paste box, plus a file picker for `.srt`, `.vtt` and `.txt`, up to 200 KB.
- Optional title and source URL (for example a YouTube link from data/listening.json) and a type: lyrics, subtitles or text.
- `detectFormat(text)` returns `vtt` for a `WEBVTT` header or a timing line, `srt` for a cue number followed by a timing line, and `plain` otherwise.

## Parsing

1. **Cues** (`parseCues`):
   - Subtitles: read the timing line (`00:00:01,000 --> 00:00:03,500`, VTT settings ignored), join multi-line cue text, and strip `<i>`/`<font>` tags, `{\an8}`, speaker dashes, `[MÚSICA]`-style tags and ♪.
   - Plain text: each non-empty line becomes one cue.
2. **Sentences** (`splitSentences` and `cuesToSentences`):
   - Split on `.`, `?`, `!` and `…`, and only when the next character starts a new sentence (capital letter, `¿`, `¡` or a digit).
   - Abbreviations (Sr., Sra., Dr., Ud., etc.) and decimals (3.50) do not split.
   - `¿…?` and `¡…!` stay whole.
   - Subtitles: a sentence that runs across cues is merged and keeps the first cue's start and the last cue's end. That way, tapping a sentence can seek the video.
   - Lyrics or plain lines without end punctuation: each line is one sentence.
3. **Tokens**: Unicode letters and digits (`tokenize`).

## Tap-to-translate

`buildIndex(dictionary, conjugations)` loads `data/dictionary.json` and `data/conjugations.json` once. `lookup(word, idx)` tries these in order:

1. Exact headword.
2. Any conjugated form mapped to its infinitive (fui → ser, gustan → gustar).
3. A verb with enclitic pronouns removed (dímelo → decir, comprarlo → comprar).
4. Plural (-s, -es, -ces → -z).
5. Feminine adjective to masculine (altas → alto).
6. The word without accents.

The tap popup shows the lemma, `en`, `pos`, gender, the dictionary example and a play button. Audio comes from `data/audio.json` keyed by `speakable(word)`. If no clip exists, the button falls back to speech synthesis.

Unknown words get "Not in the beginner dictionary" plus an "Ask the tutor" link. The `how` field says why a match was found (for example "verb form") so the UI can show "fui is a form of ser/ir". Forms shared by two verbs (fui = ser and ir) return the more frequent verb. The popup should mention both for fui and fue.

## Auto-generated practice

- **Cards** (`makeCards(sentences, idx, known)`): one card per looked-up dictionary word not already known.
  - Most frequent first, at most 20 per import.
  - Each card is `{front: lemma, back: en, exampleEs: the sentence it came from}`.
  - `known` is the set of dictionary ids Simon already has as cards or marked known.
- **Cloze** (`makeCloze(sentences, idx)`): per sentence, blank the most frequent content word.
  - Skip the top 25 function words and anything shorter than 3 letters.
  - 3 distractors with the same part of speech and the nearest frequency rank, capitalized like the answer.
  - Distractors can sometimes also fit (for example Ayer/Hoy). Show "Other answers may fit; this one is from the original."
- Generated items get ids `byo-<importId>-<n>` and go to the normal review queue and the mistake notebook like built-in content.

## Storage (Convex)

```ts
imports: { id, title, type: 'lyrics' | 'subtitles' | 'text', sourceUrl?, format, createdAt, sentences: { id, es, start?, end?, enTranslation? }[] }
importCards: { importId, dictId, front, back, exampleEs }
importCloze: { importId, sentenceId, sentenceEs, answer, choices, dictId }
```

Whole-sentence English translation is optional and done by the AI tutor on demand. Cache it on the sentence. Do not ship copyrighted lyrics in the repo; imports stay in Simon's account only.
