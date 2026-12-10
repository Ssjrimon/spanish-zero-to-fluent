# Mistake notebook (spec for the UI bot)

Every wrong answer becomes a reviewable item. The notebook logs what was expected, what Simon gave, classifies the error, and feeds a review queue that prioritizes his most frequent and most recent error types. Data only lives in Convex; nothing here needs new content files.

## 1. What gets logged

Log one entry per wrong (or partially wrong) attempt from these sources:

| source | itemId | expected | given |
|---|---|---|---|
| `drill` (data/drills.json) | drill id | `answerEs` (and `accepted[]` for matching) | speech-to-text transcript |
| `cloze` (data/cloze.json, placement.json) | cloze or placement id | `answer` | chosen option |
| `dictation` (data/dictation.json) | dictation id | `es` (and `accepted[]`) | typed text |
| `typed` (course exercises, stage checks, think-it-out) | exercise or step id | `answer` or `accepted[0]` | typed text |
| `tutor` (AI tutor corrections, role-plays, corrected writing) | role-play or session id plus turn index | tutor's corrected sentence | Simon's original sentence |
| `speech` (pronunciation score) | phrase id or hash | target phrase | transcript + low-scoring word |

### Record shape

```ts
type Mistake = {
  id: string;              // uuid
  itemId: string;          // id from the data file, e.g. "cloze-3-2-04", or "tutor:<sessionId>:<turn>"
  source: 'drill' | 'cloze' | 'dictation' | 'typed' | 'tutor' | 'speech';
  unit?: string;           // course unit id when known ("3-2")
  expected: string;        // canonical correct answer
  given: string;           // exactly what Simon produced
  errorType: ErrorType;    // primary type from the taxonomy below
  errorTypes: ErrorType[]; // all detected types (primary first)
  diff?: { expectedTokens: string[]; givenTokens: string[]; changed: [number, number][] }; // token alignment
  focusWord?: string;      // the word that was wrong, for card generation
  timestamp: number;       // ms since epoch (UTC); show in America/Chicago
  resolvedAt?: number;     // set after 3 correct reviews in a row
  reviewCount: number;
  correctStreak: number;
};
```

Normalization before comparing (same as dictation): lowercase, NFC, strip punctuation, collapse spaces. Compare twice: once ignoring accents and once keeping them. If they match only when accents are ignored, the error is `accent`.

## 2. Error-type taxonomy and detector heuristics

Run detectors on the token-aligned diff (Levenshtein alignment on words). The first detector that fires is the primary type. Several can fire.

| errorType | What it means | Detector heuristic |
|---|---|---|
| `accent` | Right word, missing or extra written accent (sí/si, está/esta, habló/hablo) | Strings are equal after stripping accents but not before. If the accent changes tense or meaning (habló/hablo, está/esta), also tag `conjugation` or `vocab`. |
| `gender` | Wrong article or noun gender (la problema, el mano) | Changed token pair is in {el, la, un, una, los, las, este/esta, ese/esa} and the swapped article has the other gender. Or the noun is in dictionary.json with `gender` that conflicts with the article. |
| `agreement` | Adjective, article or verb does not agree in number or gender (casas blanco, los niño) | Changed token shares a stem with the expected token (same first 4 letters or same dictionary lemma) and differs only in final -o/-a/-os/-as/-s/-es. |
| `ser/estar` | ser used for estar or the other way round | Expected token is a form of ser and the given token is a form of estar, or the other way round (use conjugations.json forms index). |
| `por/para` | por and para swapped | The changed token pair is {por, para}. |
| `conjugation` | Right verb, wrong person, tense or mood (yo habla, quiero que vienes) | Both tokens map to the same infinitive via the conjugations.json reverse index, but the forms differ. Subtype by comparing tense or person cells: person, tense (preterite vs imperfect), mood (indicative vs subjunctive). |
| `word order` | Same words, different order (no lo, lo no; adjective before noun) | The multiset of tokens is equal but the sequence differs. Or a pronoun is on the wrong side of the verb. |
| `vocab` | Wrong or unknown word (false friend, made-up word, missing word) | Fallback: the changed token has a different lemma, a token is missing or extra, or the given word is not in the dictionary index. Tag known false friends (embarazada, actualmente, librería, éxito) explicitly. |

Tutor corrections: the tutor returns its own label when possible (`{ corrected, errorTypes }`). Run the same detectors on (given, corrected) and keep the union.

## 3. Review and prioritization

Mistakes surface in three places: a **Mistakes** tab, a daily **Fix 5** mini-review inside the daily lesson, and as boosted cards in normal review.

Priority score per unresolved mistake (higher first):

```
priority = 3 * typeFrequency          // share of Simon's mistakes in the last 14 days with this errorType (0-1)
         + 2 * recency                // exp(-daysSince / 7)
         + 1 * repeats                // times the same itemId was missed (cap 3) / 3
         + 1 * stageRelevance         // 1 if the unit is in the current or previous stage, else 0.3
         - 1.5 * correctStreak / 3
```

- The review shows the original item again (same id) with a short tip for its errorType. Tips come from grammar.json `commonMistakes` for the related units, plus fixed lines per type ("Ser for identity, estar for state or location").
- Generate one fresh practice per mistake: a cloze on `focusWord` (byo-parse `makeCloze`), or the matching dictation or drill line if one exists.
- 3 correct reviews in a row set `resolvedAt`. Resolved mistakes come back once after 14 days as a check.
- Show a weekly "top 3 error types" summary with counts and a link to the grammar topic.
