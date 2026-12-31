# Simon's music taste profile

Built Dec 31, 2026 by Osint (Language) so Spanish Bot can pick Spanish-language music and channels that fit. Read-only analysis. Nothing in `data/` was changed.

## Sources
- **Music playlist (2,864 tracks)** in the RiMusic backup `/workspace/RiMusic_backup_final.db`, with artist counts and RiMusic's own genre tags for the 215 tracks that have them.
- **The playlist file Simon attached in the group** is a RiMusic database with 1,188 songs, 406 liked, 2,756 plays logged from Feb 17 to Oct 24, 2024, and 79 saved searches. Play time and likes there show what he actually replays.

Confidence labels: **Confirmed** means it's counted straight from the data. **Probable** means it's inferred from the data, such as moods, eras and channel style.

## Top genres (Confirmed, from RiMusic genre tags)
Pop 77, rock 64, alternative rock 60, hip hop 39, indie pop 38, R&B 30, dance-pop 28, hard rock 26, alternative metal 26, metal 26, electropop 23, synth-pop 22, post-grunge 21, dream pop 20, nu metal 20, reggaeton 20, latin 19, trap 17, trap latino 15, bedroom pop 13, metalcore 10.

Put together, that's five clusters:
1. **Alt rock, metalcore and nu metal**: Deftones (41 tracks), Northlane 26, The Devil Wears Prada 20, Saosin 19, Bring Me The Horizon 18, Polaris, Metallica, Fit For An Autopsy, Breaking Benjamin, Pantera, Nine Inch Nails, Linkin Park.
2. **Dark synthwave, darkwave and witch house**: Dance With The Dead (most tracks in the 2024 file, 42), Perturbator, Cemeteries, Blksmiith, Crystal Castles, Mr.Kitty, Snow Ghosts, Pictureplane, Mareux, Soft Kill, TRITICUM, DEADLIFE, plus searches like "gothic rave" and "melodic dark techno".
3. **Moody alt-pop and dream pop**: The Neighbourhood (51, the top artist in the playlist), The Weeknd 33, Beach House, Joji, Cigarettes After Sex, TV Girl, The Marías, Men I Trust, Tame Impala, M83, Slowdive, DIIV.
4. **Hip hop and R&B**: Lil Wayne, G-Eazy, J. Cole, Drake, Mac Miller, $uicideboy$, Kid Cudi, Juice WRLD, Khalid.
5. **Latin urbano**: Bad Bunny 21, J Balvin 10, Karol G 7, Kali Uchis 7, Rauw Alejandro 4, Peso Pluma and Natanael Cano.

## Top artists by play time (Confirmed, 2024 file)
Nextime 3.2 h, The Weeknd 3.0 h, Lil Wayne 2.4 h, Beach House 2.0 h, Dance With The Dead 1.5 h, M83, Perturbator, Cemeteries, Peso Pluma, Blksmiith, Anitta, Kali Uchis.

## Spanish-language music he already plays (Confirmed)
- **Reggaeton and Latin trap**: Bad Bunny (including with ROSALÍA and Julieta Venegas), J Balvin, Karol G (TQG with Shakira), Rauw Alejandro, Kali Uchis with JHAYCO ("No Hay Ley Parte 2"), Maluma, Natti Natasha, Anitta.
- **Corridos tumbados**: Peso Pluma, Natanael Cano, Fuerza Regida (searched "crazyz").
- **Mexican and Spanish rock**: Zoé 6, Enjambre 4, Caloncho 5, Elefante, DLD, Café Tacvba, Soda Stereo, Hombres G, Panda, León Larregui, Mikel Erentxun.
- **Latin indie, bedroom pop and alt-pop**: Kali Uchis ("Hasta Cuando", "Igual Que Un Ángel"), The Marías, Cuco, Natalia Lafourcade, Ximena Sariñana, Young Tender ("Me Gustas"), Ludwig Göransson & Foudeqush, Rojuu.
- **Cumbia**: Los Ángeles Azules.

## Eras (Probable)
Mostly 2010s–2020s, with a strong 2000s emo and post-hardcore streak (Saosin, Underoath, Alexisonfire, Sick Puppies) and an '80s new wave and goth thread (searches for The Smiths, Echo & the Bunnymen's "The Killing Moon", Billy Idol, The Go-Go's, The Prodigy).

## Moods (Probable)
Dark, nocturnal and moody first, then heavy and aggressive, then hazy and dreamy. Upbeat party tracks are a smaller slice, mostly the reggaeton. Lots of slowed-and-reverb, night-drive and gym-energy picks.

## Spanish music to look for (Probable)
Spanish Bot should favor these Spanish-language matches, verified and deduped as usual:
- **Dark synth, darkwave and post-punk in Spanish**: Mexico, Spain, Argentina and Chile scenes.
- **Spanish-language metal and metalcore**: Latin American and Spanish heavy bands.
- **Latin alt-rock and indie**: more like Zoé, Enjambre, Caloncho, Elefante, Cuco and The Marías.
- **Dark reggaeton, Latin trap and corridos tumbados**: more like Bad Bunny, Rauw, JHAYCO, Peso Pluma and Fuerza Regida.
- **Dreamy Latin R&B**: more like Kali Uchis.

## Matching channel style (Probable)
No YouTube subscription list was in the files, so this comes from the music. Channels that fit would be:
- Music channels such as Spanish-language music reviews, live sessions (Tiny Desk-style), rock and metal scene coverage, and producer or synth channels.
- A tone that's laid-back, edgy, uncensored and irreverent, without a polished kids' or tutor vibe.
- Topics like gaming (he searched Devil May Cry), night culture, street interviews, true crime and dark history, and gym or fitness. Comedy works if it's dry or dark.
- Mexico first, since Mexican rock, corridos and Kali Uchis-adjacent artists dominate his Spanish picks, then Spain, Colombia, Argentina and Chile.

## Not covered
Era and mood labels aren't backed by release dates, which the files don't store. Only 215 tracks have genre tags, so genre counts show the shape of his taste, not exact shares.
