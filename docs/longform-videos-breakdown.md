# Multi-Hour & Long-Form Spanish Videos Breakdown

Date: 2026-12-19
Scope: `data/` and `docs/` only.

## 1. Videos Added to Library & Graded Listening

All 34 multi-hour and long-form Spanish videos from Simon's YouTube playlists (`Lingo Dreams`, `Butterfly Spanish` 5-hour listening playlist, `Español con Leo`, `Learn Spanish World`, `Dreaming Spanish`, and `Science-Based Learning`) were verified via `yt-dlp` (exact durations, titles, chapters, and subtitle excerpts) and deduplicated against existing entries:

- **`data/resources.json`**: **+27** new entries (331 → **358** total)
  - Lingo Dreams (*Learn Mexican Spanish While You Sleep* series): 15 added (2 already present = all 17 covered)
  - Butterfly Spanish (*5 hours of Spanish. Practice your Spanish Listening & Comprehension skills.*): 11 added (1 already present = all 12 covered)
  - Español con Leo (*Spanish Course For Beginners - 5 Hours*, `BQ2FP0OIYI4`): 1 added (`iKBk5FGr8ZQ` already present)
  - Learn Spanish World (`el_xzy1f8-8`), Dreaming Spanish (`AI997gnz-1U`), Science-Based Learning (`CKmUsKTosJw`): already present in Library
- **`data/listening.json`**: **+20** new external links (288 → **308** total; all linked to `resourceId`)
  - Lingo Dreams: 11 added (6 already present = all 17 covered)
  - Butterfly Spanish 5-hour playlist: 7 added (5 already present = all 12 covered)
  - Learn Spanish World (*10h07m — 50 Real-Life Phrases*, `el_xzy1f8-8`): 1 added
  - Science-Based Learning (*5h17m — 1000 Motivational Statements*, `CKmUsKTosJw`): 1 added

## 2. Glossary Breakdown

- **`data/dictionary.json`**: **+66** deduplicated entries (2,352 → **2,418** total)
  - Grounded in Lingo Dreams' *50 Essential Groceries in Mexican Spanish* (`dxN9q0voU94`, `U1bflVUuxiA`), Butterfly Spanish's *Kitchen* (`MOhek4UptB0`), *At the Table* (`o34NBRl3I_g`), *Helados & Paletas* (`o3d0OHTHTNc`), *Ana's Chores* (`xGfjJGnKNAU`), *Holidays* (`fzSkUk6sKDc`), *Reading & Writing Reviews* (`ElsN3R5Yuvs`), and Lingo Dreams' *Directions* / *Family* (`wpueZnEncFo`, `_KpPXF86NDw`).
  - Covers Mexican produce & groceries (*jitomate*, *aguacate*, *cebollín*, *carne de res*, *bolillo*, *fideo*, *harina*, *avena*, *mermelada*, *mayonesa*, *mostaza*, *vinagre*, etc.), kitchen & table (*licuadora*, *estufa*, *sartén*, *picar*, *hervir*, *servilleta*, *cubiertos*), paletería (*paleta*, *paletería*, *probadita*, *chamoy*, *bola*, *cono*), chores (*lavadora*, *secadora*, *detergente*, *barrer*, *trapear*, *planchar*, *doblar*), city navigation (*cuadra*, *banqueta*, *glorieta*, *semáforo*, *esquina*), and holidays/conversation (*posada*, *aguinaldo*, *villancico*, *reseña*, *antojarse*, *alérgico*, *juguetón*).
- **`data/phrasebook.json`**: **+46** deduplicated phrases across existing situations (394 → **440** total)
  - Covers Lingo Dreams' *20 Language Patterns* (`xOpu2zHsidY`) and *30 Patterns* (`Xjh2TZvmi4o`), Learn Spanish World's *50 Real-Life Phrases* (`el_xzy1f8-8`), Butterfly Spanish's *At the Table*, *Paletería*, *Responding to Apologies* (`ETx2BJgTgWA`), and *What Do You Feel Like Doing?* (`oCGBy9shy_U`).
- **`data/mexican.json`**: **+31** entries total
  - `slang`: **+10** (82 → **92**) — everyday Mexican expressions (*¡Buen provecho!*, *¿Qué se te antoja?*, *No te apures*, *Una probadita*, *De agua / de leche*, *Hacer el mandado*, *A la vuelta de la esquina*, *Echar la plática*, *Sin bronca*, *Dar la vuelta*)
  - `differences`: **+9** (26 → **35**) — Mexico vs Spain/other regions (*el jitomate*, *la papa*, *la paleta*, *la banqueta*, *la cuadra*, *la carne de res*, *el bolillo*, *la estufa*, *trapear*, *el cebollín*)
  - `media`: **+12** (45 → **57**) — key Lingo Dreams & Butterfly Spanish long-form Mexican Spanish videos linked to `listeningId`

## 3. Lessons & Practice Breakdown

- **`data/course.json`**: **+4** new structured Mexican Track units (`m-7` through `m-10`, 37 → **41** total units; all unlocked and rendered dynamically by `js/views/course.js`, `js/views/lesson.js`, and `js/views/hub-drills.js`):
  - **M7 (`m-7`)**: *20 & 30 Mexican Spanish core patterns* (pattern tables, 20 flashcards, 8 exercises, speaking task)
  - **M8 (`m-8`)**: *Groceries, kitchen & at the table (Mexico)* (category table, 20 flashcards, 8 exercises, speaking task)
  - **M9 (`m-9`)**: *Vacation in Mexico, directions & meeting people* (navigation & vacation table, 16 flashcards, 6 exercises, speaking task)
  - **M10 (`m-10`)**: *Everyday conversations, apologies, chores & real-life phrases* (conversation table, 18 flashcards, 6 exercises, speaking task)
- **`data/dialogues.json`**: **+6** Mexican Spanish dialogues (`dlg-m-3` through `dlg-m-8`, 8 → **14** total)
  - *En la mesa y la cocina*, *En la paletería: helados y paletas*, *De vacaciones en México y pidiendo direcciones*, *En el mercado: comprando el mandado*, *Conociendo gente en el parque*, *Disculpas y qué se te antoja hacer*
- **`data/shadowing.json`**: **+24** repeat-and-shadowing sentences (`shd-m-09` through `shd-m-32`, 56 → **80** total)
- **`data/drills.json`**: **+48** hands-free drills (12 per new unit `m-7`–`m-10`, 506 → **554** total)

## 4. Optional UI Notes (For UI Bot — Not Modified Here)

All new content renders live immediately because every view reads the JSON files dynamically. The only cosmetic static strings are the hardcoded badge counts in `js/views/practice-hub.js`:
- Hands-free drills badge: currently `444 drills` → actual is **554 drills**
- Graded listening badge: currently `6 passages · 72 links` → actual is **6 passages · 308 links**
- Shadowing badge: currently `56 items` → actual is **80 items**
- Model dialogues badge: currently `8 dialogues` → actual is **14 dialogues**
- Think it out badge: currently `37 chains` → actual is **47 chains** (from prior commit `cb85a8d`)
