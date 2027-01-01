# Field manuals triage

Osint (Language), Dec 31, 2026. This covers the 53 public PDFs in `/workspace/field-manuals/language/`, and it's read-only: nothing in `data/` changed. The 12 DLI survival kits that need a CAC login were skipped. On Dec 31 every source URL in `catalog.csv` returned HTTP 200.

**Ratings.** Confirmed means the reuse status comes from the file itself, the official publisher, or an archive.org public-domain mark. Probable means it's a US government work, but a detail is unchecked, such as the author or a third-party mirror.

## Bottom line
- **The text is free to reuse.** All 53 are works of the US government (DLI, FSI, War Department, Army or Peace Corps), and 17 USC 105 puts those in the public domain.
- **Don't reuse the photos.** The DLI culture guides ("in Perspective" and "Cultural Orientation") have 36–77 photo credits each, mostly to Flickr and Wikimedia photographers. Those images belong to their photographers, so use the text only.
- **Some files are scans with no text layer.** All 7 Peace Corps files except *Spanish for Specialized Technical Jobs*, plus FSI Programmatic vol. 2 student text and TM 30-250, need OCR before they can be used.
- **Rewrite the military tone.** The survival kits are written for troops, with phrases like "Stop!", "Hands up" and interrogation lines. Keep the civilian situations, reword them for a learner, and drop the military sections.

## Approved for the app

### Survival kits to phrasebook situations (Confirmed public, text only)
These are the Basic kits for Mexico, Colombia and Venezuela (June 2012 editions, 69–76 pages each), which give three regional versions of the same phrases.

| Kit section | Phrasebook situation |
|---|---|
| Greetings / Introductions, Relatives | Meeting people, family |
| Helpful Words, Phrases & Questions | Core survival phrases |
| Numbers, Days of the Week / Time | Numbers, dates, telling time |
| Directions, Locations, Descriptions | Getting around, asking the way |
| Food & Sanitation | Restaurant, shopping for food |
| Lodging | Hotel, renting |
| Customs (Port of Entry) | Airport, border |
| Weather, Occupations | Small talk |
| Emergency Terms, Medical / General, Body Parts | Emergencies, doctor or pharmacy |

- **Medical kits (3 countries, 100–114 pages):** best for an "At the doctor" pack, covering symptoms, body parts and instructions.
- **Civil Affairs kits (3):** only the community and interview phrases are useful, for asking about a neighborhood, services and needs.
- **Skip:** the Aircrew, Naval and Public Affairs kits, and from every kit the Commands, Interrogation, Military Ranks, General Military, Mine Warfare and Fuel & Maintenance sections.
- **Regional tags:** mark each phrase MX, CO or VE. Where the three kits differ on the same phrase, that's a ready-made "how they say it in…" comparison.

### FSI to drills and dialogues (Confirmed public domain, archive.org public-domain mark)
- **FSI Spanish Basic Course, vols. 1–4 (2,496 pages):** every unit has a short dialogue and then substitution, response and translation drills. This is the best single source for Drills and Dialogues. It's 1960s Latin American Spanish, so update dated vocabulary and prices.
- **FSI Programmatic, vols. 1–2 (student texts, workbooks and instructor manuals):** pronunciation and sound-discrimination frames, useful for pronunciation and minimal-pair drills. The vol. 2 student text is a scan and needs OCR.
- **FSI FAST (588 pages):** a short survival course that fits beginner situations alongside the survival kits.
- **Audio (Unverified):** FSI's original course audio is widely mirrored as public domain but wasn't downloaded or checked here. If it's confirmed, it could sit next to the Dalia and Jorge voices as authentic recordings.

### TM 30-300 to listening (Probable public: US government work via ERIC on archive.org)
- **TM 30-300, *Spanish: A Guide to the Spoken Language* (1975, 83 pages):** short spoken exchanges that suit Listening scripts voiced by Dalia and Jorge.
- **Backup listening scripts:** the *DLI Conversational Spanish for Medical and Paramedical Personnel* (1977, 252 pages) dialogues. The 1954 "©" in it is only a bibliography citation, not a claim on the book.

### Culture guides to the Library (Confirmed public text; photos excluded)
- **In Perspective guides:** Colombia, Cuba, Mexico, Peru and Venezuela.
- **Cultural Orientation guides:** Colombia, Mexico, Venezuela and Spanish America.
- **Use:** Library culture entries and reading passages. Date-stamp facts about politics, the economy and security, since some are years old.

### Peace Corps (Probable public)
- **What they are:** US government works, in ERIC as ED402742, ED402753, ED402766 and ED402784. The copies came from the third-party mirror fsi-languages.yojik.eu, not from ERIC or Peace Corps directly.
- **Authorship:** the Chile and Uruguay manuals may have been written by local teachers under contract, so check the ERIC record for each before reusing its text.
- **Technical and environmental glossaries:** these suit a future vocabulary pack for work Spanish.
- **OCR:** everything except *Spanish for Specialized Technical Jobs* needs it.

## Not for the app
- **AR 11-6 and ATP 3-55.4:** Army policy and interpreter doctrine, not learner content.
- **TM 30-250 Military Dictionary:** a military word list, and a scan with no text.
- **DLI Radio Communications Procedures (1971):** only radio procedure.
- **EM-510 (1945) and the DLI Student Workbook (1972):** dated and mostly duplicated by FSI. Keep them only as backup drill material.

## Suggested order for Spanish Bot
1. Phrasebook from the 3 Basic kits, with MX, CO and VE tags.
2. FSI Basic vol. 1 dialogues and drills.
3. TM 30-300 listening scripts.
4. "At the doctor" pack from the Medical kits.
5. Library culture entries (text only).
