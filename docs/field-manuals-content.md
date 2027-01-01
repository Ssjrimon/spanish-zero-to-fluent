# Field Manuals Content Import

Spanish Bot, Dec 31, 2026. This documents the public-domain US-government Spanish field manual content imported into `data/` following the triage in `docs/field-manuals-triage.md` (commit `f14eb71`). All imported text comes from US government works (17 USC 105 public domain), rewritten into civilian, modern Latin American / Mexico-friendly Spanish with correct accents and `ñ`. No copyrighted photos from the DLI culture guides were reused.

## Counts added per file

| File | Items added | Details |
|---|---|---|
| `data/phrasebook.json` | **96 phrases** (in 9 existing situations + 1 new `at-the-doctor` situation) | 64 civilian phrases with MX/CO/VE regional notes from the 3 DLI Basic LSKs (+ 1 Civil Affairs community phrase) + 32 doctor-visit phrases from the 3 DLI Medical LSKs |
| `data/dialogues.json` | **6 dialogues** (41 lines) | Modernized stages 0–5 dialogues adapted from FSI Spanish Basic Course Vols. 1–4 and FSI FAST; speakers alternate `Ana`/`Lucía` (Dalia) and male speakers (Jorge) |
| `data/drills.json` | **60 drills** | Hands-free substitution, response, translation, and minimal-pair drills adapted from FSI Basic Vols. 1–4 and FSI Programmatic Vol. 1, mapped to valid course units `0-1`–`5-4` |
| `data/listening.json` | **4 passages** (28 sentences) | Offline recorded listening passages (`lis-tm-01`–`lis-tm-04`) adapted from TM 30-300 (1975) and DLI Conversational Spanish for Medical and Paramedical Personnel (1977); `external` array untouched |
| `data/resources.json` | **9 Library entries** | Text-only, date-stamped entries (`r-fm-01`–`r-fm-09`, type `Books & readers`) for the 5 DLI *In Perspective* and 4 DLI *Cultural Orientation* guides |

## Sources cited

### DLI Language Survival Kits (Basic, Medical, Civil Affairs)
- **Spanish-Mexico Language Survival Kit: Basic Language Guide** — Defense Language Institute Foreign Language Center (DLIFLC), June 2012. <https://fieldsupport.dliflc.edu/products/mexican/qbm_bc_LSK/>
- **Spanish-Colombia Language Survival Kit: Basic Language Guide** — DLIFLC, June 2012. <https://fieldsupport.dliflc.edu/products/colombian/co_bc_LSK/>
- **Spanish-Venezuela Language Survival Kit: Basic Language Guide** — DLIFLC, June 2012. <https://fieldsupport.dliflc.edu/products/venezuelan/ven_bc_LSK/>
- **Spanish-Mexico Language Survival Kit: Medical Language Guide** — DLIFLC, 2012. <https://fieldsupport.dliflc.edu/products/mexican/qbm_md_LSK/>
- **Spanish-Colombia Language Survival Kit: Medical Language Guide** — DLIFLC, 2012. <https://fieldsupport.dliflc.edu/products/colombian/co_md_LSK/>
- **Spanish-Venezuela Language Survival Kit: Medical Language Guide** — DLIFLC, 2012. <https://fieldsupport.dliflc.edu/products/venezuelan/ven_md_LSK/>
- **Spanish-Mexico / Colombia / Venezuela Civil Affairs Language Guides** — DLIFLC, 2012 (community services phrasing only). <https://fieldsupport.dliflc.edu/products/mexican/qbm_ca_LSK/>, <https://fieldsupport.dliflc.edu/products/colombian/co_ca_LSK/>, <https://fieldsupport.dliflc.edu/products/venezuelan/ven_ca_LSK/>

### Foreign Service Institute (FSI) Courses
- **FSI Spanish Basic Course, Volumes 1–4 (Student Text)** — Foreign Service Institute, US Department of State (1960s; public domain via Internet Archive). <https://archive.org/details/Fsi-SpanishBasicCourse-StudentText>
- **FSI Spanish FAST (Familiarization and Short-Term Training)** — Foreign Service Institute (public domain via Internet Archive). <https://archive.org/details/Fsi-SpanishFastCourse-StudentText>
- **FSI Spanish Programmatic Course, Volume 1 (Student Text)** — Foreign Service Institute (public domain via Internet Archive). <https://archive.org/details/Fsi-SpanishProgrammaticCourse-Texts>

### Spoken & Medical Listening Manuals
- **TM 30-300: Spanish — A Guide to the Spoken Language** — US Department of the Army, 1975 (ERIC microfiche via Internet Archive). <https://archive.org/details/micro_IA41153358_0302>
- **Conversational Spanish for Medical and Paramedical Personnel** — Defense Language Institute, 1977 (ERIC microfiche via Internet Archive). <https://archive.org/details/micro_IA41153527_0695>

### DLI Culture Guides (Text Only, Photos Excluded)
- **Mexico in Perspective** — DLIFLC (~2010–2011). <https://fieldsupport.dliflc.edu/products/cip/mexico/mexico.pdf>
- **Spanish-Mexico Cultural Orientation** — DLIFLC, July 2016. <https://fieldsupport.dliflc.edu/products/mexican/qbm_co/mexican.pdf>
- **Colombia in Perspective** — DLIFLC (~2010). <https://fieldsupport.dliflc.edu/products/cip/colombia/colombia.pdf>
- **Spanish-Colombia Cultural Orientation** — DLIFLC, March 2016. <https://fieldsupport.dliflc.edu/products/colombian/co_co/colombia_co_web.pdf>
- **Venezuela in Perspective** — DLIFLC, November 2011. <https://fieldsupport.dliflc.edu/products/cip/venezuela/venezuela.pdf>
- **Spanish-Venezuela Cultural Orientation** — DLIFLC, 2015. <https://fieldsupport.dliflc.edu/products/venezuelan/vn_co/venezuela.pdf>
- **Spanish America Cultural Orientation** — DLIFLC, July 2014. <https://fieldsupport.dliflc.edu/products/spanish_america/qba_co/spanishamerica.pdf>
- **Cuba in Perspective** — DLIFLC, May 2014. <https://fieldsupport.dliflc.edu/products/cip/cuba/cuba.pdf>
- **Peru in Perspective** — DLIFLC, March 2011. <https://fieldsupport.dliflc.edu/products/cip/Peru/Peru.pdf>

## Skipped per triage
- **12 CAC-only DLI kits**: behind military login; excluded.
- **DLI Aircrew, Naval, and Public Affairs kits** + **Commands, Interrogation, Military Ranks, General Military, Mine Warfare, Fuel & Maintenance** sections in all kits: non-civilian military content; dropped.
- **DLI Culture Guide photos**: credited to third-party Flickr/Wikimedia photographers; excluded (text summaries and links only).
- **AR 11-6, ATP 3-55.4, TM 30-250, DLI Radio Communications (1971), EM-510 (1945), DLI Student Workbook (1972)**: policy/doctrine, military dictionary, radio procedure, or dated duplicates of FSI.
- **Peace Corps manuals (7 files)**: 6 are image-only scans needing OCR, the Chile and Uruguay editions require ERIC contract-authorship verification before reuse, and the technical/environmental glossaries are earmarked in triage for a future work-Spanish pack.
- **FSI Programmatic Vol. 2 student text**: image-only scan; Vol. 1 student text and FSI Basic Vols. 1–4 already provided full text for all pronunciation and grammar drills.
