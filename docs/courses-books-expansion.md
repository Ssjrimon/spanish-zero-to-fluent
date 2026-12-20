# Courses, books and methods expansion (plus popular YouTube channels)

Scope: data/ and docs/ only. Base commit before this change: ec4b977.

## Counts added

| File | Before | Added | After |
|---|---|---|---|
| data/resources.json | 358 | 69 | 427 |
| data/listening.json (external) | 308 | 46 | 354 |
| data/techniques.json | 21 | 5 | 26 |
| data/think-it-out.json (chains) | 47 | 6 (44 steps) | 53 |
| data/drills.json | 554 | 36 | 590 |

resources.json additions by type: Tools 18 (courses and platforms), Books & readers 37, TV, film & YouTube 13 (Language Transfer playlist and channel plus 11 popular channels), Podcasts 1 (Language Transfer on SoundCloud).

listening.json additions by type: website 22 (course sites and audiobook libraries), youtube-channel 12, youtube-video 11 (Language Transfer playlist + 10 milestone tracks), podcast 1.

## Deduplication

Already present, so not added again: SpanishPod101 (podcast feed, r28), Coffee Break Spanish, Notes in Spanish, italki, Destinos, Extr@ en español, Short Stories in Spanish for Beginners Vol. 1 (r42), Madrigal's Magic Key to Spanish (r43), Practice Makes Perfect: Complete Spanish Grammar (r44), Breaking Out of Beginner's Spanish (r45), El principito (r46, book; the AlbaLearning audio version is new), Como agua para chocolate, Pedro Páramo, Cien años de soledad, El laberinto de la soledad. Language Transfer was not present anywhere.
YouTube channels already present: Luisito Comunica, CuriosaMente, Easy Spanish, Hola Spanish, Español con Juan, Why Not Spanish?, superholly, Butterfly Spanish, Spanish With Paul, Dreaming Spanish, TheLanguageBro, Mextalki, Spring Spanish, MILENIO.

No duplicate IDs or URLs in resources.json or listening.json after the change.

## Courses, audio programs and platforms (Library → Tools)

| ID | Name | URL | Check |
|---|---|---|---|
| r359 | Pimsleur – Spanish (Latin American) | https://www.pimsleur.com/learn-spanish-latin-american/ | HTTP 200 |
| r360 | SpanishPod101 (course site) | https://www.spanishpod101.com/ | HTTP 200 |
| r361 | Rosetta Stone – Spanish (Latin American) | https://www.rosettastone.com/learn-spanish/ | HTTP 200 |
| r362 | Michel Thomas Method Spanish | https://www.michelthomas.com/landing-page/mtm-spanish/ | HTTP 200 |
| r363 | Assimil – Spanish (e-course, English base) | https://www.assimil.com/en/e-courses/1874-e-methode-spanish-9782700564952.html | HTTP 200 |
| r364 | FSI Spanish Basic Course (Volume 1, audio + text) | https://archive.org/details/Fsi-SpanishBasicCourse-Volume1 | HTTP 200 |
| r365 | FSI Spanish Basic Course – Student Text | https://archive.org/details/Fsi-SpanishBasicCourse-StudentText | HTTP 200 |
| r366 | DLI Spanish Basic Course | https://www.fsi-language-courses.org/spanish/courses/dli-spanish-basic-course/ | HTTP 200 |
| r367 | Peace Corps Spanish Language Course | https://www.fsi-language-courses.org/spanish/courses/peace-corps-spanish-language-course/ | HTTP 200 |
| r368 | FSI Language Courses – Spanish (FSI, DLI and Peace Corps index) | https://www.fsi-language-courses.org/spanish/ | HTTP 200 |
| r369 | Language Transfer – Complete Spanish (official course page) | https://www.languagetransfer.org/complete-spanish | HTTP 200 |
| r370 | Babbel – Learn Spanish | https://www.babbel.com/learn-spanish | HTTP 200 |
| r371 | Busuu – Learn Spanish | https://www.busuu.com/en/course/learn-spanish-online | HTTP 200 |
| r372 | LingQ – Learn Spanish | https://www.lingq.com/en/learn-spanish-online/ | HTTP 200 |
| r373 | Glossika | https://www.glossika.com/ | HTTP 200 |
| r374 | Kwiziq Spanish | https://spanish.kwiziq.com/ | HTTP 200 |
| r375 | BaseLang | https://baselang.com/ | HTTP 200 |
| r376 | Preply – Spanish tutors | https://preply.com/en/online/spanish-tutors | HTTP 200 |

Language Transfer audio:
| ID | Name | URL | Check |
|---|---|---|---|
| r379 | Language Transfer – Complete Spanish (SoundCloud) | https://soundcloud.com/languagetransfer/sets/complete-spanish | HTTP 200 |

## Language Transfer – Complete Spanish (90 tracks)

- Official course page: https://www.languagetransfer.org/complete-spanish (HTTP 200). It links the official YouTube playlist PLeA5t3dWTWvvwf5fw0Nl7mVk0OUjP1Ln2 and the SoundCloud set.
- The playlist "Complete Spanish" by the Language Transfer channel lists all 90 tracks (Track 1 … Track 90 (END)); every track number 1–90 is present once. oEmbed returns title "Complete Spanish", author "Language Transfer".
- Five-part progression used for the milestone links:
  - Part 1, tracks 1–20: Latin cognates and core verbs.
  - Part 2, tracks 21–40: present tense and pronouns.
  - Part 3, tracks 41–60: past tenses (preterite and imperfect).
  - Part 4, tracks 61–75: future, conditional and commands.
  - Part 5, tracks 76–90: subjunctive ("mood tense") and mastery.

Milestone tracks added to Listening:
| Listening ID | Track | URL |
|---|---|---|
| lis-language-transfer-language-transfer-complete-spanish-track-1 | Language Transfer – Complete Spanish, Track 1 | https://www.youtube.com/watch?v=6OZbL91GXGI |
| lis-language-transfer-language-transfer-complete-spanish-track-20 | Language Transfer – Complete Spanish, Track 20 | https://www.youtube.com/watch?v=VfMQwRTF86A |
| lis-language-transfer-language-transfer-complete-spanish-track-21 | Language Transfer – Complete Spanish, Track 21 | https://www.youtube.com/watch?v=IidJvT1X6eo |
| lis-language-transfer-language-transfer-complete-spanish-track-40 | Language Transfer – Complete Spanish, Track 40 | https://www.youtube.com/watch?v=Y9cBGabBPak |
| lis-language-transfer-language-transfer-complete-spanish-track-41 | Language Transfer – Complete Spanish, Track 41 | https://www.youtube.com/watch?v=L9lTKPBarxA |
| lis-language-transfer-language-transfer-complete-spanish-track-60 | Language Transfer – Complete Spanish, Track 60 | https://www.youtube.com/watch?v=rHwhJ7-H2CM |
| lis-language-transfer-language-transfer-complete-spanish-track-61 | Language Transfer – Complete Spanish, Track 61 | https://www.youtube.com/watch?v=417AEDlVhBc |
| lis-language-transfer-language-transfer-complete-spanish-track-75 | Language Transfer – Complete Spanish, Track 75 | https://www.youtube.com/watch?v=VnUkwDeJMt4 |
| lis-language-transfer-language-transfer-complete-spanish-track-76 | Language Transfer – Complete Spanish, Track 76 | https://www.youtube.com/watch?v=WIlJ4dfXrgo |
| lis-language-transfer-language-transfer-complete-spanish-track-90-end | Language Transfer – Complete Spanish, Track 90 (END) | https://www.youtube.com/watch?v=bLQ35y5ZCyU |

### Think It Out chains (Language Transfer patterns)

| Chain | Unit | Topic | Steps |
|---|---|---|---|
| think-lt-1 | 0-1 | Latin cognate conversion (-tion → -ción, -dad, -oso, -ation noun → -ar verb) | 8 |
| think-lt-2 | 2-1 | Pronoun placement and verb stacking (lo quiero ver / quiero verlo, me lo puedes dar / puedes dármelo) | 8 |
| think-lt-3 | 3-1 | Preterite (point in time) vs imperfect (-aba/-ía ongoing line) | 7 |
| think-lt-4 | 4-1 | Future and conditional (hablaré / hablaría, tendré / tendría) | 7 |
| think-lt-5 | 5-2 | Rule of the opposite vowel: commands and subjunctive (hable, coma, quiero que vengas, donde quieras) | 7 |
| think-lt-6 | 2-6 | Reflexive and se (levantarse, se habla, se me olvidó, nos perdimos) | 7 |

### Hands-free drills

36 drills with cues starting "(Language Transfer)": 6 each in units 0-1, 2-1, 2-6, 3-1, 4-1 and 5-2 (ids drill-lt-01 … drill-lt-36).

## Popular Spanish YouTube channels (Library → TV, film & YouTube; Listening → youtube-channel)

| ID | Name | URL | Check |
|---|---|---|---|
| r377 | Language Transfer – Complete Spanish (all 90 tracks, official playlist) | https://www.youtube.com/playlist?list=PLeA5t3dWTWvvwf5fw0Nl7mVk0OUjP1Ln2 | HTTP 200 |
| r378 | Language Transfer (YouTube channel) | https://www.youtube.com/@LanguageTransfer | HTTP 200 |
| r380 | Alan por el mundo (YouTube) | https://www.youtube.com/@Alanxelmundo | HTTP 200 |
| r381 | La Capital (YouTube) | https://www.youtube.com/@lacapitalcocina | HTTP 200 |
| r382 | Jauja Cocina Mexicana (YouTube) | https://www.youtube.com/@JaujaCocinaMexicana | HTTP 200 |
| r383 | Coreano Vlogs (YouTube) | https://www.youtube.com/@CoreanoVlogs | HTTP 200 |
| r384 | Alex Tienda (YouTube) | https://www.youtube.com/@AlexTienda | HTTP 200 |
| r385 | QuantumFracture (YouTube) | https://www.youtube.com/@QuantumFracture | HTTP 200 |
| r386 | Date un Vlog (YouTube) | https://www.youtube.com/@DateunVlog | HTTP 200 |
| r387 | Roberto Mtz (YouTube) | https://www.youtube.com/@RobertoMtzTV | HTTP 200 |
| r388 | Leyendas Legendarias (YouTube) | https://www.youtube.com/@leyendaspodcast | HTTP 200 |
| r389 | SpanishPod101 (YouTube channel) | https://www.youtube.com/@spanishpod101 | HTTP 200 |
| r390 | Lingo Dreams (YouTube channel) | https://www.youtube.com/@LingoDreams | HTTP 200 |

Channel URLs were checked with curl (HTTP 200 and the channel's og:title); YouTube oEmbed does not support channel URLs. The playlist was checked with oEmbed and yt-dlp.

## Books, comics, manga and audiobook libraries (Library → Books & readers)

| ID | Name | URL | Check |
|---|---|---|---|
| r391 | El monstruo de colores | https://www.annallenas.com/ilustracion-editorial/el-monstruo-de-colores.html | HTTP 200 |
| r392 | La oruga muy hambrienta (The Very Hungry Caterpillar, Spanish edition) | https://en.wikipedia.org/wiki/The_Very_Hungry_Caterpillar | HTTP 200 |
| r393 | Donde viven los monstruos (Where the Wild Things Are, Spanish edition) | https://es.wikipedia.org/wiki/Donde_viven_los_monstruos | HTTP 200 |
| r394 | Cuentos de la selva | https://books.apple.com/us/book/cuentos-de-la-selva/id1216097090 | HTTP 200 |
| r395 | Platero y yo | https://books.apple.com/us/book/platero-y-yo/id506210717 | HTTP 200 |
| r396 | Diario del Wimpy Kid 1 – Un renacuajo (Diary of a Wimpy Kid, Latin American Spanish edition) | https://books.apple.com/us/book/diario-del-wimpy-kid-1-un-renacuajo-diary-of-a-wimpy-kid/id6755381032 | HTTP 200 |
| r397 | CONALITEG – Libros de texto gratuitos (Mexico) | https://libros.conaliteg.gob.mx/ | HTTP 200 |
| r398 | AlbaLearning – Spanish audiobooks with parallel texts | https://www.albalearning.com/ListadoParalelos.aspx | HTTP 200 |
| r399 | AlbaLearning – El Principito (parallel text audio) | https://www.albalearning.com/TextosParalelosObras.aspx?id=1320 | HTTP 200 |
| r400 | AlbaLearning – Horacio Quiroga (audiobooks) | https://www.albalearning.com/Autor.aspx?id=377 | HTTP 200 |
| r401 | Mafalda | https://books.apple.com/us/book/todo-mafalda-edici%C3%B3n-definitiva/id1436913941 | HTTP 200 |
| r402 | Condorito | https://www.condorito.cl/ | HTTP 200 |
| r403 | El Eternauta | https://books.apple.com/us/book/el-eternauta/id6444985240 | HTTP 200 |
| r404 | MANGA Plus by SHUEISHA (Español) | https://mangaplus.shueisha.co.jp/updates?lang=esp | HTTP 200 |
| r405 | WEBTOON en Español | https://www.webtoons.com/es/ | HTTP 200 |
| r406 | Short Stories in Spanish for Beginners, Volume 2 | https://books.apple.com/us/book/short-stories-in-spanish-for-beginners-volume-2/id6443263827 | HTTP 200 |
| r407 | Easy Spanish Step-by-Step | https://books.apple.com/us/book/easy-spanish-step-by-step/id529459383 | HTTP 200 |
| r408 | Practice Makes Perfect: Complete Spanish All-in-One | https://books.apple.com/us/book/practice-makes-perfect-complete-spanish-all-in-one/id629530418 | HTTP 200 |
| r409 | 501 Spanish Verbs | https://books.apple.com/us/book/501-spanish-verbs-tenth-edition/id6471981543 | HTTP 200 |
| r410 | Harry Potter y la piedra filosofal | https://books.apple.com/us/book/harry-potter-y-la-piedra-filosofal/id6451476464 | HTTP 200 |
| r411 | Los Juegos del Hambre | https://books.apple.com/us/book/los-juegos-del-hambre-1-los-juegos-del-hambre/id1579477477 | HTTP 200 |
| r412 | El Alquimista | https://books.apple.com/us/book/el-alquimista/id1362553701 | HTTP 200 |
| r413 | La ciudad de las bestias | https://books.apple.com/us/book/la-ciudad-de-las-bestias-memorias-del-%C3%A1guila-y-del-jaguar-1/id775179979 | HTTP 200 |
| r414 | El diario de Ana Frank | https://books.apple.com/us/book/el-diario-de-ana-frank/id1229374947 | HTTP 200 |
| r415 | El ladrón del rayo (Percy Jackson y los dioses del Olimpo 1) | https://books.apple.com/us/book/el-ladr%C3%B3n-del-rayo-percy-jackson-y-los-dioses-del-olimpo-1/id1488336104 | HTTP 200 |
| r416 | El llano en llamas | https://books.apple.com/us/book/el-llano-en-llamas/id1466600373 | HTTP 200 |
| r417 | Aura | https://en.wikipedia.org/wiki/Aura_(novel) | HTTP 200 |
| r418 | Crónica de una muerte anunciada | https://books.apple.com/us/book/cr%C3%B3nica-de-una-muerte-anunciada/id961220516 | HTTP 200 |
| r419 | La sombra del viento | https://books.apple.com/us/book/la-sombra-del-viento/id1552014120 | HTTP 200 |
| r420 | La casa de los espíritus | https://books.apple.com/us/book/la-casa-de-los-esp%C3%ADritus/id778836544 | HTTP 200 |
| r421 | Ficciones | https://books.apple.com/us/book/ficciones/id6443194838 | HTTP 200 |
| r422 | El túnel | https://books.apple.com/us/book/el-t%C3%BAnel/id474138637 | HTTP 200 |
| r423 | Temporada de huracanes | https://books.apple.com/us/book/temporada-de-huracanes/id1214656252 | HTTP 200 |
| r424 | Los detectives salvajes | https://books.apple.com/us/book/los-detectives-salvajes/id1139904849 | HTTP 200 |
| r425 | Project Gutenberg – Spanish books | https://www.gutenberg.org/browse/languages/es | HTTP 200 |
| r426 | LibriVox – Spanish audiobooks | https://librivox.org/search?primary_key=52&search_category=language&search_page=1&search_form=get_results | HTTP 200 |
| r427 | Biblioteca Virtual Miguel de Cervantes | https://www.cervantesvirtual.com/ | HTTP 200 |

Notes on book links:
- Apple Books pages are used where the Spanish edition is sold there, matching the existing book entries.
- Open Library work pages returned a human-verification page to curl, so they were not used.
- El monstruo de colores links the author's official page. La oruga muy hambrienta links the English Wikipedia page for the book (no Spanish-edition store page was found on Apple Books). Donde viven los monstruos links the Spanish Wikipedia page. Aura links its Wikipedia page because the Apple Books edition found is English-only.
- Diario del Wimpy Kid uses the Latin American Spanish edition (the Spain edition is called Diario de Greg).

## Techniques added (data/techniques.json)

| ID | Title | Category |
|---|---|---|
| tech-language-transfer-thinking-method | Language Transfer / Michel Thomas Thinking Method | Thinking |
| tech-pimsleur-graduated-interval-recall | Pimsleur: Graduated Interval Recall and Anticipation | Memory |
| tech-assimil-passive-active-wave | Assimil: Passive-to-Active Wave with Parallel Text | Strategy |
| tech-glossika-mass-sentence-repetition | Glossika: Mass Sentence Repetition | Pronunciation & Speaking |
| tech-extensive-reading-graded-readers-comics | Extensive Reading: Graded Readers, Kids’ Books, Comics and Manga | Reading |

## Separation of YouTube channels, Podcasts and Music (audit)

Read-only inspection of the UI:
- Library (js/views/library.js) has a fixed Type list: All, Music, Podcasts, Books & readers, News & politics, TV, film & YouTube, Tools. There is no separate "YouTube channels" type, so channels sit inside TV, film & YouTube together with single videos, playlists, films and shows.
- Practice Hub → Listening (js/views/hub-listening.js) already has separate Type chips: youtube-channel, podcast, song, youtube-video, website, film, show.

Data audit (existing + new):
- Library: all Music entries are songs, song channels (Rockalingua, Spanish Playground) or LyricsTraining. No song is outside Music.
- Library Podcasts: 21 Apple Podcasts feeds, the new Language Transfer SoundCloud set, and one YouTube video, r318 "Polyglot Explains How to Become Fluent in 2026" (Dreaming Spanish), which is filed as Podcasts.
- Library News & politics holds two news podcasts (r65 Hoy en EL PAÍS, r66 El Washington Post). They are news first, so they were left there.
- Library r296 is a YouTube short podcast clip under TV, film & YouTube.
- Listening: 10 Dreaming Spanish podcast episodes hosted on YouTube are typed podcast; the same videos' Library entry r318 is Podcasts, so this is consistent. Rockalingua and Spanish Playground channels are youtube-channel in Listening but Music in Library.
- New entries follow the split: channels → TV, film & YouTube / youtube-channel; Language Transfer audio → Podcasts / podcast; course sites → Tools / website; no music added.

Optional UI work for UI/UX/Designer:
1. Library: add a "YouTube channels" type (or a sub-filter inside TV, film & YouTube) so channels are separate from videos, films and shows.
2. Decide how YouTube-hosted podcast episodes should be typed (Podcasts vs TV/YouTube) and align r318 and the 10 Listening podcast episodes.
3. Refresh hardcoded Practice Hub badges: "444 drills" (now 590), "37 chains" (now 53), "20 techniques" (now 26; Library card also says 20).
4. Think It Out chain picker labels chains only by unit and step count, so several chains in one unit (for example the Language Transfer and Paul chains) look the same; showing the chain id or topic would help.
