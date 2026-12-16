# Topic categories (`topic` field)

Added Dec 16, 2026 so the Glossary, flashcard sets and the Convex app can filter by category. This is a topic label only. Nothing is hidden or filtered out of the content, and no register or vulgar labels are used. `slang` ("Slang & swearing") is a plain topic like any other.

## Where `topic` lives

| File | Field | Values |
|---|---|---|
| `data/dictionary.json` | `entries[].topic` | array of topic ids from `categories.json` `topics[]`, at least one per entry (all 2,352 entries have one) |
| `data/top-words.json` | `bands[].items[].topic` | same ids, copied from the linked dictionary entry (`dictId`) |
| `data/mexican.json` | `slang[].topic` | `["slang"]` |
| `data/phrasebook.json` | `situations[].phrases[].topic` | array with the phrase's situation id (see `phrasebookSituations[]`) |

`topic` is always an array. An entry can have several topics (for example `dinero` is `work` and `shopping`), so a filter should match if any selected topic is in the array. Part of speech is still filterable with the existing `pos` field on dictionary entries (codes in `posLegend`).

## `data/categories.json`

```
{ version, label, description,
  topics[] { id, en, es, count },                 // count = dictionary entries with this topic
  phrasebookSituations[] { id, en, es, count } } // count = phrases in that situation
```

### Topics (dictionary entries per topic; entries can count in more than one)

| id | English | Spanish | entries |
|---|---|---|---|
| `food` | Food & drink | Comida y bebida | 80 |
| `travel` | Travel & directions | Viajes y direcciones | 89 |
| `home` | Home | Casa | 30 |
| `people` | Family & people | Familia y personas | 148 |
| `health` | Body & health | Cuerpo y salud | 87 |
| `work` | Work & money | Trabajo y dinero | 69 |
| `time` | Time & dates | Tiempo y fechas | 104 |
| `numbers` | Numbers | Números | 43 |
| `nature` | Weather & nature | Clima y naturaleza | 41 |
| `feelings` | Feelings & emotions | Sentimientos y emociones | 106 |
| `shopping` | Shopping | Compras | 28 |
| `school` | School & learning | Escuela y aprendizaje | 46 |
| `technology` | Technology & media | Tecnología y medios | 38 |
| `clothing` | Clothing | Ropa | 14 |
| `animals` | Animals | Animales | 10 |
| `places` | Places | Lugares | 45 |
| `motion` | Movement & motion | Movimiento | 110 |
| `actions` | Everyday actions | Acciones cotidianas | 335 |
| `social` | Social & greetings | Social y saludos | 80 |
| `slang` | Slang & swearing | Jerga y groserías | 25 |
| `grammar` | Grammar words | Palabras gramaticales | 360 |
| `describing` | Describing words | Palabras descriptivas | 224 |
| `mind` | Mind, ideas & communication | Mente, ideas y comunicación | 151 |
| `society` | Society, law & conflict | Sociedad, ley y conflicto | 59 |
| `arts` | Arts, sports & leisure | Arte, deportes y ocio | 30 |
| `other` | Other | Otros | 132 |

### Phrasebook situations (phrasebook phrases only)

| id | English | Spanish | phrases |
|---|---|---|---|
| `greetings` | Greetings and introductions | Saludos y presentaciones | 41 |
| `cafe-restaurant` | Café and restaurant | Café y restaurante | 55 |
| `directions` | Directions | Direcciones | 15 |
| `shopping` | Shopping | De compras | 33 |
| `airport-travel` | Airport and travel | Aeropuerto y viajes | 14 |
| `doctor-pharmacy` | Doctor and pharmacy | Médico y farmacia | 14 |
| `hotel` | Hotel | Hotel | 15 |
| `emergencies` | Emergencies | Emergencias | 15 |
| `small-talk` | Small talk | Conversación casual | 15 |
| `phone` | On the phone | Por teléfono | 14 |
| `stuck` | When you are stuck or need clarification | Cuando no sabes qué decir | 18 |
| `correcting` | Correcting yourself | Corregirte | 9 |
| `opinions` | Opinions and agreeing | Opiniones y acuerdos | 20 |
| `feelings` | Feelings and reactions | Sentimientos y reacciones | 32 |
| `plans` | Plans and invitations | Planes e invitaciones | 22 |
| `weather` | Weather | El clima | 9 |
| `work` | Work and studies | Trabajo y estudios | 9 |
| `family` | Family and relationships | Familia y relaciones | 21 |
| `fillers` | Fillers and connectors | Muletillas y conectores | 23 |

## How topics were assigned

Topics were assigned from hand-written word lists plus judgment. Inflected forms that are not listed inherit the topics of their `lemma`. Anything still unassigned falls back by part of speech: articles, determiners, pronouns, prepositions and conjunctions go to `grammar`, numbers to `numbers`, interjections to `social`. Everything else lands in `other`, which holds abstract nouns and words with no clear topic. The assignments are a one-time pass over the current data. If the dictionary is rebuilt with `tools/build-freq.mjs`, the `topic` fields are lost and must be re-applied.

## Suggested UI use

- Glossary: multi-select topic chips plus a part-of-speech filter, combined with search. Show counts per chip.
- Flashcard sets: one set per topic, built from the dictionary entries whose `topic` contains that id. Phrasebook situations and Mexican slang (`slang`) can be filtered the same way.
