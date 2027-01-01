# YouTube channels and current popular music expansion

Scope: `data/` and `docs/` only. No UI files (`js/`, `css/`, `sw.js`) were modified. Base commit before this change: `95469af`.

## Counts added

| File | Before | Added | After |
|---|---|---|---|
| data/resources.json | 427 | 150 (100 YouTube channels + 50 songs) | 577 |
| data/listening.json (external) | 354 | 150 (100 youtube-channel + 50 song) | 504 |

resources.json channel additions by type: News & politics 19 (news channels), TV, film & YouTube 81. Songs are `type: "Music"`.

listening.json additions by type: youtube-channel 100, song 50. Each listening entry links back to its Library entry through `resourceId`.

## How the channels show up

The Library "YouTube channels" chip is computed from the URL: a `youtube.com/@handle` (or `/c/`, `/channel/`, `/user/`) link counts as a channel regardless of `type`. All 100 new channels use `https://www.youtube.com/@handle`, so they appear under that chip. The chip now matches 131 Library entries (31 before). News channels keep `type: "News & politics"`, matching the existing NMás / MILENIO channel entries; the rest use `type: "TV, film & YouTube"`, matching the existing creator channels.

Fields follow the existing channel entries: `id`, `type`, `name` ("<channel> (YouTube)"), `by`, `level`, `region` (country adjective, e.g. Mexican, Colombian, Argentine, Spain), `href`, `use`. The `use` text ends with the country and category, plus the approximate subscriber count as shown on the channel page in December 2026.

## Verification

- Every channel URL was fetched on 2026-12-31 and returned HTTP 200, and the page `og:title` matched the channel name recorded here.
- Every song video was checked with YouTube oEmbed (HTTP 200) and the returned video title/channel is recorded in `listening.json` under `verified`.
- Song popularity comes from the Spotify daily charts for Mexico, Colombia, Argentina, Spain, Chile and Peru (kworb.net mirror, chart date 2026-12-29) and Billboard Hot Latin Songs (week of January 2, 2027).
- Lyric excerpts come from lrclib.net (`https://lrclib.net/api/search`). Each excerpt line was checked to be an exact line of the lrclib text (ignoring trailing ad-libs in parentheses). Maximum 3 lines per song; the repo is public.
- Deduplicated against existing entries: none of the 100 channels or 50 songs was already in `data/resources.json` or `data/listening.json`. No duplicate IDs or URLs after the change.

## Channels by country

| Country | Channels |
|---|---|
| Mexico | 25 |
| Spain | 14 |
| Colombia | 10 |
| Argentina | 10 |
| Chile | 6 |
| Peru | 5 |
| Venezuela | 4 |
| Puerto Rico | 3 |
| Dominican Republic | 3 |
| Cuba | 3 |
| Ecuador | 3 |
| Uruguay | 3 |
| El Salvador | 2 |
| Guatemala | 2 |
| Costa Rica | 2 |
| Honduras | 1 |
| Nicaragua | 1 |
| Bolivia | 1 |
| Paraguay | 1 |
| Panama | 1 |
| **Total** | **100** |

## Channels added

| Library ID | Listening ID | Channel | Country | Category | URL | Subscribers (approx.) |
|---|---|---|---|---|---|---|
| r428 | lis-werever2morro-werever2morro | Werever2morro | Mexico | Comedy | https://www.youtube.com/@werevertumorro | 16.5 million |
| r429 | lis-yuya-yuya | Yuya | Mexico | Vlogs | https://www.youtube.com/@Yuya | 24.5 million |
| r430 | lis-juanpa-zurita-juanpa-zurita | Juanpa Zurita | Mexico | Vlogs | https://www.youtube.com/@juanpazurita | 11.3 million |
| r431 | lis-lospolinesios-lospolinesios | LosPolinesios | Mexico | Vlogs | https://www.youtube.com/@LosPolinesios | 27.5 million |
| r432 | lis-kimberly-loaiza-kimberly-loaiza | Kimberly Loaiza | Mexico | Vlogs | https://www.youtube.com/@KimberlyLoaiza | 47.7 million |
| r433 | lis-franco-escamilla-franco-escamilla | Franco Escamilla | Mexico | Comedy | https://www.youtube.com/@francoescamilla | 14.5 million |
| r434 | lis-escorpion-dorado-el-chido-escorpion-dorado-el-chido | Escorpión Dorado el Chido | Mexico | Street interviews | https://www.youtube.com/@escorpiondorado | 4.08 million |
| r435 | lis-doble-g-doble-g | Doble G | Mexico | Street interviews | https://www.youtube.com/@GUSGRI | 6.29 million |
| r436 | lis-untalfredo-untalfredo | UNTALFREDO | Mexico | Street interviews | https://www.youtube.com/@untalfredo | 3.43 million |
| r437 | lis-slobotzky-slobotzky | Slobotzky | Mexico | Comedy | https://www.youtube.com/@Slobotzky | 3.24 million |
| r438 | lis-quepario-quepario | QueParió! | Mexico | Comedy | https://www.youtube.com/@QuePario | 3.53 million |
| r439 | lis-backdoor-backdoor | Backdoor | Mexico | Comedy | https://www.youtube.com/@backdoor | 5.85 million |
| r440 | lis-luisitorey-luisitorey | luisitorey | Mexico | Comedy | https://www.youtube.com/@luisitorey | 9.57 million |
| r441 | lis-campechaneando-campechaneando | Campechaneando | Mexico | News | https://www.youtube.com/@Campechaneando | 3.41 million |
| r442 | lis-el-fedelobo-el-fedelobo | El Fedelobo | Mexico | Gaming | https://www.youtube.com/@elfedelobo | 8.53 million |
| r443 | lis-ari-gameplays-ari-gameplays | Ari Gameplays | Mexico | Gaming | https://www.youtube.com/@arigameplays | 4.04 million |
| r444 | lis-rivers-rivers | Rivers | Mexico | Gaming | https://www.youtube.com/@Rivers_gg | 4.68 million |
| r445 | lis-farid-dieck-farid-dieck | Farid Dieck | Mexico | Film & psychology | https://www.youtube.com/@FaridDieckOficial | 13.9 million |
| r446 | lis-diego-ruzzarin-diego-ruzzarin | Diego Ruzzarin | Mexico | Podcasts & interviews | https://www.youtube.com/@DiegoRuzzarin | 1.9 million |
| r447 | lis-bully-magnets-bully-magnets | Bully Magnets | Mexico | History | https://www.youtube.com/@BullyMagnets | 714 thousand |
| r448 | lis-de-mi-rancho-a-tu-cocina-de-mi-rancho-a-tu-cocina | De mi Rancho a Tu Cocina | Mexico | Cooking | https://www.youtube.com/@DemiRanchoaTuCocina | 4.58 million |
| r449 | lis-vicky-receta-facil-vicky-receta-facil | VICKY RECETA FACIL | Mexico | Cooking | https://www.youtube.com/@VICKYRECETAFACIL | 6.85 million |
| r450 | lis-kiwilimon-kiwilimon | kiwilimón | Mexico | Cooking | https://www.youtube.com/@kiwilimon | 2.39 million |
| r451 | lis-yordi-rosado-yordi-rosado | Yordi Rosado | Mexico | Podcasts & interviews | https://www.youtube.com/@YordiRosado | 4.59 million |
| r452 | lis-penitencia-penitencia | Penitencia | Mexico | True crime | https://www.youtube.com/@Penitencia_mx | 2.95 million |
| r453 | lis-juansguarnizo-juansguarnizo | JuanSGuarnizo | Colombia | Gaming | https://www.youtube.com/@JuanSGuarnizo | 6.22 million |
| r454 | lis-mrstiven-tc-mrstiven-tc | MrStiven Tc | Colombia | Gaming | https://www.youtube.com/@MrStivenTc | 12.8 million |
| r455 | lis-kika-nieto-kika-nieto | Kika Nieto | Colombia | Vlogs | https://www.youtube.com/@KikaNieto | 7.72 million |
| r456 | lis-juanpis-gonzalez-juanpis-gonzalez | Juanpis González | Colombia | Comedy | https://www.youtube.com/@JuanpisGonzalez | 2.97 million |
| r457 | lis-lokillo-florez-lokillo-florez | Lokillo Florez | Colombia | Comedy | https://www.youtube.com/@LokilloFlorez | 1.83 million |
| r458 | lis-la-pulla-la-pulla | La Pulla | Colombia | News | https://www.youtube.com/@LaPulla | 1.44 million |
| r459 | lis-noticias-caracol-noticias-caracol | Noticias Caracol | Colombia | News | https://www.youtube.com/@noticiascaracol | 8.02 million |
| r460 | lis-el-tiempo-el-tiempo | EL TIEMPO | Colombia | News | https://www.youtube.com/@ElTiempo | 2.84 million |
| r461 | lis-pautips-pautips | Pautips | Colombia | Vlogs | https://www.youtube.com/@Pautips | 9.09 million |
| r462 | lis-platzi-platzi | Platzi | Colombia | Education | https://www.youtube.com/@Platzi | 1.95 million |
| r463 | lis-coscu-coscu | Coscu | Argentina | Gaming | https://www.youtube.com/@Coscu | 4.87 million |
| r464 | lis-spreen-spreen | Spreen | Argentina | Gaming | https://www.youtube.com/@Spreen | 8.51 million |
| r465 | lis-luzu-tv-luzu-tv | LUZU TV | Argentina | Streaming & podcasts | https://www.youtube.com/@luzutv | 3.46 million |
| r466 | lis-paren-la-mano-paren-la-mano | Paren la mano | Argentina | Comedy | https://www.youtube.com/@Parenlamano | 296 thousand |
| r467 | lis-paulina-cocina-paulina-cocina | Paulina Cocina | Argentina | Cooking | https://www.youtube.com/@paulinacocina | 4.76 million |
| r468 | lis-un-mundo-inmenso-un-mundo-inmenso | Un Mundo Inmenso | Argentina | Geography | https://www.youtube.com/@UnMundoInmenso | 1.8 million |
| r469 | lis-todo-noticias-todo-noticias | Todo Noticias | Argentina | News | https://www.youtube.com/@todonoticias | 5.22 million |
| r470 | lis-infobae-infobae | Infobae | Argentina | News | https://www.youtube.com/@Infobae | 1.98 million |
| r471 | lis-tyc-sports-tyc-sports | TyC Sports | Argentina | Sports | https://www.youtube.com/@tycsports | 3.57 million |
| r472 | lis-suprapixel-suprapixel | SupraPixel | Argentina | Tech | https://www.youtube.com/@SupraPixel | 2.29 million |
| r473 | lis-auronplay-auronplay | AuronPlay | Spain | Comedy | https://www.youtube.com/@AuronPlay | 29 million |
| r474 | lis-elrubiusomg-elrubiusomg | elrubiusOMG | Spain | Gaming | https://www.youtube.com/@elrubiusOMG | 41 million |
| r475 | lis-ibai-ibai | Ibai | Spain | Streaming & sports | https://www.youtube.com/@IbaiLlanos | 17.5 million |
| r476 | lis-the-wild-project-the-wild-project | The Wild Project | Spain | Podcasts & interviews | https://www.youtube.com/@TheWildProject | 7.54 million |
| r477 | lis-vegetta777-vegetta777 | VEGETTA777 | Spain | Gaming | https://www.youtube.com/@vegetta777 | 34.8 million |
| r478 | lis-willyrex-willyrex | Willyrex | Spain | Gaming | https://www.youtube.com/@Willyrex | 17.3 million |
| r479 | lis-djmariio-djmariio | DjMaRiiO | Spain | Sports | https://www.youtube.com/@DjMaRiiO | 10.4 million |
| r480 | lis-jaime-altozano-jaime-altozano | Jaime Altozano | Spain | Music education | https://www.youtube.com/@JaimeAltozano | 3.54 million |
| r481 | lis-linguriosa-linguriosa | Linguriosa | Spain | Language & linguistics | https://www.youtube.com/@Linguriosa | 966 thousand |
| r482 | lis-academia-play-academia-play | Academia Play | Spain | History | https://www.youtube.com/@academiaplay | 3.79 million |
| r483 | lis-cdeciencia-cdeciencia | CdeCiencia | Spain | Science | https://www.youtube.com/@CdeCiencia | 5.15 million |
| r484 | lis-visualpolitik-visualpolitik | VisualPolitik | Spain | News | https://www.youtube.com/@VisualPolitik | 3.82 million |
| r485 | lis-anna-recetasfaciles-anna-recetasfaciles | Anna recetasfaciles | Spain | Cooking | https://www.youtube.com/@Annarecetasfaciles | 5.38 million |
| r486 | lis-la-hiperactina-la-hiperactina | La Hiperactina | Spain | Science | https://www.youtube.com/@Lahiperactina | 2.66 million |
| r487 | lis-holasoygerman-holasoygerman | HolaSoyGerman. | Chile | Comedy | https://www.youtube.com/@HolaSoyGerman | 44.7 million |
| r488 | lis-juegagerman-juegagerman | JuegaGerman | Chile | Gaming | https://www.youtube.com/@JuegaGerman | 57.2 million |
| r489 | lis-miguel-portaxd-miguel-portaxd | Miguel PortaxD | Chile | Comedy | https://www.youtube.com/@MiguelPortaXD | 10.2 million |
| r490 | lis-edo-caroe-edo-caroe | Edo Caroe | Chile | Comedy | https://www.youtube.com/@EdoCaroe | 298 thousand |
| r491 | lis-cnn-chile-cnn-chile | CNN Chile | Chile | News | https://www.youtube.com/@cnnchile | 1.11 million |
| r492 | lis-tomas-va-a-morir-tomas-va-a-morir | Tomas Va a Morir | Chile | Podcasts & interviews | https://www.youtube.com/@TomasVaaMorir | 298 thousand |
| r493 | lis-hablando-huevadas-hablando-huevadas | Hablando Huevadas | Peru | Comedy | https://www.youtube.com/@HablandoHuevadasOficial | 7.91 million |
| r494 | lis-whatdafaqshow-whatdafaqshow | whatdafaqshow | Peru | Comedy | https://www.youtube.com/@WHATDAFAQSHOW | 4.86 million |
| r495 | lis-el-diario-de-curwen-el-diario-de-curwen | El diario de Curwen | Peru | News | https://www.youtube.com/@curwen | 798 thousand |
| r496 | lis-latina-noticias-latina-noticias | Latina Noticias | Peru | News | https://www.youtube.com/@latinanoticias | 3.05 million |
| r497 | lis-hermanos-balp-hermanos-balp | Hermanos Balp | Peru | Vlogs | https://www.youtube.com/@Hermanosbalp | 6.72 million |
| r498 | lis-drossrotzank-drossrotzank | DrossRotzank | Venezuela | Horror & mysteries | https://www.youtube.com/@DrossRotzank | 24.2 million |
| r499 | lis-la-divaza-la-divaza | LA DIVAZA | Venezuela | Vlogs | https://www.youtube.com/@ladivaza | 10.4 million |
| r500 | lis-te-lo-resumo-te-lo-resumo | Te lo resumo | Venezuela | Film | https://www.youtube.com/@Teloresumoasinomas | 7.66 million |
| r501 | lis-el-pitazo-el-pitazo | El Pitazo | Venezuela | News | https://www.youtube.com/@ElPitazo | 302 thousand |
| r502 | lis-chente-ydrach-chente-ydrach | Chente Ydrach | Puerto Rico | Podcasts & interviews | https://www.youtube.com/@ChenteYdrach | 1.6 million |
| r503 | lis-moluscotv-moluscotv | MoluscoTV | Puerto Rico | Podcasts & interviews | https://www.youtube.com/@MoluscoTV | 2.8 million |
| r504 | lis-jay-fonseca-jay-fonseca | Jay Fonseca | Puerto Rico | News | https://www.youtube.com/@JayFonsecapr | 483 thousand |
| r505 | lis-alofokeradioshow-alofokeradioshow | Alofokeradioshow | Dominican Republic | Podcasts & interviews | https://www.youtube.com/@Alofokeradioshow | 10 million |
| r506 | lis-el-dotol-nastra-el-dotol-nastra | El Dotol Nastra | Dominican Republic | Podcasts & interviews | https://www.youtube.com/@ElDotolNastra | 2.1 million |
| r507 | lis-capricornio-tv-capricornio-tv | Capricornio TV | Dominican Republic | Entertainment | https://www.youtube.com/@CapricornioTV | 4.21 million |
| r508 | lis-cubanos-por-el-mundo-cubanos-por-el-mundo | Cubanos por el Mundo | Cuba | Vlogs | https://www.youtube.com/@Cubanosporelmundo | 736 thousand |
| r509 | lis-alain-paparazzi-cubano-alain-paparazzi-cubano | ALAIN PAPARAZZI CUBANO | Cuba | Street interviews | https://www.youtube.com/@ALAINPAPARAZZICUBANO | 864 thousand |
| r510 | lis-cibercuba-cibercuba | CiberCuba | Cuba | News | https://www.youtube.com/@CiberCuba | 430 thousand |
| r511 | lis-enchufetv-enchufetv | enchufetv | Ecuador | Comedy | https://www.youtube.com/@enchufetv | 29.8 million |
| r512 | lis-ecuavisa-ecuavisa | Ecuavisa | Ecuador | News | https://www.youtube.com/@Ecuavisa | 2.15 million |
| r513 | lis-kike-jav-kike-jav | Kike Jav | Ecuador | Vlogs | https://www.youtube.com/@KikeJav | 1.35 million |
| r514 | lis-urugoddos-urugoddos | urugoddos | Uruguay | Gaming | https://www.youtube.com/@urugoddos | 8.15 million |
| r515 | lis-dataespresso-dataespresso | DataEspresso | Uruguay | Education | https://www.youtube.com/@DataEspresso | 755 thousand |
| r516 | lis-no-te-va-gustar-no-te-va-gustar | No Te Va Gustar | Uruguay | Music | https://www.youtube.com/@NoTeVaGustarOficial | 1.46 million |
| r517 | lis-fernanfloo-fernanfloo | Fernanfloo | El Salvador | Gaming | https://www.youtube.com/@Fernanfloo | 51 million |
| r518 | lis-alfredo-larin-alfredo-larin | Alfredo Larin | El Salvador | Comedy | https://www.youtube.com/@alfredolarin | 61.4 million |
| r519 | lis-biologia-desde-cero-biologia-desde-cero | Biología desde cero | Guatemala | Science | https://www.youtube.com/@BiologiaDesdeCero | 7.25 million |
| r520 | lis-natalan-natalan | Natalan | Guatemala | Gaming | https://www.youtube.com/@Natalan | 3.75 million |
| r521 | lis-araya-vlogs-araya-vlogs | Araya Vlogs | Costa Rica | Travel | https://www.youtube.com/@ArayaVlogs | 4.16 million |
| r522 | lis-la-nacion-costa-rica-la-nacion-costa-rica | La Nación Costa Rica | Costa Rica | News | https://www.youtube.com/@lanacioncr | 509 thousand |
| r523 | lis-el-papayin-el-papayin | El Papayin | Honduras | Comedy | https://www.youtube.com/@Elpapayin | 2.89 million |
| r524 | lis-100-noticias-nicaragua-100-noticias-nicaragua | 100 NOTICIAS NICARAGUA | Nicaragua | News | https://www.youtube.com/@100NOTICIASNICARAGUA | 471 thousand |
| r525 | lis-atb-atb | ATB | Bolivia | News | https://www.youtube.com/@atb | 502 thousand |
| r526 | lis-snt-paraguay-snt-paraguay | SNT Paraguay | Paraguay | News | https://www.youtube.com/@SNTParaguay | 407 thousand |
| r527 | lis-nex-panama-nex-panama | NEX Panamá | Panama | News | https://www.youtube.com/@NexPanama | 187 thousand |

## Songs added

All 50 songs have a verified 2–3 line excerpt and 4–6 vocab items with literal, uncensored English. `lyricsUrl` is a Genius search link.

| Library ID | Listening ID | Song | Genre | Region | Chart note | YouTube | Excerpt lines | Vocab |
|---|---|---|---|---|---|---|---|---|
| r528 | lis-neton-vega-olimpo | Neton Vega & Fuerza Regida – Olimpo | Corridos Tumbados | Mexican | Spotify Mexico #1 (Dec 2026) · Billboard Hot Latin #5 | https://www.youtube.com/watch?v=37kT408ETtg | 3 | 5 |
| r529 | lis-rey-quinto-atravesao | Rey Quinto & Peso Pluma – ATRAVESAO | Corridos Tumbados | Mexican | Spotify Mexico #2 · Billboard Hot Latin #9 | https://www.youtube.com/watch?v=oaJ2VndfY40 | 3 | 6 |
| r530 | lis-fuerza-regida-suzuki | Fuerza Regida – Suzuki | Corridos Tumbados | Mexican | Spotify Mexico #3 · Billboard Hot Latin #4 | https://www.youtube.com/watch?v=eHeZ354hKsE | 3 | 5 |
| r531 | lis-fuerza-regida-es-de-tejas | Fuerza Regida – Es de Tejas | Corridos Tumbados / Sad Sierreño | Mexican | Spotify Mexico #4 · Billboard Hot Latin #20 | https://www.youtube.com/watch?v=S-1h19BATPw | 3 | 5 |
| r532 | lis-natanael-cano-dmx-olivia-la-flaka-2 | Natanael Cano, Tito Double P, Victor Mendivil & Ovi – DMX (Olivia La Flaka 2) | Corridos Tumbados | Mexican | Spotify Mexico #5 · Billboard Hot Latin #11 | https://www.youtube.com/watch?v=YtQfjSscRZA | 3 | 6 |
| r533 | lis-omar-camacho-king-of-watches | Omar Camacho – King of Watches | Corridos Bélicos | Mexican | Spotify Mexico #6 · Billboard Hot Latin #8 | https://www.youtube.com/watch?v=QWozpmrelmg | 3 | 6 |
| r534 | lis-fuerza-regida-la-noche-perfecta | Fuerza Regida & Neton Vega – La Noche Perfecta | Corridos Románticos | Mexican | Spotify Mexico #9 · Billboard Hot Latin #10 | https://www.youtube.com/watch?v=yBLebDvxH_U | 3 | 5 |
| r535 | lis-los-dos-de-tamaulipas-ayudame | Los Dos de Tamaulipas – Ayúdame | Norteño / Sierreño | Mexican | Billboard Hot Latin #3 · Spotify Mexico #13 | https://www.youtube.com/watch?v=tkqrF2uZdKc | 3 | 6 |
| r536 | lis-neton-vega-riki | Neton Vega – RIKI | Corridos Tumbados | Mexican | Spotify Mexico #12 · Billboard Hot Latin #22 | https://www.youtube.com/watch?v=tPaSYnNKMas | 3 | 5 |
| r537 | lis-barbas-donde-estas | Barbas & Omar Camacho – Dónde Estás | Corridos Tumbados | Mexican | Billboard Hot Latin #7 · Spotify Mexico #26 | https://www.youtube.com/watch?v=3sI3LKkA50A | 3 | 5 |
| r538 | lis-clave-especial-siete | Clave Especial – SIETE | Corridos Bélicos | Mexican | Spotify Mexico #11 (new entry) | https://www.youtube.com/watch?v=aS5KnnQosKY | 3 | 5 |
| r539 | lis-victor-mendivil-fes | Víctor Mendivil & Omar Camacho – FES | Corridos Tumbados | Mexican | Spotify Mexico #19 · Billboard Hot Latin #26 | https://www.youtube.com/watch?v=DCMAsQALabQ | 3 | 6 |
| r540 | lis-oscar-maydon-tu-boda | Oscar Maydon & Fuerza Regida – Tu Boda | Corridos Tumbados / Sad Sierreño | Mexican | Spotify Mexico #27 · Spotify Colombia #13 | https://www.youtube.com/watch?v=_ymicn0_GYc | 3 | 6 |
| r541 | lis-grupo-frontera-coqueta | Grupo Frontera & Fuerza Regida – COQUETA | Cumbia / Regional Mexicano | Mexican | Spotify Mexico #44 · Spotify Peru #5 | https://www.youtube.com/watch?v=nNUiVCKu_9Y | 3 | 6 |
| r542 | lis-grupo-firme-el-beneficio-de-la-duda | Grupo Firme – El Beneficio de la Duda | Banda / Regional Mexicano | Mexican | Spotify Colombia #10 · Spotify Mexico #52 | https://www.youtube.com/watch?v=iIgsCYgo5P4 | 3 | 5 |
| r543 | lis-eden-munoz-la-magia-de-conectar | Eden Muñoz – La Magia de Conectar | Regional Mexicano / Balada | Mexican | Billboard Hot Latin #31 | https://www.youtube.com/watch?v=v96NmVBbqGY | 3 | 5 |
| r544 | lis-carin-leon-desde-que-te-tengo | Carín León – Desde Que Te Tengo | Regional Mexicano / Balada | Mexican | Billboard Hot Latin #16 | https://www.youtube.com/watch?v=pb6r1hQLLo8 | 3 | 5 |
| r545 | lis-chuyin-pues-ya-ni-pedo | Chuyin & Fuerza Regida – Pues Ya Ni Pedo | Corridos Tumbados | Mexican | Billboard Hot Latin #17 | https://www.youtube.com/watch?v=zorhAzSClkk | 3 | 6 |
| r546 | lis-kane-rodriguez-filoso | Kane Rodríguez & Luis R Conriquez – FILOSO | Corridos Bélicos | Mexican | Billboard Hot Latin #18 | https://www.youtube.com/watch?v=zUNgld-b5wk | 3 | 6 |
| r547 | lis-junior-h-demencia | Junior H & Gael Valenzuela – DEMENCIA | Corridos Tumbados / Sad Boyz | Mexican | Spotify Mexico #15 | https://www.youtube.com/watch?v=kLEckdGx0yA | 3 | 5 |
| r548 | lis-anuel-aa-vuelve | Anuel AA – Vuelve | Reggaetón / Trap Latino | Puerto Rican | Spotify #1 in Colombia, Argentina, Peru · Spotify Chile #3 | https://www.youtube.com/watch?v=3juuih0WdH8 | 3 | 6 |
| r549 | lis-anuel-aa-neblina | Anuel AA & Ovy On The Drums – Neblina | Reggaetón / Trap Latino | Puerto Rican | Spotify Chile #1 · Spotify Argentina #2 | https://www.youtube.com/watch?v=r39o2_VWbNY | 3 | 6 |
| r550 | lis-feid-paradixe | Feid, El Americano 4KT & Pirlo – PARADIXE | Reggaetón | Colombian | Spotify Colombia #3 | https://www.youtube.com/watch?v=La4g9CSXvus | 3 | 6 |
| r551 | lis-blessd-capcana-cocoa | Blessd & Anuel AA – CAPCANA COCOA | Reggaetón | Colombian | Spotify Colombia #4 | https://www.youtube.com/watch?v=rHpAXvqDzYY | 3 | 6 |
| r552 | lis-ryan-castro-modita-antigua | Ryan Castro & SOG – Modita Antigua | Reggaetón / Colombian Urbano | Colombian | Spotify Colombia #7 | https://www.youtube.com/watch?v=W069xaYzf2o | 3 | 6 |
| r553 | lis-myke-towers-te-imagino | Myke Towers – Te Imagino | Reggaetón | Puerto Rican | Spotify #2 in Spain · top 10 in Colombia, Argentina, Chile | https://www.youtube.com/watch?v=5j8fIDh1V0A | 3 | 6 |
| r554 | lis-omar-courtz-por-si-manana-no-estoy | Omar Courtz – Por Si Mañana No Estoy | Reggaetón / Trap Latino | Puerto Rican | Spotify Colombia #19 · Spotify Peru #9 | https://www.youtube.com/watch?v=2Xywcx7bJX8 | 3 | 6 |
| r555 | lis-hades66-lnmldm | Hades66 – LNMLDM | Trap Latino | Puerto Rican | Spotify Colombia #6 · Billboard Hot Latin #27 | https://www.youtube.com/watch?v=hdpP_cEts5c | 3 | 6 |
| r556 | lis-karol-g-ahi | KAROL G & Drake – Ahí | Reggaetón | Colombian | Billboard Hot Latin #12 | https://www.youtube.com/watch?v=RVPcSYx8ksw | 3 | 6 |
| r557 | lis-daddy-yankee-botz | Daddy Yankee – BOTZ | Reggaetón | Puerto Rican | Billboard Hot Latin #19 | https://www.youtube.com/watch?v=ZfdwnCz-kiA | 3 | 6 |
| r558 | lis-myke-towers-tremendo-desastre | Myke Towers & Rauw Alejandro – Tremendo Desastre | Reggaetón | Puerto Rican | Billboard Hot Latin #21 | https://www.youtube.com/watch?v=N6AzI_oU6LE | 3 | 6 |
| r559 | lis-ricardo-arjona-amor-factura | Ricardo Arjona & Grupo Firme – Amor Factura | Balada / Regional Mexicano | Guatemalan / Mexican | Billboard Hot Latin #29 | https://www.youtube.com/watch?v=WDgiZpKJBHQ | 3 | 6 |
| r560 | lis-bulin-47-dame-hombro | Bulin 47 & Kevin Wai – Dame Hombro | Dembow | Dominican | Billboard Hot Latin #15 · Spotify Spain #38 | https://www.youtube.com/watch?v=VUIgT-E4IS0 | 3 | 6 |
| r561 | lis-jay-wheeler-de-lejitos-remix | Jay Wheeler & Omar Courtz – De Lejitos (Remix) | Reggaetón | Puerto Rican | Spotify Argentina #7 · Spotify Spain #14 | https://www.youtube.com/watch?v=xCkf2L7gFnI | 3 | 6 |
| r562 | lis-quevedo-la-graciosa | Quevedo & Elvis Crespo – La Graciosa | Latin Pop / Merengue | Spain / Puerto Rican | Spotify Spain #4 | https://www.youtube.com/watch?v=LZPLBSRnxSY | 3 | 6 |
| r563 | lis-aitana-superestrella | Aitana – SUPERESTRELLA | Latin Pop | Spain | Spotify Argentina #21 · Spotify Mexico #41 | https://www.youtube.com/watch?v=vz_vU53JvvI | 3 | 6 |
| r564 | lis-romeo-santos-dardos | Romeo Santos & Prince Royce – Dardos | Bachata | Dominican / Puerto Rican | Spotify Spain #42 · Spotify Peru #29 (Imitadora) | https://www.youtube.com/watch?v=7KrNh9YaeDg | 3 | 6 |
| r565 | lis-emilia-bodypainting | Emilia – BODYPAINTING | Latin Pop / Urbano | Argentine | Spotify Argentina #38 | https://www.youtube.com/watch?v=Whne2kfTjCk | 3 | 6 |
| r566 | lis-lauta-punaladas | Lauta & Amigo de Artistas – Puñaladas | Cumbia Argentina / Cuarteto | Argentine | Spotify Argentina #14 | https://www.youtube.com/watch?v=cXmk0d3ic7g | 3 | 6 |
| r567 | lis-airbag-por-mil-noches | Airbag – Por Mil Noches | Rock en Español | Argentine | Spotify Argentina #44 | https://www.youtube.com/watch?v=kdfkr1WEzIc | 3 | 6 |
| r568 | lis-alleh-carita-linda | Alleh – carita linda ;) | Latin Pop / Urbano | Venezuelan | Spotify Spain #37 | https://www.youtube.com/watch?v=ypvA6lf1VcU | 3 | 6 |
| r569 | lis-ozuna-malas-ideas | Ozuna & De La Rose – Malas Ideas | Reggaetón | Puerto Rican | Spotify Argentina #19 · Billboard Hot Latin #47 | https://www.youtube.com/watch?v=Upwv_9hJbAs | 3 | 6 |
| r570 | lis-feid-romansexx-del-ruido | Feid & Álvaro Díaz – Romansexx del Ruido | Reggaetón | Colombian / Puerto Rican | Billboard Hot Latin #36 · Spotify Colombia #31 | https://www.youtube.com/watch?v=Xv_u3hec2Bg | 3 | 6 |
| r571 | lis-dalvin-la-melodia-alma-rota | Dalvin La Melodía & El Blachy – Alma Rota | Bachata | Dominican | Billboard Hot Latin #38 | https://www.youtube.com/watch?v=tmM4V-Rn39A | 3 | 6 |
| r572 | lis-el-bogueto-cuando-no-era-cantante-remix | El Bogueto, Anuel AA, Fuerza Regida & Yung Beef – Cuando No Era Cantante (Remix) | Reggaetón Mexa | Mexican | Spotify Mexico #23 · Spotify Peru #4 (remix) | https://www.youtube.com/watch?v=NVLgkXylEuQ | 3 | 6 |
| r573 | lis-lenin-ramirez-todo-lo-fue | Lenin Ramírez – Todo Lo Fue | Banda / Regional Mexicano | Mexican | Spotify Mexico #34 · Spotify Colombia #17 | https://www.youtube.com/watch?v=kwwdY1bp-Ck | 3 | 5 |
| r574 | lis-moy-bobadilla-tus-mentiras | Moy Bobadilla – Tus Mentiras | Banda / Regional Mexicano | Mexican | Spotify Mexico #21 | https://www.youtube.com/watch?v=Elp1SHhSQ9M | 3 | 5 |
| r575 | lis-bad-bunny-eoo | Bad Bunny – EoO | Reggaetón / Perreo | Puerto Rican | Spotify Chile #25 · Spotify Peru #27 | https://www.youtube.com/watch?v=myDIeOjqQos | 3 | 6 |
| r576 | lis-lucho-rk-retrica | Lucho RK – RETRICA | Urbano / Latin Pop | Spain | Spotify Spain #3 | https://www.youtube.com/watch?v=B1-YKd0_BH4 | 3 | 6 |
| r577 | lis-quevedo-al-golpito | Quevedo & Nueva Línea – Al Golpito | Latin Pop / Urbano | Spain | Spotify Spain #19 · Spotify Argentina #25 | https://www.youtube.com/watch?v=-jm7ZjTqNz0 | 3 | 6 |

Notes:
- "Fuerza Regida & Neton Vega – La Noche Perfecta" links to the official live-session video on the Fuerza Regida channel.
- Chart positions are a snapshot from late December 2026 and will change.
- Free-tools research was out of scope for this change (handled separately).

## Second import: Skill bot list

Imported on 2026-12-31 from the deduplicated Skill bot list and checked again against the current `data/` files by YouTube handle, channel URL/ID, video ID, channel name and artist + title.

| File | Before | Added | After |
|---|---|---|---|
| data/resources.json | 577 | 88 (57 channels + 31 songs) | 665 |
| data/listening.json (external) | 675 | 88 (57 channels + 31 songs) | 763 |

All 57 imported channels loaded, are Spanish-language and are aimed at teens or adults. YouTube lists each in its stated country except El Robot de Platón, which lists no country; its creator, Aldo Bartra, is Peruvian. None is registered in the US. All had uploads in November or December 2026 (approximate dates from yt-dlp).

WestCOL uses `https://www.youtube.com/channel/UCEg_iK8FKwZfpRMn4-AnnnQ`, which works; its handle URL `https://www.youtube.com/@WestCOL` returns 404. The Library YouTube channels filter also recognizes channel-ID URLs.

Every imported song video returned HTTP 200 from YouTube oEmbed. 31 songs have short excerpts checked against lrclib.net; 0 have empty excerpts. Chart tags come from the kworb.net Spotify weekly charts for the week of 2026-12-24; songs not found there are labeled "Popular recent release" without a chart claim.

### Channels by country (second import)

| Country | Channels |
|---|---|
| Mexico | 4 |
| Spain | 8 |
| Argentina | 7 |
| Colombia | 5 |
| Chile | 4 |
| Peru | 4 |
| Venezuela | 3 |
| Ecuador | 2 |
| Uruguay | 3 |
| Dominican Republic | 2 |
| Guatemala | 3 |
| Costa Rica | 1 |
| Panama | 2 |
| El Salvador | 1 |
| Honduras | 2 |
| Nicaragua | 1 |
| Bolivia | 3 |
| Paraguay | 1 |
| Cuba | 1 |
| **Total** | **57** |

### Channels added (second import)

| Library ID | Listening ID | Channel | Country | Category | URL |
|---|---|---|---|---|---|
| r578 | lis-cracks-cracks | Cracks | Mexico | Football | https://www.youtube.com/@Cracks |
| r579 | lis-azteca-noticias-azteca-noticias | Azteca Noticias | Mexico | News | https://www.youtube.com/@aztecanoticias |
| r580 | lis-mariana-mariana | MARIANA | Mexico | Vlogs & lifestyle | https://www.youtube.com/@MARIANAMIAMORCH |
| r581 | lis-el-pulso-de-la-republica-el-pulso-de-la-republica | El Pulso De La República | Mexico | Political comedy | https://www.youtube.com/@elpulso |
| r582 | lis-thegrefg-thegrefg | TheGrefg | Spain | Gaming | https://www.youtube.com/@TheGrefg |
| r583 | lis-auron-auron | Auron | Spain | Streaming & gaming | https://www.youtube.com/@auron |
| r584 | lis-illojuan-illojuan | IlloJuan | Spain | Gaming & comedy | https://www.youtube.com/@IlloJuan_ |
| r585 | lis-memorias-de-pez-memorias-de-pez | Memorias de Pez | Spain | History | https://www.youtube.com/@MemoriasDePez |
| r586 | lis-el-comidista-en-el-pais-el-comidista-en-el-pais | El Comidista en EL PAÍS | Spain | Cooking | https://www.youtube.com/@ElComidistaenELPA%C3%8DS |
| r587 | lis-xataka-xataka | Xataka | Spain | Tech | https://www.youtube.com/@XatakaTV |
| r588 | lis-nate-gentile-nate-gentile | Nate Gentile | Spain | Tech | https://www.youtube.com/@NateGentile7 |
| r589 | lis-el-pais-el-pais | EL PAÍS | Spain | News | https://www.youtube.com/@elpais |
| r590 | lis-locos-x-el-asado-locos-x-el-asado | Locos X el Asado | Argentina | Cooking & asado | https://www.youtube.com/@LocosXelAsadoOficial |
| r591 | lis-historias-innecesarias-historias-innecesarias | Historias Innecesarias | Argentina | History | https://www.youtube.com/@Historias.Innecesarias |
| r592 | lis-c5n-c5n | C5N | Argentina | News | https://www.youtube.com/@c5n |
| r593 | lis-olga-olga | OLGA | Argentina | Streaming & entertainment | https://www.youtube.com/@olgaenvivo_ |
| r594 | lis-robleisiutu-robleisiutu | RobleisIUTU | Argentina | Gaming & vlogs | https://www.youtube.com/@RobleisIUTU |
| r595 | lis-duki-duki | Duki | Argentina | Music | https://www.youtube.com/@duki |
| r596 | lis-davoo-xeneize-davoo-xeneize | Davoo Xeneize | Argentina | Football | https://www.youtube.com/@DavooXeneizeRomanD10S |
| r597 | lis-calle-y-poche-calle-y-poche | Calle y Poché | Colombia | Vlogs | https://www.youtube.com/@CallePoche |
| r598 | lis-westcol-westcol | WestCOL | Colombia | Streaming | https://www.youtube.com/channel/UCEg_iK8FKwZfpRMn4-AnnnQ |
| r599 | lis-la-liendra-la-liendra | La Liendra | Colombia | Comedy & vlogs | https://www.youtube.com/@laliendra_ |
| r600 | lis-revistasemana-revistasemana | RevistaSemana | Colombia | News | https://www.youtube.com/@Revista_Semana |
| r601 | lis-karol-g-karol-g | KAROL G | Colombia | Music | https://www.youtube.com/@KarolG |
| r602 | lis-teletrece-teletrece | Teletrece | Chile | News | https://www.youtube.com/@T13_cl |
| r603 | lis-meganoticias-meganoticias | Meganoticias | Chile | News | https://www.youtube.com/@Meganoticiasoficial |
| r604 | lis-stefan-kramer-stefan-kramer | Stefan Kramer | Chile | Comedy | https://www.youtube.com/@StefanKramer |
| r605 | lis-bio-bio-bio-bio | Bio Bio | Chile | News | https://www.youtube.com/@BioBioChile |
| r606 | lis-rpp-noticias-rpp-noticias | RPP Noticias | Peru | News | https://www.youtube.com/@RPPNoticias |
| r607 | lis-america-noticias-america-noticias | América Noticias | Peru | News | https://www.youtube.com/@americanoticiaspe |
| r608 | lis-el-robot-de-platon-el-robot-de-platon | El Robot de Platón | Peru | Science | https://www.youtube.com/@ElRobotdePlaton |
| r609 | lis-edteam-edteam | EDteam | Peru | Tech education | https://www.youtube.com/@EDteam |
| r610 | lis-impacto-venezuela-impacto-venezuela | Impacto Venezuela | Venezuela | News | https://www.youtube.com/@ImpactoVenezuela |
| r611 | lis-profesorbriceno-profesorbriceno | profesorbriceno | Venezuela | News & commentary | https://www.youtube.com/@profesorbricenoyoutube |
| r612 | lis-venezolana-de-television-venezolana-de-television | Venezolana de Televisión | Venezuela | News & TV | https://www.youtube.com/@VTV-canal8 |
| r613 | lis-teleamazonas-ecuador-teleamazonas-ecuador | Teleamazonas Ecuador | Ecuador | News | https://www.youtube.com/@TeleamazonasEcuadorOficial |
| r614 | lis-la-posta-la-posta | La Posta | Ecuador | News | https://www.youtube.com/@LaPostaEc |
| r615 | lis-el-observador-el-observador | El Observador | Uruguay | News | https://www.youtube.com/@ObservaUY |
| r616 | lis-teledoce-teledoce | Teledoce | Uruguay | TV & news | https://www.youtube.com/@Teledocecom |
| r617 | lis-vtv-noticias-vtv-noticias | VTV NOTICIAS | Uruguay | News | https://www.youtube.com/@vtvnoticias8652 |
| r618 | lis-cdn-37-cdn-37 | CDN 37 | Dominican Republic | News | https://www.youtube.com/@cdn37rd |
| r619 | lis-listin-diario-listin-diario | Listín Diario | Dominican Republic | News | https://www.youtube.com/@List%C3%ADnDiario-j3r |
| r620 | lis-prensalibreoficial-prensalibreoficial | PrensaLibreOficial | Guatemala | News | https://www.youtube.com/@PrensaLibreOficial |
| r621 | lis-soy502-soy502 | Soy502 | Guatemala | News | https://www.youtube.com/@canalsoy502 |
| r622 | lis-guatevision-guatevision | Guatevisión | Guatemala | News | https://www.youtube.com/@guatevision_oficial |
| r623 | lis-teletica-costa-rica-teletica-costa-rica | Teletica Costa Rica | Costa Rica | News | https://www.youtube.com/@Teleticacom |
| r624 | lis-tvn-panama-tvn-panama | TVN Panamá | Panama | News | https://www.youtube.com/@TVNPanamaYT |
| r625 | lis-telemetro-telemetro | Telemetro | Panama | News & TV | https://www.youtube.com/@TelemetroPa |
| r626 | lis-el-faro-el-faro | El Faro | El Salvador | News & investigative | https://www.youtube.com/@elfaro |
| r627 | lis-hch-television-digital-hch-television-digital | HCH Televisión Digital | Honduras | News | https://www.youtube.com/@HCHTelevisi%C3%B3nDigital |
| r628 | lis-diario-el-heraldo-honduras-diario-el-heraldo-honduras | Diario El Heraldo Honduras | Honduras | News | https://www.youtube.com/@DiarioElHeraldoHonduras |
| r629 | lis-confidencial-nicaragua-confidencial-nicaragua | Confidencial Nicaragua | Nicaragua | News | https://www.youtube.com/@ConfidencialNica |
| r630 | lis-unitel-bolivia-unitel-bolivia | Unitel Bolivia | Bolivia | News | https://www.youtube.com/@unitel-bolivia |
| r631 | lis-red-uno-de-bolivia-red-uno-de-bolivia | Red Uno De Bolivia | Bolivia | News | https://www.youtube.com/@redunotv |
| r632 | lis-el-deber-el-deber | EL DEBER | Bolivia | News | https://www.youtube.com/@webeldeber |
| r633 | lis-abc-tv-paraguay-abc-tv-paraguay | ABC TV Paraguay | Paraguay | News | https://www.youtube.com/@ABCParaguay |
| r634 | lis-cubadebate-cubadebate | Cubadebate | Cuba | News | https://www.youtube.com/@cubadebatecu |

### Songs added (second import)

| Library ID | Listening ID | Song | Region | Source / popularity | URL | Excerpt lines | Vocab | lrclib ID |
|---|---|---|---|---|---|---|---|---|
| r635 | lis-rey-quinto-increible | Rey Quinto & Tito Double P – Increíble | Mexican | Spotify Mexico #11 (weekly, Dec 2026) | https://www.youtube.com/watch?v=IaVqp_udJeY | 3 | 5 | 42217399 |
| r636 | lis-peso-pluma-dopamina | Peso Pluma & Tito Double P – Dopamina | Mexican | Spotify Mexico #107 (weekly, Dec 2026) | https://www.youtube.com/watch?v=guFFBwipASU | 3 | 5 | 30155330 |
| r637 | lis-junior-h-letal-droga-letal | Junior H, Gael Valenzuela & Peso Pluma – Letal (Droga Letal) | Mexican | Popular recent release | https://www.youtube.com/watch?v=WguYL0WqNhA | 3 | 5 | 36934972 |
| r638 | lis-alfredo-olivas-esta-mi-pasion | Alfredo Olivas – Esta Mi Pasión | Mexican | Popular recent release | https://www.youtube.com/watch?v=XCkebiOHmhc | 3 | 5 | 40504562 |
| r639 | lis-omar-courtz-koko | Omar Courtz – KOKO | Puerto Rican | Spotify Peru #13 · Spotify Argentina #18 (weekly, Dec 2026) | https://www.youtube.com/watch?v=slmRkI1xAqk | 3 | 5 | 29788368 |
| r640 | lis-j-balvin-tonto | J Balvin, Ryan Castro & DJ Snake – Tonto | Colombian | Popular recent release | https://www.youtube.com/watch?v=7hJ00483eN4 | 3 | 5 | 29503816 |
| r641 | lis-daddy-yankee-pokito | Daddy Yankee & Diljit Dosanjh – Pokito | Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=XO1h5G6xytU | 2 | 5 | 40059075 |
| r642 | lis-bizarrap-bzrp-music-sessions-vol-0-66 | Bizarrap & Daddy Yankee – Bzrp Music Sessions, Vol. 0/66 | Argentine / Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=qNw8ejrI0nM | 2 | 5 | 38927199 |
| r643 | lis-young-miko-biaf-3 | Young Miko – BIAF <3 | Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=BboJ9CzPhnM | 3 | 5 | 33000916 |
| r644 | lis-cyril-kamer-megan-foxxx | Cyril Kamer – Megan Foxxx | Spain | Spotify Spain #2 (weekly, Dec 2026) | https://www.youtube.com/watch?v=nPYAgiQEGzw | 3 | 5 | 43102974 |
| r645 | lis-rosalia-la-perla | Rosalía ft. Yahritza y Su Esencia – La Perla | Spain | Spotify Spain #151 (weekly, Dec 2026) | https://www.youtube.com/watch?v=GkTWxDB21cA | 3 | 5 | 32742030 |
| r646 | lis-judeline-la-falda | Judeline – La Falda | Spain | Spotify Spain #37 (weekly, Dec 2026) | https://www.youtube.com/watch?v=7L6oiqd91qE | 3 | 5 | 40730915 |
| r647 | lis-lali-en-italia | Lali, Miranda! & BOM – En Italia | Argentine | Spotify Argentina #17 (weekly, Dec 2026) | https://www.youtube.com/watch?v=NPHAbKe9spU | 3 | 5 | 40129831 |
| r648 | lis-desakta2-la-carretera-quien-dice-en-vivo | DesaKTa2 & El Lauti – La Carretera / Quien Dice (En Vivo) | Argentine | Spotify Argentina #6 (weekly, Dec 2026) | https://www.youtube.com/watch?v=P5XJLD1XFu4 | 3 | 5 | 42774712 |
| r649 | lis-milo-j-nino | Milo J – Niño | Argentine | Spotify Argentina #61 · Spotify Chile #92 (weekly, Dec 2026) | https://www.youtube.com/watch?v=Lg2UXs9SDx4 | 2 | 5 | 30412983 |
| r650 | lis-easykid-y-si-peleamos | Easykid & Kali Uchis – Y Si Peleamos | Chilean | Popular recent release | https://www.youtube.com/watch?v=vVZCdFWROdw | 3 | 5 | 29818008 |
| r651 | lis-carlos-vives-te-dedico | Carlos Vives – Te Dedico | Colombian | Popular recent release | https://www.youtube.com/watch?v=H8KW0SgW99I | 2 | 5 | 33387043 |
| r652 | lis-fonseca-antes-que-el-tiempo-se-vaya | Fonseca & Juanes – Antes que el tiempo se vaya | Colombian | Popular recent release | https://www.youtube.com/watch?v=MMjG1pb3RiY | 2 | 5 | 33608694 |
| r653 | lis-kany-garcia-amor-bonito | Kany García & Juan Luis Guerra – Amor Bonito | Puerto Rican / Dominican | Popular recent release | https://www.youtube.com/watch?v=MSFGno4v7_Y | 3 | 5 | 32654486 |
| r654 | lis-kany-garcia-a-la-nina-que-fui | Kany García – A La Niña Que Fui | Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=0oFHYjyOZZc | 3 | 5 | 32838329 |
| r655 | lis-maluma-loco-x-volver | Maluma – Loco X Volver | Colombian | Popular recent release | https://www.youtube.com/watch?v=FUngxUY9RL8 | 3 | 5 | 36270914 |
| r656 | lis-elena-rose-la-semana | Elena Rose & Manuel Turizo – La Semana | Venezuelan / Colombian | Popular recent release | https://www.youtube.com/watch?v=HIDz2Qndvy0 | 2 | 5 | 36941812 |
| r657 | lis-fito-paez-shine | Fito Páez – Shine | Argentine | Popular recent release | https://www.youtube.com/watch?v=HDUbKapl-sU | 3 | 5 | 34048750 |
| r658 | lis-juanes-muerdeme | Juanes & Bomba Estéreo – Muérdeme | Colombian | Popular recent release | https://www.youtube.com/watch?v=gl1d_GdX0xw | 3 | 5 | 29632530 |
| r659 | lis-morat-tu-carcel | Morat – Tu Cárcel | Colombian | Popular recent release | https://www.youtube.com/watch?v=TsYRjVPfurY | 3 | 5 | 30500401 |
| r660 | lis-ed-maverick-sahuaro | Ed Maverick & Little Jesus – Sahuaro | Mexican | Popular recent release | https://www.youtube.com/watch?v=nPJoCU1GgB0 | 3 | 5 | 40909331 |
| r661 | lis-eladio-carrion-polaroid | Eladio Carrión – Polaroid | Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=9KH0lpEM8vE | 2 | 5 | 33001007 |
| r662 | lis-arcangel-hoy-se-guaya | Arcángel – Hoy Se Guaya | Puerto Rican | Popular recent release | https://www.youtube.com/watch?v=NTmWcpfYpOE | 3 | 5 | 36789476 |
| r663 | lis-danny-ocean-corazon | Danny Ocean – Corazón | Venezuelan | Popular recent release | https://www.youtube.com/watch?v=cTn_NRZRIa8 | 3 | 5 | 33051810 |
| r664 | lis-luis-miguel-mi-gran-amor | Luis Miguel – Mi Gran Amor | Mexican | Popular recent release | https://www.youtube.com/watch?v=ermIJ9QF-6g | 3 | 5 | 42000121 |
| r665 | lis-los-angeles-azules-amor-a-primera-vista | Los Ángeles Azules, Belinda, Lalo Ebratt & Horacio Palencia – Amor A Primera Vista | Mexican / Colombian | Spotify Peru #7 · Spotify Mexico #103 (weekly, Dec 2026) | https://www.youtube.com/watch?v=SlgtjRq5AXs | 2 | 5 | 8248714 |

### Dropped from the second import

- Initially three songs by US-based artists were left out. They were added afterward; see the section at the end of this document. The restriction to content from outside the US applies only to channels, not to music.

## Fixes from verification-report

Corrections to existing entries from 0786463 based on `docs/verification-report.md`. No entries were deleted, and each channel keeps its original `region`. The same notes were added to the linked `data/listening.json` entries.

- r461 Pautips (YouTube): Colombian creator, channel registered in the US.
- r501 El Pitazo (YouTube): Venezuelan news outlet, channel registered in the US.
- r502 Chente Ydrach (YouTube): Puerto Rican channel, registered on YouTube in Puerto Rico.
- r503 MoluscoTV (YouTube): Puerto Rican channel, registered on YouTube in Puerto Rico.
- r504 Jay Fonseca (YouTube): Puerto Rican channel, registered on YouTube in Puerto Rico.
- r505 Alofokeradioshow (YouTube): Dominican creator, channel registered in the US.
- r508 Cubanos por el Mundo (YouTube): Cuban collective, channel registered in the US.
- r509 ALAIN PAPARAZZI CUBANO (YouTube): Cuban creator, channel registered in the US.
- r487 HolaSoyGerman. (YouTube): no new uploads since November 2016 — back catalog.
- r473 AuronPlay (YouTube): no new uploads since November 2020 — back catalog.
- r429 Yuya (YouTube): no new uploads since December 2021 — back catalog.
- r428 Werever2morro (YouTube): no new uploads since August 2022 — back catalog.
- r432 Kimberly Loaiza (YouTube): no new uploads since December 2023 — back catalog.
- r480 Jaime Altozano (YouTube): no new uploads since January 2024 — back catalog.
- r430 Juanpa Zurita (YouTube): no new uploads since April 2024 — back catalog.
- r515 DataEspresso (YouTube): no new uploads since November 2025 — back catalog.
- r441 Campechaneando (YouTube): no new uploads since February 2026 — back catalog.
- r514 urugoddos (YouTube): no new uploads since March 2026 — back catalog.
- r443 Ari Gameplays (YouTube): no new uploads since April 2026 — back catalog.
- r525 ATB (YouTube): no new uploads since April 2026 — back catalog.
- r490 Edo Caroe (YouTube): no new uploads since June 2026 — back catalog.
- r484 VisualPolitik (YouTube): Spanish-language channel registered on YouTube in Estonia.
- r538 Clave Especial – SIETE: removed the unverified chart claim ('Spotify Mexico #11 (new entry)') from the Library and Listening entries and replaced it with 'Recent release (Dec 2026)'. The song was not found on the checked Spotify weekly charts; [Rolling Stone en Español](https://es.rollingstone.com/clave-especial-despide-el-ano-con-siete-una-cancion-que-invoca-al-exito-en-2027/) reported the release on December 23, 2026.

## Replacement channels for US-registered channels

The channels from 0786463 that YouTube lists as US-registered remain in the app as extras. To restore the target of 100 channels from other Spanish-speaking countries, eight channels from the second import count as replacements. Each is active, Spanish-language, suitable for ages 15+, and has its country confirmed on its YouTube About page.

- r578 [Cracks](https://www.youtube.com/@Cracks) — Mexico
- r582 [TheGrefg](https://www.youtube.com/@TheGrefg) — Spain
- r590 [Locos X el Asado](https://www.youtube.com/@LocosXelAsadoOficial) — Argentina
- r597 [Calle y Poché](https://www.youtube.com/@CallePoche) — Colombia
- r602 [Teletrece](https://www.youtube.com/@T13_cl) — Chile
- r606 [RPP Noticias](https://www.youtube.com/@RPPNoticias) — Peru
- r610 [Impacto Venezuela](https://www.youtube.com/@ImpactoVenezuela) — Venezuela
- r613 [Teleamazonas Ecuador](https://www.youtube.com/@TeleamazonasEcuadorOficial) — Ecuador

The remaining channels from the second import are also outside the US and are additional entries.

## Songs restored: US-based artists

Added on 2026-12-31 to both data/resources.json and data/listening.json after checking for duplicates. All three videos returned HTTP 200 from YouTube oEmbed, and all excerpts were checked against lrclib.net.

| Library ID | Listening ID | Song | Region | URL | Excerpt lines | Vocab | lrclib ID |
|---|---|---|---|---|---|---|---|
| r690 | lis-xavi-miami | Xavi – Miami | Mexican-American | https://www.youtube.com/watch?v=KCMZe7ATHg8 | 3 | 5 | 40268264 |
| r691 | lis-romeo-santos-ay-san-miguel | Romeo Santos & Prince Royce – Ay! San Miguel | Dominican | https://www.youtube.com/watch?v=-uvNvVtUidc | 3 | 5 | 25069220 |
| r692 | lis-santana-mi-gran-amor | Santana & Becky G – Mi Gran Amor | Mexican / Mexican-American | https://www.youtube.com/watch?v=VW3VSFy-dgw | 3 | 5 | 35358100 |

## Matched to Simon's taste

Added on 2026-12-31 to both `data/resources.json` and `data/listening.json`. Taste reference: `docs/taste-profile.md` (not modified). Primary source for library songs: `/workspace/music_backup_2026-12-31b.db`. The older RiMusic backup and the 2024 RiPlay backup were used only to dedupe and to fill gaps.

The newer backup contains no song IDs that are absent from the older RiMusic backup, so it did not add a new taste signal. No section was appended to `docs/taste-profile.md`.

### Counts

| Group | Songs or channels | Excerpt |
|---|---|---|
| Spanish songs from Simon's library, not already in `data/` | 296 | empty (English glosses were not reliable enough to commit) |
| Taste-matched Spanish songs | 30 | 3 lines each, Spanish checked against lrclib.net, English hand-translated |
| Taste-matched YouTube channels, Mexico-first | 20 | n/a |

Library songs: 260 are in the newer backup; 36 come only from the 2024 RiPlay backup and were kept as gap fills. Every video returned HTTP 200 from YouTube oEmbed. Deduplicated by YouTube video ID and by artist plus title.

Skipped 64 library tracks that look Spanish from the title or artist but had no matching lrclib.net lyrics, no captions, and not enough verified words for 4 vocabulary items. Also skipped unavailable videos, instrumentals, unofficial compilation reuploads, and non-Spanish tracks.

### Channels

| Library ID | Listening ID | Channel | Country | Category | URL | Subscribers (approx.) | Latest upload |
|---|---|---|---|---|---|---|---|
| r1019 | lis-sopitas-sopitas | Sopitas | Mexico | Music and culture | https://www.youtube.com/@sopitas | 139 thousand | 2026-12-21 |
| r1020 | lis-jessie-cervantes-jessie-cervantes | Jessie Cervantes | Mexico | Music interviews | https://www.youtube.com/@JessieCervantes | 524 thousand | 2026-12-28 |
| r1021 | lis-gritaradio-gritaradio | GritaRadio | Mexico | Rock interviews | https://www.youtube.com/@gritaradio5728 | 5.98 thousand | 2026-12-15 |
| r1022 | lis-reactor-105-reactor-105 | Reactor 105 | Mexico | Rock interviews | https://www.youtube.com/@Reactor105oficial | 6.61 thousand | 2026-12-17 |
| r1023 | lis-elmariana-elmariana | ElMariana | Mexico | Gaming and vlogs | https://www.youtube.com/@ElMariana | 1.67 million | 2026-12-22 |
| r1024 | lis-missasinfonia-missasinfonia | MissaSinfonia | Mexico | Comedy | https://www.youtube.com/@MissaSinfonia | 21.4 million | 2026-12-24 |
| r1025 | lis-roier-roier | Roier | Mexico | Gaming | https://www.youtube.com/@Roier | 2.65 million | 2026-12-31 |
| r1026 | lis-rules-rules | RULÉS | Mexico | Comedy and challenges | https://www.youtube.com/@losRulesOficial | 4.26 million | 2026-12-30 |
| r1027 | lis-criminalista-nocturno-criminalista-nocturno | Criminalista Nocturno | Mexico | True crime | https://www.youtube.com/@CriminalistaNocturno | 3.42 million | 2026-12-23 |
| r1028 | lis-mundocreepy-mundocreepy | MundoCreepy | Mexico | True crime and mystery | https://www.youtube.com/@MundoCreepy | 3.22 million | 2026-12-22 |
| r1029 | lis-podcast-extra-anormal-podcast-extra-anormal | Podcast Extra Anormal | Mexico | Paranormal and horror | https://www.youtube.com/@extraanormalpodcast | 2.63 million | 2026-12-31 |
| r1030 | lis-relatos-del-lado-oscuro-relatos-del-lado-oscuro | Relatos del Lado Oscuro | Mexico | Mystery and dark history | https://www.youtube.com/@RelatosdelLadoOscuro | 1.5 million | 2027-01-01 |
| r1031 | lis-mike-salazar-oficial-mike-salazar-oficial | Mike Salazar Oficial | Mexico | Comedy | https://www.youtube.com/@mikesalazarcomediante | 2.43 million | 2027-01-01 |
| r1032 | lis-lalo-elizarraras-lalo-elizarraras | Lalo Elizarrarás | Mexico | Comedy | https://www.youtube.com/@laloelizarraras | 856 thousand | 2026-12-28 |
| r1033 | lis-lizbeth-rodriguez-lizbeth-rodriguez | Lizbeth Rodriguez | Mexico | Street interviews | https://www.youtube.com/@SoyLizbethRodriguez | 10.3 million | 2026-12-30 |
| r1034 | lis-se-regalan-sustos-se-regalan-sustos | Se Regalan Sustos | Mexico | Paranormal and mystery | https://www.youtube.com/@SeRegalanSustos | 561 thousand | 2026-12-29 |
| r1035 | lis-beth-cast-beth-cast | Beth Cast | Mexico | Vlogs and curiosities | https://www.youtube.com/@bethcast1 | 4.39 million | 2026-12-28 |
| r1036 | lis-islas-vlogs-islas-vlogs | Islas Vlogs | Mexico (not listed on the channel About page; videos are filmed in Mexico) | Street vlogs | https://www.youtube.com/@IslasVlogs | 3.78 million | 2026-12-28 |
| r1037 | lis-relatos-de-la-noche-relatos-de-la-noche | Relatos de la Noche | Mexico (not listed on the channel About page; the channel describes legends of Mexico and Ibero-America) | Horror stories | https://www.youtube.com/@Relatosdelanoche | 2.43 million | 2026-12-30 |
| r1038 | lis-insomnio-insomnio | INSOMNIO | Country not listed on YouTube | Horror stories | https://www.youtube.com/@insomnio.paranormal | 970 thousand | 2026-12-31 |

Country breakdown: Mexico 19 (17 with Mexico on the About page; Islas Vlogs and Relatos de la Noche have no country on About, but their videos and descriptions are Mexican), country not listed 1 (INSOMNIO). No US-registered channel was added. All 20 channel pages returned HTTP 200 and had a recent upload in December 2026 or on 2027-01-01.

### Taste-matched songs

| Library ID | Listening ID | Song | Region | Genre | URL | Excerpt lines | Vocab | lrclib ID |
|---|---|---|---|---|---|---|---|---|
| r989 | lis-porter-huitzil | Porter – Huitzil | Mexican | Mexican Indie Rock / Electronic | https://www.youtube.com/watch?v=rQSGqbsBrso | 3 | 5 | 2392666 |
| r990 | lis-porter-espiral | Porter – Espiral | Mexican | Mexican Indie Rock / Electronic | https://www.youtube.com/watch?v=x3B5Nr3OVuI | 3 | 5 | 2390767 |
| r991 | lis-caifanes-afuera | Caifanes – Afuera | Mexican | Mexican Rock | https://www.youtube.com/watch?v=gBt1jOtKz6Y | 3 | 5 | 7919307 |
| r992 | lis-caifanes-no-dejes-que | Caifanes – No Dejes Que... | Mexican | Mexican Rock | https://www.youtube.com/watch?v=i17Go6G-siA | 3 | 5 | 22775612 |
| r993 | lis-caifanes-la-celula-que-explota | Caifanes – La Célula Que Explota | Mexican | Mexican Rock | https://www.youtube.com/watch?v=LltlG9sU6zg | 3 | 5 | 25806408 |
| r994 | lis-division-minuscula-sognare | División Minúscula – Sognare | Mexican | Mexican Rock / Emo | https://www.youtube.com/watch?v=DVBgt4vYGPU | 3 | 5 | 1199703 |
| r995 | lis-molotov-gimme-tha-power | Molotov – Gimme Tha Power | Mexican | Rock / Rap Rock | https://www.youtube.com/watch?v=9YI4aqaVSg0 | 3 | 5 | 4705579 |
| r996 | lis-zoe-sone | Zoé – Soñé | Mexican | Mexican Rock | https://www.youtube.com/watch?v=HJqlA_HTEU8 | 3 | 5 | 7067441 |
| r997 | lis-enjambre-divergencia | Enjambre – Divergencia | Mexican | Mexican Rock | https://www.youtube.com/watch?v=P5XT8YuFphs | 3 | 5 | 2961034 |
| r998 | lis-enjambre-impacto | Enjambre – Impacto | Mexican | Mexican Rock | https://www.youtube.com/watch?v=8Bu3N-2tA_0 | 3 | 5 | 4935826 |
| r999 | lis-little-jesus-norte | Little Jesus – Norte | Mexican | Mexican Indie Rock | https://www.youtube.com/watch?v=WgPBfL1ZACs | 3 | 5 | 10354908 |
| r1000 | lis-allison-memorama | Allison – Memorama | Mexican | Mexican Rock | https://www.youtube.com/watch?v=w3C-fzFlS4Y | 3 | 5 | 1891247 |
| r1001 | lis-santa-sabina-azul-casi-morado | Santa Sabina – Azul Casi Morado | Mexican | Mexican Rock | https://www.youtube.com/watch?v=HV8BNR3wedw | 3 | 5 | 24656285 |
| r1002 | lis-fobia-el-microbito | Fobia – El Microbito | Mexican | Mexican Rock | https://www.youtube.com/watch?v=wKP3Rpq1A1w | 3 | 5 | 24114681 |
| r1003 | lis-siddhartha-ser-parte | Siddhartha – Ser Parte | Mexican | Mexican Indie Rock | https://www.youtube.com/watch?v=-XZud3y0aLI | 3 | 5 | 1893427 |
| r1004 | lis-kevin-kaarl-san-lucas | Kevin Kaarl – San Lucas | Mexican | Indie Folk | https://www.youtube.com/watch?v=7-Ikexq03O0 | 3 | 5 | 7282740 |
| r1005 | lis-kevin-kaarl-vamonos-a-marte | Kevin Kaarl – Vámonos a Marte | Mexican | Indie Folk | https://www.youtube.com/watch?v=er2upfZf_cg | 3 | 5 | 7767361 |
| r1006 | lis-ed-maverick-fuentes-de-ortiz | Ed Maverick – Fuentes De Ortiz | Mexican | Indie Folk | https://www.youtube.com/watch?v=PaoCQHwTPg4 | 3 | 5 | 8237266 |
| r1007 | lis-leon-larregui-brillas | León Larregui – Brillas | Mexican | Latin Rock / Pop | https://www.youtube.com/watch?v=Mcj75l2gJcY | 3 | 5 | 8186792 |
| r1008 | lis-mon-laferte-tu-falta-de-querer | Mon Laferte – Tu Falta De Querer | Chilean | Latin Pop / Rock | https://www.youtube.com/watch?v=WT-VE9OyAJk | 3 | 5 | 7404665 |
| r1009 | lis-carla-morrison-disfruto | Carla Morrison – Disfruto | Mexican | Indie Pop | https://www.youtube.com/watch?v=_ruEj-XK1lA | 3 | 5 | 5578964 |
| r1010 | lis-silvana-estrada-sabre-olvidar | Silvana Estrada – Sabré Olvidar | Mexican | Folk / Singer-Songwriter | https://www.youtube.com/watch?v=f_5jYUvgH3U | 3 | 5 | 4076914 |
| r1011 | lis-natalia-lafourcade-nunca-es-suficiente | Natalia Lafourcade – Nunca Es Suficiente | Mexican | Mexican Folk / Indie | https://www.youtube.com/watch?v=410cZw2YI0g | 3 | 5 | 8248229 |
| r1012 | lis-cartel-de-santa-perros | Cartel de Santa – Perros | Mexican | Mexican Hip-Hop | https://www.youtube.com/watch?v=SsTgGBagvnE | 3 | 5 | 7987808 |
| r1013 | lis-control-machete-andamos-armados | Control Machete – Andamos Armados | Mexican | Mexican Hip-Hop | https://www.youtube.com/watch?v=OqSRsN2qqWM | 3 | 5 | 4707951 |
| r1014 | lis-aleman-rucon | Alemán – Rucón | Mexican | Mexican Hip-Hop | https://www.youtube.com/watch?v=y1Lhxvl0ap8 | 3 | 5 | 2693070 |
| r1015 | lis-canserbero-es-epico | Canserbero – Es Épico | Venezuelan | Latin Hip-Hop | https://www.youtube.com/watch?v=FEbBEAzqqtg | 3 | 5 | 2689643 |
| r1016 | lis-junior-h-el-hijo-mayor | Junior H – El Hijo Mayor | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=whSQQKjnaqc | 3 | 5 | 6643860 |
| r1017 | lis-natanael-cano-x-ovi-pacas-verdes | Natanael Cano x Ovi – Pacas Verdes | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=Ztp1csihoHc | 3 | 5 | 4710766 |
| r1018 | lis-fuerza-regida-tqm | Fuerza Regida – TQM | Mexican-American | Corridos Tumbados | https://www.youtube.com/watch?v=DzTNN5Zzpok | 3 | 5 | 3798254 |

### Library songs

| Library ID | Listening ID | Song | Region | Genre | URL | Source | Excerpt lines | Vocab |
|---|---|---|---|---|---|---|---|---|
| r693 | lis-maye-tu | maye – Tú | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=jhQ4WVJwz7w | b+o | 0 | 5 |
| r694 | lis-esteman-te-alejas-mas-de-mi | Esteman, Daniela Spalla – Te Alejas Más De Mí | Colombian | Latin Pop | https://www.youtube.com/watch?v=sVdxA0rFN5c | b+o | 0 | 5 |
| r695 | lis-surfistas-del-sistema-te-miro-para-ver-si-me-ves-mirarte | Surfistas Del Sistema – Te Miro Para Ver Si Me Ves Mirarte | Mexican | Indie Rock | https://www.youtube.com/watch?v=VWqWUctfHa4 | b+o | 0 | 5 |
| r696 | lis-natalia-lafourcade-soledad-y-el-mar-feat-los-macorinos | Natalia Lafourcade – Soledad y el Mar (feat. Los Macorinos) | Mexican | Mexican Folk / Indie | https://www.youtube.com/watch?v=31q9ogWJnxc | b+o | 0 | 5 |
| r697 | lis-selena-gomez-ojos-tristes | Selena Gomez, benny blanco – Ojos Tristes | Mexican-American | Tejano / Cumbia | https://www.youtube.com/watch?v=Ch6xdV_ZjdU | b+o | 0 | 5 |
| r698 | lis-maye-yo-me-consiento | maye – Yo Me Consiento | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=fr6DS9hHaiQ | b+o | 0 | 5 |
| r699 | lis-los-rumberos-dime-que-si | Los Rumberos – Dime Que Sí | Latin American | Cumbia | https://www.youtube.com/watch?v=bWstdDuh1ic | b+o | 0 | 5 |
| r700 | lis-juanpalitoschinos-lo-que-tu-me-das | Juanpalitoschinos – Lo que tú me das | Mexican | Indie Pop | https://www.youtube.com/watch?v=dgh7S0AsV3o | b+o | 0 | 5 |
| r701 | lis-cuco-si-me-voy-feat-the-marias | Cuco – Si Me Voy (feat. The Marías) | Mexican-American | Latin Indie | https://www.youtube.com/watch?v=KlCAW0hwEmM | b+o | 0 | 5 |
| r702 | lis-daniel-lo-hice-te-deje | Daniel, me estás matando – Lo Hice, Te Dejé | Mexican | Indie Rock | https://www.youtube.com/watch?v=n_u7YWmIG9c | b+o | 0 | 5 |
| r703 | lis-mon-laferte-racimos-y-glaciares | Mon Laferte – Racimos y Glaciares | Chilean | Latin Pop / Rock | https://www.youtube.com/watch?v=2Umzt6vn6NE | b+o | 0 | 5 |
| r704 | lis-pantera-blue-lagrima | PANTERA BLUE – Lágrima | Mexican | Latin Indie | https://www.youtube.com/watch?v=qmQZIaDIbDo | b+o | 0 | 5 |
| r705 | lis-kali-uchis-te-mata | Kali Uchis – Te Mata | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=PVx4TQoIc-o | b+o | 0 | 5 |
| r706 | lis-silvana-estrada-te-guardo | Silvana Estrada – Te Guardo | Mexican | Folk / Singer-Songwriter | https://www.youtube.com/watch?v=C8JJxmVQ9KI | b+o | 0 | 5 |
| r707 | lis-maye-mi-hogar | maye, DannyLux – MI HOGAR | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=4EEpji3cABQ | b+o | 0 | 5 |
| r708 | lis-maye-ella | maye – Ella | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=JPyZnNiK1jM | b+o | 0 | 5 |
| r709 | lis-maye-luna-de-miel | maye – Luna de Miel | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=vKWiPWScaUY | b+o | 0 | 5 |
| r710 | lis-maye-una-medalla | maye – Una Medalla | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=TSHtY1vphVw | b+o | 0 | 5 |
| r711 | lis-kali-uchis-vaya-con-dios | Kali Uchis – vaya con dios | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=rdg8BA5UNWQ | b+o | 0 | 5 |
| r712 | lis-maye-versos-de-placer | maye – Versos de Placer | Mexican | Latin Indie / Alt-pop | https://www.youtube.com/watch?v=s0YnVFKyAmw | b+o | 0 | 5 |
| r713 | lis-enrique-iglesias-bailando-english-version-feat-sean-paul-descemer-bueno-gente-de-zona | Enrique Iglesias – Bailando (English Version) (feat. Sean Paul, Descemer Bueno & Gente De Zona) | Spain | Latin Pop | https://www.youtube.com/watch?v=3xSq8_d_2r8 | b+o | 0 | 5 |
| r714 | lis-carlos-y-jose-flor-de-capomo | Carlos Y Jose – Flor de Capomo | Latin American | Latin | https://www.youtube.com/watch?v=n2FGb1_H_Ok | b+o | 0 | 5 |
| r715 | lis-ozuna-tu-foto | Ozuna – Tú Foto | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=cvnA6lz4-zo | b+o | 0 | 5 |
| r716 | lis-klasico-corazon-de-seda-feat-ozuna | Klasico – Corazon De Seda (feat. Ozuna) | Latin American | Reggaetón | https://www.youtube.com/watch?v=um0mIQGl-Kg | b+o | 0 | 5 |
| r717 | lis-bad-bunny-ni-bien-ni-mal | Bad Bunny – NI BIEN NI MAL | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=TlFlP2BQmew | b+o | 0 | 5 |
| r718 | lis-arcangel-sigues-con-el-remix | Arcangel, Sech, Romeo Santos – Sigues Con Él (Remix) | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=Tjfl6tqjXX4 | b+o | 0 | 5 |
| r719 | lis-j-balvin-ay-vamos | J Balvin – Ay Vamos | Colombian | Reggaetón | https://www.youtube.com/watch?v=6B76JriqgSY | b+o | 0 | 5 |
| r720 | lis-karol-g-ocean | KAROL G – Ocean | Colombian | Reggaetón | https://www.youtube.com/watch?v=-kDOaQfzQyI | b+o | 0 | 5 |
| r721 | lis-myke-towers-bandido | Myke Towers – Bandido | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=VJSiH8_9IQY | b+o | 0 | 5 |
| r722 | lis-bad-bunny-ojitos-lindos | Bad Bunny, Bomba Estéreo – Ojitos Lindos | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=7GDp7S1HgSk | b+o | 0 | 5 |
| r723 | lis-bad-bunny-moscow-mule | Bad Bunny – Moscow Mule | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=NBghhjuMNKM | b+o | 0 | 5 |
| r724 | lis-lagos-monaco | LAGOS, Danny Ocean – Mónaco | Venezuelan | Latin Pop | https://www.youtube.com/watch?v=uAeBTyxKUX8 | b+n+o | 0 | 5 |
| r725 | lis-bad-bunny-agosto | Bad Bunny – Agosto | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=2dTPcXdjXMU | b+o | 0 | 5 |
| r726 | lis-beele-no-tiene-sentido | Beéle – no tiene sentido | Colombian | Afrobeats / Urbano | https://www.youtube.com/watch?v=4euOs3qqcmE | b+o | 0 | 5 |
| r727 | lis-bad-bunny-otro-atardecer | Bad Bunny, The Marías – Otro Atardecer | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=xBpqkPl8E_Y | b+n+o | 0 | 5 |
| r728 | lis-trueno-real-gangsta-love | Trueno – REAL GANGSTA LOVE | Argentine | Latin Trap / Hip Hop | https://www.youtube.com/watch?v=kPyPgFxY-gM | b+o | 0 | 5 |
| r729 | lis-rels-b-a-mi | Rels B – A Mí | Spain | Latin R&B / Urbano | https://www.youtube.com/watch?v=oHOvD3C2UJI | b+o | 0 | 5 |
| r730 | lis-bad-bunny-neverita | Bad Bunny – Neverita | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=j97HJYmDdQg | b+o | 0 | 5 |
| r731 | lis-saiko-cosas-que-no-te-dije | Saiko – COSAS QUE NO TE DIJE | Spain | Urbano | https://www.youtube.com/watch?v=QEsU_FbcKjo | b+o | 0 | 5 |
| r732 | lis-fuerza-regida-nel | Fuerza Regida – NEL | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=eWVMp5yS8_M | b+o | 0 | 5 |
| r733 | lis-myke-towers-adivino | Myke Towers, Bad Bunny – ADIVINO | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=ToUmK0G0898 | b+o | 0 | 5 |
| r734 | lis-paulo-londra-nena-maldicion-feat-lenny-tavarez | Paulo Londra – Nena Maldición (feat. Lenny Tavárez) | Argentine | Latin Trap | https://www.youtube.com/watch?v=QrSV9ZdvYfg | b+o | 0 | 5 |
| r735 | lis-eladio-carrion-tu-ritmo | Eladio Carrión – Tu Ritmo | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=OnHisALkL_4 | b+o | 0 | 5 |
| r736 | lis-bad-bunny-un-verano-sin-ti | Bad Bunny – Un Verano Sin Ti | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=IO6rgnJfmiM | b+o | 0 | 5 |
| r737 | lis-rauw-alejandro-desenfocao | Rauw Alejandro – Desenfocao' | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=Rg1S_g7WBq0 | b+o | 0 | 5 |
| r738 | lis-bad-bunny-where-she-goes | Bad Bunny – WHERE SHE GOES | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=OmiyTUk-tgQ | b+o | 0 | 5 |
| r739 | lis-rauw-alejandro-khe | Rauw Alejandro, Romeo Santos – Khé? | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=gLhiQmgkhKI | b+o | 0 | 5 |
| r740 | lis-latin-mafia-julieta | LATIN MAFIA – Julieta | Mexican | Latin Alternative | https://www.youtube.com/watch?v=GjYM8eu3Wlc | b+o | 0 | 5 |
| r741 | lis-bad-bunny-andrea | Bad Bunny, Buscabulla – Andrea | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=gjWk-MY3pc4 | b+o | 0 | 5 |
| r742 | lis-tainy-todavia | Tainy, Wisin & Yandel – Todavía | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=uqdo_PUuHU0 | b+o | 0 | 5 |
| r743 | lis-quevedo-columbia | Quevedo – Columbia | Spain | Urbano | https://www.youtube.com/watch?v=p_sf9DFRgBE | b+o | 0 | 5 |
| r744 | lis-rauw-alejandro-algo-magico | Rauw Alejandro – Algo Mágico | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=pNzPDyvoOkQ | b+o | 0 | 5 |
| r745 | lis-bad-bunny-kloufrens | Bad Bunny – KLOuFRENS | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=LgbYE3cIdhs | b+o | 0 | 5 |
| r746 | lis-rauw-alejandro-cosa-guapa | Rauw Alejandro – Cosa Guapa | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=odbuKY5ekXY | b+o | 0 | 5 |
| r747 | lis-myke-towers-lala | Myke Towers – LALA | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=j243uiKP5pg | b+n+o | 0 | 5 |
| r748 | lis-floyymenor-gata-only | FloyyMenor, Cris Mj – Gata Only | Latin American | Latin | https://www.youtube.com/watch?v=UWn9RdueB7E | b+o | 0 | 5 |
| r749 | lis-bad-bunny-me-porto-bonito | Bad Bunny, Chencho Corleone – Me Porto Bonito | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=K0vXF7lJcWY | b+n+o | 0 | 5 |
| r750 | lis-danny-ocean-me-rehuso | Danny Ocean – Me Rehúso | Venezuelan | Latin Pop | https://www.youtube.com/watch?v=-R4cfUgDRWY | b+o | 0 | 5 |
| r751 | lis-bad-bunny-titi-me-pregunto | Bad Bunny – Tití Me Preguntó | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=juRFjpB5Ppg | b+o | 0 | 5 |
| r752 | lis-maluma-hawai | Maluma – Hawái | Colombian | Reggaetón | https://www.youtube.com/watch?v=n_2ZYU72BYQ | b+o | 0 | 5 |
| r753 | lis-nicky-jam-el-amante | Nicky Jam – El Amante | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=4IFwAZ_Jrbo | b+o | 0 | 5 |
| r754 | lis-boza-orion | Boza, ELENA ROSE – orióN | Latin American | Latin | https://www.youtube.com/watch?v=rz_p1WKgv0k | b+o | 0 | 5 |
| r755 | lis-bad-bunny-efecto | Bad Bunny – Efecto | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=yO-XR4qXm1k | b+o | 0 | 5 |
| r756 | lis-paulo-londra-adan-y-eva | Paulo Londra – Adan y Eva | Argentine | Latin Trap | https://www.youtube.com/watch?v=ebK2amgmucY | b+o | 0 | 5 |
| r757 | lis-bad-bunny-ensename-a-bailar | Bad Bunny – Enséñame a Bailar | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=_UvJAtGDclM | b+o | 0 | 5 |
| r758 | lis-bomba-estereo-quien-me-mando-geminis | Bomba Estéreo, Rawayana, ASTROPICAL – Quién Me Mandó (Géminis) | Colombian | Electro-cumbia / Alternative | https://www.youtube.com/watch?v=yte830da99A | b+o | 0 | 5 |
| r759 | lis-tainy-en-visto | Tainy, Ozuna – EN VISTO | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=KuiLcg9SHl4 | b+o | 0 | 5 |
| r760 | lis-karol-g-qlona | KAROL G, Peso Pluma – QLONA | Colombian | Reggaetón | https://www.youtube.com/watch?v=hWbKLIH3N8c | b+o | 0 | 5 |
| r761 | lis-ozuna-se-preparo | Ozuna – Se Preparó | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=JbVP_aZiFSY | b+o | 0 | 5 |
| r762 | lis-bomba-estereo-algo-esta-cambiando | Bomba Estéreo – Algo Está Cambiando | Colombian | Electro-cumbia / Alternative | https://www.youtube.com/watch?v=ed4HVI9siBM | b+o | 0 | 5 |
| r763 | lis-sen-senra-completamente-loco | Sen Senra, Tainy – Completamente Loco | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=OO4wMpvrivE | b+o | 0 | 5 |
| r764 | lis-anuel-aa-las-mas-bonitas-son-p-tas | Anuel AA – Las mas bonitas son p#tas | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=5xJP3p4LSKw | b+o | 0 | 5 |
| r765 | lis-quevedo-ahora-y-siempre | Quevedo, Linton – Ahora y Siempre | Spain | Urbano | https://www.youtube.com/watch?v=kZbHB1K1Y2Q | b+o | 0 | 5 |
| r766 | lis-eladio-carrion-el-hokage | Eladio Carrión – El Hokage | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=b0_kWCRJpxI | b+o | 0 | 5 |
| r767 | lis-bizarrap-no-soy-eterno | Bizarrap, Milo j – No soy Eterno | Argentine | Latin Trap | https://www.youtube.com/watch?v=3-reCGjm7R8 | b+o | 0 | 5 |
| r768 | lis-jon-z-si-me-gano-un-grammy | Jon Z – Si Me Gano Un Grammy | Latin American | Latin | https://www.youtube.com/watch?v=WH4tQKnRbek | b+o | 0 | 5 |
| r769 | lis-eladio-carrion-si-la-calle-llama | Eladio Carrion – Si la Calle Llama | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=IU1QwY4YEV8 | b+o | 0 | 5 |
| r770 | lis-omar-courtz-q-u-e-v-a-s-h-a-c-e-r-h-o-y | Omar Courtz, De La Rose – Q U E V A S H A C E R H O Y ? | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=4LkSB5xm5Sg | b+o | 0 | 5 |
| r771 | lis-reality-por-si-muero-manana-remix | Reality, Farruko – Por Si Muero Mañana (REMIX) | Latin American | Latin | https://www.youtube.com/watch?v=w9j362H7Sv4 | b+o | 0 | 5 |
| r772 | lis-eladio-carrion-la-h | Eladio Carrion – La H | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=hGEsjlLHXhY | b+o | 0 | 5 |
| r773 | lis-bizarrap-arcangel-bzrp-music-sessions-vol-54-66 | Bizarrap, Arcángel – Arcángel: Bzrp Music Sessions, Vol. 54/66 | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=b7_xUxvSmmI | b+o | 0 | 5 |
| r774 | lis-mora-escalofrios | Mora – ESCALOFRÍOS | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=p2Py4AgTx88 | b+o | 0 | 5 |
| r775 | lis-lil-naay-una-baby-en-santiago | Lil Naay – UNA BABY EN SANTIAGO | Latin American | Latin | https://www.youtube.com/watch?v=RAxqUFIDlYw | b+o | 0 | 5 |
| r776 | lis-eladio-carrion-que-cojones | Eladio Carrion – Que Cojones | Puerto Rican | Latin Trap | https://www.youtube.com/watch?v=ws36pNysv3c | b+o | 0 | 5 |
| r777 | lis-bad-bunny-booker-t | Bad Bunny – BOOKER T | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=wyLxnMav4TI | b+o | 0 | 5 |
| r778 | lis-rauw-alejandro-lokera | Rauw Alejandro, Lyanno, Brray – LOKERA | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=1N4Dm2AIEzc | b+o | 0 | 5 |
| r779 | lis-myke-towers-mib | Myke Towers – MIB | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=JBnQrXPsNs8 | b+o | 0 | 5 |
| r780 | lis-myke-towers-mirenme-ahora | Myke Towers – MÍRENME AHORA | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=0hGuWoAgHdo | b+o | 0 | 5 |
| r781 | lis-myke-towers-hora-cero | Myke Towers – HORA CERO | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=AklD9leD1f0 | b+o | 0 | 5 |
| r782 | lis-w-sound-la-plena-w-sound-05 | W Sound, Beéle, Ovy On The Drums – La Plena (W Sound 05) | Colombian | Afrobeats / Urbano | https://www.youtube.com/watch?v=SEY1UKEmOrQ | b+o | 0 | 5 |
| r783 | lis-latin-mafia-continuo-atardecer | LATIN MAFIA – Continuo Atardecer | Mexican | Latin Alternative | https://www.youtube.com/watch?v=UxwpDFUu8kc | b+o | 0 | 5 |
| r784 | lis-josean-log-doma | Jósean Log – Doma | Puerto Rican | Latin Indie / Folk | https://www.youtube.com/watch?v=1ywXRvrxll4 | b+o | 0 | 5 |
| r785 | lis-omar-courtz-luces-de-colores | Omar Courtz – ⁠LUCES DE COLORES | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=j0ZPw3pScew | b+o | 0 | 5 |
| r786 | lis-alvaro-diaz-mami-100pre-sabe-interlude | Alvaro Diaz, Nsqk – MAMI 100PRE SABE (INTERLUDE) | Puerto Rican | Latin Alternative / Urbano | https://www.youtube.com/watch?v=yjcsW-LdTog | b+o | 0 | 5 |
| r787 | lis-alvaro-diaz-reina-pepiada | Álvaro Díaz – Reina Pepiada | Puerto Rican | Latin Alternative / Urbano | https://www.youtube.com/watch?v=Fnz7jZuAtSM | b+o | 0 | 5 |
| r788 | lis-anuel-aa-1942 | Anuel AA – 1942 | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=lsKhg2VI7Gw | b+o | 0 | 5 |
| r789 | lis-rauw-alejandro-aquel-nap-zzzz | Rauw Alejandro – Aquel Nap ZzZz | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=J7Sc8zl99_s | b+o | 0 | 5 |
| r790 | lis-rauw-alejandro-dime-quien | Rauw Alejandro – DIME QUIÉN???? | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=gnNIpeNBpHA | b+o | 0 | 5 |
| r791 | lis-rauw-alejandro-curame | Rauw Alejandro – Cúrame | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=bqfjiF-S8dA | b+o | 0 | 5 |
| r792 | lis-super-yei-ft-myke-towers-la-forma-en-que-me-miras | Super Yei Ft. Myke Towers, Sammy, Lenny Tavárez, Rafa Pabón, Jone Quest – La Forma En Que Me Miras | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=OtlmEDkSVOk | b+o | 0 | 5 |
| r793 | lis-rauw-alejandro-dile-a-el | Rauw Alejandro – Dile a El | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=WoTDgfzrsDw | b+o | 0 | 5 |
| r794 | lis-paulo-londra-tal-vez | Paulo Londra – Tal Vez | Argentine | Latin Trap | https://www.youtube.com/watch?v=qX4jJu3I-aM | b+o | 0 | 5 |
| r795 | lis-rauw-alejandro-no-me-sueltes | Rauw Alejandro – NO ME SUELTES | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=XCEJ6HPV0cY | b+o | 0 | 5 |
| r796 | lis-karol-g-con-quien-andara | KAROL G – Con quién andará? | Colombian | Reggaetón | https://www.youtube.com/watch?v=WpG_9kQLH-4 | b+o | 0 | 5 |
| r797 | lis-rauw-alejandro-dejame-entrar | Rauw Alejandro – Déjame Entrar | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=SzOBZxVrOqY | b+o | 0 | 5 |
| r798 | lis-rauw-alejandro-la-old-skul | Rauw Alejandro – La Old Skul | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=AjPQiwzeau4 | b+o | 0 | 5 |
| r799 | lis-rauw-alejandro-2-catorce | Rauw Alejandro, Mr. Naisgai – 2/Catorce | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=73T1REUlqHg | b+o | 0 | 5 |
| r800 | lis-maluma-el-perdedor | Maluma – El Perdedor | Colombian | Reggaetón | https://www.youtube.com/watch?v=-9xtjxENWJ8 | b+o | 0 | 5 |
| r801 | lis-rauw-alejandro-sexo-virtual | Rauw Alejandro – Sexo Virtual | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=tLr1WntMv08 | b+o | 0 | 5 |
| r802 | lis-yandel-como-es-que-se-hace | Yandel, LATIN MAFIA – Como Es Que Se Hace | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=GhuhPtTPuZA | b+o | 0 | 5 |
| r803 | lis-bad-bunny-un-ratito | Bad Bunny – Un Ratito | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=n303U2v9T18 | b+o | 0 | 5 |
| r804 | lis-manu-chao-me-gustas-tu | Manu chao – Me Gustas Tu | Spain | Latin Alternative | https://www.youtube.com/watch?v=JmHXXf3p9lI | b+o | 0 | 5 |
| r805 | lis-dani-labbe-corazon-de-hielo | Dani Labbé – Corazón De Hielo | Latin American | Latin | https://www.youtube.com/watch?v=glAKWXupqvM | b+o | 0 | 5 |
| r806 | lis-gaby-moreno-quizas-quizas-quizas | Gaby Moreno – Quizás, Quizás, Quizás | Latin American | Latin | https://www.youtube.com/watch?v=1enU_Cr9oCY | b+o | 0 | 5 |
| r807 | lis-omara-portuondo-mueve-la-cintura-mulato | Omara Portuondo – Mueve la Cintura Mulato | Cuban | Bolero / Son Cubano | https://www.youtube.com/watch?v=YNvbH5NHEXE | b+o | 0 | 5 |
| r808 | lis-reuven-bransburg-el-rio-fluye | Reuven Bransburg, Assaf Ayalon – El Río Fluye | Latin American | Latin | https://www.youtube.com/watch?v=CuHwSjAOy1o | b+o | 0 | 5 |
| r809 | lis-buena-vista-social-club-el-carretero | Buena Vista Social Club – El Carretero | Cuban | Son Cubano | https://www.youtube.com/watch?v=I4dUKxHuTV4 | b+o | 0 | 5 |
| r810 | lis-pink-martini-donde-estas-yolanda | PInk Martini – ¿Donde Estas, Yolanda? | Latin American | Latin | https://www.youtube.com/watch?v=RfAfQt0i0GU | b+o | 0 | 5 |
| r811 | lis-lisa-ono-piel-canela | Lisa Ono – Piel Canela | Latin American | Latin | https://www.youtube.com/watch?v=36WZehAAuUI | b+o | 0 | 5 |
| r812 | lis-harry-mold-bonita-cubana | Harry Mold – Bonita Cubana | Latin American | Latin | https://www.youtube.com/watch?v=q5KtK2o6_f8 | b+o | 0 | 5 |
| r813 | lis-el-otro-polo-mi-querer | El Otro Polo, Rawayana – Mi Querer | Venezuelan | Caribbean Pop | https://www.youtube.com/watch?v=M8jPbyvyIkM | b+o | 0 | 5 |
| r814 | lis-buena-vista-social-club-tiene-sabor-feat-omara-portuondo | Buena Vista Social Club – Tiene Sabor (feat. Omara Portuondo) | Cuban | Son Cubano | https://www.youtube.com/watch?v=k39PH4Adqe0 | b+o | 0 | 5 |
| r815 | lis-darviin-besame-cnt-1-1 | Darviin – Bésame (Cnt. 1:1) | Latin American | Latin | https://www.youtube.com/watch?v=K-Y3afQINFA | b+o | 0 | 5 |
| r816 | lis-josean-log-beso | Jósean Log – Beso | Puerto Rican | Latin Indie / Folk | https://www.youtube.com/watch?v=MY4onER9ALw | b+o | 0 | 5 |
| r817 | lis-caloncho-somos-instantes | Caloncho – Somos Instantes | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=GEJxKKiZsjM | b+o | 0 | 5 |
| r818 | lis-jenny-and-the-mexicats-verde-mas-alla | Jenny And The Mexicats – Verde Más Allá | Latin American | Latin | https://www.youtube.com/watch?v=ojqWmDEdr7k | b+o | 0 | 5 |
| r819 | lis-caloncho-wacha-checa | Caloncho – Wacha Checa | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=XR7v2tL43bc | b+o | 0 | 5 |
| r820 | lis-caloncho-fresh | Caloncho – Fresh | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=23oDcUNoBrQ | b+o | 0 | 5 |
| r821 | lis-mon-laferte-amor-completo | Mon Laferte – Amor Completo | Chilean | Latin Pop / Rock | https://www.youtube.com/watch?v=QaFtF7XLEBI | b+o | 0 | 5 |
| r822 | lis-kurt-la-mujer-perfecta | Kurt – La Mujer Perfecta | Latin American | Latin | https://www.youtube.com/watch?v=pKOSsvTpBpc | b+o | 0 | 5 |
| r823 | lis-shakira-dia-de-enero | Shakira – Día de Enero | Colombian | Latin Pop | https://www.youtube.com/watch?v=UVbaQ65Qh4g | b+o | 0 | 5 |
| r824 | lis-juanes-es-por-ti | Juanes – Es Por Ti | Colombian | Latin Rock | https://www.youtube.com/watch?v=5aq0NdXYrMY | b+o | 0 | 5 |
| r825 | lis-caloncho-animo | Caloncho – Ánimo | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=hl3XmLDA1qM | b+o | 0 | 5 |
| r826 | lis-los-amigos-invisibles-la-que-me-gusta | Los Amigos Invisibles – La Que Me Gusta | Venezuelan | Latin Funk | https://www.youtube.com/watch?v=BtFXlXUmV_o | b+o | 0 | 5 |
| r827 | lis-lasso-ojos-marrones-con-sebastian-yatra | Lasso, Sebastián Yatra – Ojos Marrones (Con Sebastián Yatra) | Venezuelan | Latin Pop | https://www.youtube.com/watch?v=jeHuHB7Oazg | b+o | 0 | 5 |
| r828 | lis-caloncho-te-ves-muy-bien | Caloncho, Daniel, Me Estás Matando – Te Ves Muy Bien | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=4xawfhnkSrc | b+o | 0 | 5 |
| r829 | lis-carla-morrison-eres-tu | Carla Morrison – Eres Tú | Mexican | Indie Pop | https://www.youtube.com/watch?v=wG2Qr9G9klw | b+o | 0 | 5 |
| r830 | lis-enanitos-verdes-luz-de-dia | Enanitos Verdes – Luz De Dia | Argentine | Argentine Rock | https://www.youtube.com/watch?v=nMCMO1ZMVbY | b+o | 0 | 5 |
| r831 | lis-caloncho-superdeli | Caloncho – Superdeli | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=0FRmrB_T-2U | b+o | 0 | 5 |
| r832 | lis-dread-mar-i-tu-sin-mi | Dread Mar I – Tu Sin Mi | Argentine | Reggae | https://www.youtube.com/watch?v=QlPxhHpfj1o | b+o | 0 | 5 |
| r833 | lis-vicentico-no-te-apartes-de-mi-feat-valeria-bertuccelli | Vicentico – No Te Apartes de Mí (feat. Valeria Bertuccelli) | Argentine | Latin Rock / Ska | https://www.youtube.com/watch?v=7Z2XgWfot9Q | b+o | 0 | 5 |
| r834 | lis-caloncho-chupetazos | Caloncho – Chupetazos | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=z2AiAiXke3E | b+o | 0 | 5 |
| r835 | lis-karol-g-coleccionando-heridas | KAROL G, Marco Antonio Solís – Coleccionando Heridas | Colombian | Reggaetón | https://www.youtube.com/watch?v=kn6yNcaj2lc | b+o | 0 | 5 |
| r836 | lis-elsa-y-elmar-ojos-noche | Elsa y Elmar – Ojos Noche | Latin American | Latin | https://www.youtube.com/watch?v=C7JXH8XZ8Q4 | b+o | 0 | 5 |
| r837 | lis-calle-13-la-vuelta-al-mundo | Calle 13 – La Vuelta Al Mundo | Puerto Rican | Latin Hip-Hop | https://www.youtube.com/watch?v=T_PNGq2gKpI | b+o | 0 | 5 |
| r838 | lis-caloncho-pasa-el-tiempo | Caloncho – Pasa El Tiempo | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=vYkXjWKBg-k | b+o | 0 | 5 |
| r839 | lis-diego-torres-mejor-que-ayer | Diego Torres – Mejor Que Ayer | Latin American | Latin | https://www.youtube.com/watch?v=WBFufCtuxQ4 | b+o | 0 | 5 |
| r840 | lis-caloncho-bien-del-puerco | Caloncho, Sabino – Bien del puerco | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=IvB_zBYoU4k | b+o | 0 | 5 |
| r841 | lis-renee-nunca-tristes-me-vale-madre | RENEE – Nunca Tristes (Me Vale Madre) | Latin American | Latin | https://www.youtube.com/watch?v=eN_MyMnc33k | b+o | 0 | 5 |
| r842 | lis-natalia-lafourcade-lo-que-construimos | Natalia Lafourcade – Lo Que Construimos | Mexican | Mexican Folk / Indie | https://www.youtube.com/watch?v=k55OYemA5Ds | b+o | 0 | 5 |
| r843 | lis-mon-laferte-amarrame-feat-juanes | Mon Laferte – Amárrame (feat. Juanes) | Chilean | Latin Pop / Rock | https://www.youtube.com/watch?v=PqrgIoanKZk | b+o | 0 | 5 |
| r844 | lis-caloncho-vitamina-d | Caloncho – Vitamina D | Mexican | Latin Pop / Folk | https://www.youtube.com/watch?v=OKMjMAFp2DA | b+o | 0 | 5 |
| r845 | lis-la-tipica-ra7-tabaco-y-ron | La Tipica Ra7 – Tabaco Y Rón | Colombian | Cumbia | https://www.youtube.com/watch?v=zl4LsNvcKB4 | b+o | 0 | 5 |
| r846 | lis-la-sonora-dinamita-la-cumbia-barulera | La Sonora Dinamita – La Cumbia Barulera | Colombian | Cumbia | https://www.youtube.com/watch?v=Nq9qi5f8CmU | b+o | 0 | 5 |
| r847 | lis-dimension-latina-lloraras | Dimension Latina – Llorarás | Latin American | Salsa | https://www.youtube.com/watch?v=sGiyEZicciQ | b+o | 0 | 5 |
| r848 | lis-lisandro-meza-lejania | Lisandro Meza – Lejanía | Latin American | Latin | https://www.youtube.com/watch?v=fKhxNHaM2s0 | b+o | 0 | 5 |
| r849 | lis-los-melodicos-yo-quiero-verla-esta-noche | Los Melódicos – Yo Quiero Verla Esta Noche | Latin American | Salsa | https://www.youtube.com/watch?v=-3M4ofl3VqY | b+o | 0 | 5 |
| r850 | lis-los-yaguaru-conga-y-timbal | Los Yaguarú – Conga y Timbal | Latin American | Latin | https://www.youtube.com/watch?v=4_nSx_f-W7k | b+o | 0 | 6 |
| r851 | lis-los-hijos-del-sol-carinito | Los Hijos del Sol – Cariñito | Latin American | Latin | https://www.youtube.com/watch?v=A82Fp83x6gw | b+o | 0 | 5 |
| r852 | lis-aniceto-molina-agua-loca | Aniceto Molina – Agua Loca | Latin American | Latin | https://www.youtube.com/watch?v=HKxamiM9aD0 | b+o | 0 | 5 |
| r853 | lis-los-socios-del-ritmo-llorar | Los Socios Del Ritmo – Llorar | Mexican | Grupero | https://www.youtube.com/watch?v=qYie1vKGSRw | b+o | 0 | 5 |
| r854 | lis-a-mover-la-colita-cumbias-dame-tu-amor | A Mover La Colita Cumbias – Dame Tu Amor | Mexican | Cumbia | https://www.youtube.com/watch?v=leNpK3uDU5A | b+o | 0 | 5 |
| r855 | lis-sonido-la-conga-la-charamusca | Sonido La Conga – La Charamusca | Latin American | Latin | https://www.youtube.com/watch?v=frKvGHSiVOg | b+o | 0 | 5 |
| r856 | lis-lucho-cuadros-te-estan-matando-los-anos | Lucho Cuadros – Te Estan Matando Los Años | Latin American | Latin | https://www.youtube.com/watch?v=JbUVgLiQ3-I | b+o | 0 | 5 |
| r857 | lis-la-sonora-dinamita-las-velas-encendidas | La Sonora Dinamita – Las Velas Encendidas | Colombian | Cumbia | https://www.youtube.com/watch?v=_yI-apY-4DM | b+o | 0 | 5 |
| r858 | lis-hernan-hernandez-tonto-amor | Hernán Hernández – Tonto Amor | Latin American | Latin | https://www.youtube.com/watch?v=ctP8LsGlSwk | b+o | 0 | 5 |
| r859 | lis-el-combo-palacio-el-negro-jose | El Combo Palacio, Los Virtuosos De La Salsa – El Negro José | Mexican | Cumbia | https://www.youtube.com/watch?v=KKoTZ6r0h3U | b+o | 0 | 5 |
| r860 | lis-rodolfo-aicardi-la-sardinita | Rodolfo Aicardi – La Sardinita | Colombian | Cumbia | https://www.youtube.com/watch?v=4NWXbsPZkGA | b+o | 0 | 5 |
| r861 | lis-rodolfo-su-tipica-el-telefono | Rodolfo Su Tipica – El Telefono | Colombian | Cumbia | https://www.youtube.com/watch?v=mFkhHzv6fAw | b+o | 0 | 5 |
| r862 | lis-alfredo-gutierrez-el-diario-de-un-borracho-el-solitario | Alfredo Gutierrez – El Diario de un Borracho (El Solitario) | Latin American | Latin | https://www.youtube.com/watch?v=Qngl8tLMPbQ | b+o | 0 | 5 |
| r863 | lis-grupo-canaveral-de-humberto-pabon-tiene-espinas-el-rosal | Grupo Cañaveral de Humberto Pabón – Tiene Espinas el Rosal | Latin American | Latin | https://www.youtube.com/watch?v=Zjlw7vOhPwo | b+o | 0 | 5 |
| r864 | lis-el-combo-candela-la-guagua | El Combo Candela – La Guagua | Mexican | Cumbia | https://www.youtube.com/watch?v=uMh_yimHbCw | b+o | 0 | 5 |
| r865 | lis-chico-cervantes-la-cumbia-de-la-paz | Chico Cervantes – La Cumbia de la Paz | Mexican | Cumbia | https://www.youtube.com/watch?v=5o-6IZcl24M | b+o | 0 | 5 |
| r866 | lis-gran-combo-de-colombia-el-ciclon | Gran Combo de Colombia – El Ciclón | Colombian | Cumbia | https://www.youtube.com/watch?v=GMRbOELviW4 | b+o | 0 | 5 |
| r867 | lis-grupo-marina-perla-al-calor-de-la-cumbia | Grupo Marina-Perla – Al Calor De La Cumbia | Mexican | Cumbia | https://www.youtube.com/watch?v=5ram7VLKqEY | b+o | 0 | 5 |
| r868 | lis-pastor-lopez-carinito-sin-mi | Pastor Lopez – Cariñito Sin Mi | Latin American | Latin | https://www.youtube.com/watch?v=YsRfvSjakoY | b+o | 0 | 5 |
| r869 | lis-grupo-niche-la-canoa-ranchaa | Grupo Niche – La Canoa Ranchaa | Colombian | Salsa | https://www.youtube.com/watch?v=7LQxzq98m94 | b+o | 0 | 5 |
| r870 | lis-lisandro-meza-el-amor | Lisandro Meza – El Amor | Latin American | Latin | https://www.youtube.com/watch?v=YPNruOzKpR0 | b+o | 0 | 5 |
| r871 | lis-los-angeles-azules-17-anos | Los Ángeles Azules – 17 Años | Mexican (cumbia) | Cumbia | https://www.youtube.com/watch?v=6nHXMxfCfUY | b+o | 0 | 5 |
| r872 | lis-bronco-que-no-quede-huella | Bronco – Que No Quede Huella | Mexican | Grupero | https://www.youtube.com/watch?v=F5AHrsYkhdU | b+o | 0 | 5 |
| r873 | lis-conjunto-primavera-y-que-me-importa | Conjunto Primavera – Y Que Me Importa | Latin American | Latin | https://www.youtube.com/watch?v=uNn4XMxBAYc | b+o | 0 | 5 |
| r874 | lis-liberacion-como-estas-tu | Liberación – Cómo Estás Tú | Mexican | Grupero | https://www.youtube.com/watch?v=-cuc_zpOYYk | b+o | 0 | 5 |
| r875 | lis-los-mier-te-amo | Los Mier – Te Amo | Mexican | Grupero | https://www.youtube.com/watch?v=uHwrWaE7E8M | b+o | 0 | 5 |
| r876 | lis-grupo-bryndis-amor-prohibido | Grupo Bryndis – Amor Prohibido | Mexican | Grupero | https://www.youtube.com/watch?v=0-1O513kWVU | b+o | 0 | 5 |
| r877 | lis-los-temerarios-ven-porque-te-necesito | Los Temerarios – Ven Porque Te Necesito | Mexican | Grupero | https://www.youtube.com/watch?v=_TBwByYAvSU | b+o | 0 | 5 |
| r878 | lis-bronco-si-te-vuelves-a-enamorar | Bronco – Si Te Vuelves A Enamorar | Mexican | Grupero | https://www.youtube.com/watch?v=_OiNNCOG6lA | b+o | 0 | 5 |
| r879 | lis-grupo-pegasso-cosas-del-amor-remix | Grupo Pegasso – Cosas del Amor (Remix) | Latin American | Latin | https://www.youtube.com/watch?v=PCb86KXBUBE | b+o | 0 | 5 |
| r880 | lis-los-acosta-como-una-novela | Los Acosta – Como Una Novela | Mexican | Grupero | https://www.youtube.com/watch?v=tu0yMhSPnqc | b+o | 0 | 5 |
| r881 | lis-bronco-lo-que-te-queda | Bronco – Lo Que Te Queda | Mexican | Grupero | https://www.youtube.com/watch?v=51nvFtfjB0Q | b+o | 0 | 5 |
| r882 | lis-los-tigres-del-norte-golpes-en-el-corazon | Los Tigres Del Norte – Golpes En El Corazón | Mexican | Norteño | https://www.youtube.com/watch?v=s95ClUaa0pM | b+o | 0 | 5 |
| r883 | lis-joan-sebastian-hasta-que-amanezca | Joan Sebastian – Hasta Que Amanezca | Latin American | Latin | https://www.youtube.com/watch?v=n7Ff18yN_ek | b+o | 0 | 5 |
| r884 | lis-mandingo-numero-equivocado | Mandingo – Número Equivocado | Latin American | Latin | https://www.youtube.com/watch?v=uSx7Xixx1ms | b+o | 0 | 5 |
| r885 | lis-bronco-mi-chica-dificil | Bronco – Mi Chica Difícil | Mexican | Grupero | https://www.youtube.com/watch?v=fU0u7R6FFm4 | b+o | 0 | 5 |
| r886 | lis-ladron-tu-me-quieres-lastimar | Ladrón – Tú Me Quieres Lastimar | Latin American | Latin | https://www.youtube.com/watch?v=hWQZuKSzFNM | b+o | 0 | 5 |
| r887 | lis-fito-olivares-y-la-pura-sabrosura-la-negra-catalina | Fito Olivares y La Pura Sabrosura – La Negra Catalina | Latin American | Latin | https://www.youtube.com/watch?v=I0VeU0HjknQ | b+o | 0 | 5 |
| r888 | lis-bronco-total-que-mas-da | Bronco – Total, ¿Qué Más Da? | Mexican | Grupero | https://www.youtube.com/watch?v=MOJXl_zTP2E | b+o | 0 | 5 |
| r889 | lis-samuray-el-soy-yo | Samuray – Él  Soy Yo | Latin American | Latin | https://www.youtube.com/watch?v=a2LOlQwzi18 | b+o | 0 | 5 |
| r890 | lis-mi-banda-el-mexicano-ramito-de-violetas | Mi Banda El Mexicano – Ramito De Violetas | Mexican | Banda | https://www.youtube.com/watch?v=xrM24XjwCkE | b+o | 0 | 5 |
| r891 | lis-cardenales-de-nuevo-leon-belleza-de-cantina | Cardenales De Nuevo León – Belleza De Cantina | Mexican | Norteño | https://www.youtube.com/watch?v=9k7RdQR9q5o | b+o | 0 | 5 |
| r892 | lis-bronco-esa-mujer | Bronco – Esa Mujer | Mexican | Grupero | https://www.youtube.com/watch?v=kIjy3fekOIQ | b+o | 0 | 5 |
| r893 | lis-guardianes-del-amor-amor-se-escribe-con-llanto | Guardianes del Amor – Amor Se Escribe Con Llanto | Mexican | Grupero | https://www.youtube.com/watch?v=3wjGiLTGY5Q | b+o | 0 | 5 |
| r894 | lis-viento-y-sol-par-de-anillos | Viento Y Sol – Par De Anillos | Latin American | Latin | https://www.youtube.com/watch?v=wr_6fqjgTac | b+o | 0 | 5 |
| r895 | lis-bronco-nunca-voy-a-olvidarte | Bronco – Nunca Voy A Olvidarte | Mexican | Grupero | https://www.youtube.com/watch?v=Oh-AQ9mphqw | b+o | 0 | 5 |
| r896 | lis-los-angeles-de-charly-me-volvi-a-acordar-de-ti | Los Angeles De Charly – Me Volví A Acordar De Ti | Latin American | Latin | https://www.youtube.com/watch?v=677nrHp6p7s | b+o | 0 | 5 |
| r897 | lis-los-invasores-de-nuevo-leon-mi-casa-nueva | Los Invasores De Nuevo León – Mi Casa Nueva | Mexican | Norteño | https://www.youtube.com/watch?v=MWcrfkekAoc | b+o | 0 | 5 |
| r898 | lis-grupo-frontera-el-amor-de-su-vida | Grupo Frontera, Grupo Firme – EL AMOR DE SU VIDA | Mexican | Norteño / Cumbia | https://www.youtube.com/watch?v=Qa4l4eLxb3Q | b+o | 0 | 5 |
| r899 | lis-el-grupo-libra-del-signo-libra | El Grupo Libra – Del Signo Libra | Latin American | Latin | https://www.youtube.com/watch?v=o77Vo5T6DeE | b+o | 0 | 5 |
| r900 | lis-pancho-barraza-mi-enemigo-el-amor | Pancho Barraza – Mi Enemigo El Amor | Latin American | Latin | https://www.youtube.com/watch?v=yNspBQXbtKY | b+o | 0 | 5 |
| r901 | lis-bronco-sergio-el-bailador | Bronco – Sergio el Bailador | Mexican | Grupero | https://www.youtube.com/watch?v=cBpE8XuvJfk | b+o | 0 | 5 |
| r902 | lis-grupo-bryndis-quizas-si-quizas-no | Grupo Bryndis – Quizás Si, Quizás No | Mexican | Grupero | https://www.youtube.com/watch?v=_uJ9lXwc5XY | b+o | 0 | 5 |
| r903 | lis-juan-gabriel-asi-fue-version-corta | Juan Gabriel – Así Fue (Versión Corta) | Mexican | Ranchera / Balada | https://www.youtube.com/watch?v=oma7ePrAiew | b+o | 0 | 5 |
| r904 | lis-los-byby-s-corazon-barato | Los Byby's – Corazón Barato | Mexican | Grupero | https://www.youtube.com/watch?v=flzVVfuxSFo | b+o | 0 | 5 |
| r905 | lis-bronco-quiereme-como-te-quiero | Bronco – Quiéreme Como Te Quiero | Mexican | Grupero | https://www.youtube.com/watch?v=ssTwujWbwH4 | b+o | 0 | 5 |
| r906 | lis-intocable-y-todo-para-que | Intocable – ¿Y Todo Para Qué? | Mexican | Norteño | https://www.youtube.com/watch?v=H7rVMfUxj30 | b+o | 0 | 5 |
| r907 | lis-los-carlos-pideme-la-luna | Los Carlos – Pídeme La Luna | Latin American | Latin | https://www.youtube.com/watch?v=zgERRNsbZQ8 | b+o | 0 | 5 |
| r908 | lis-grupo-bryndis-te-esperare | Grupo Bryndis – Te Esperaré | Mexican | Grupero | https://www.youtube.com/watch?v=9WSYL4bq_Io | b+o | 0 | 5 |
| r909 | lis-bronco-pastillas-de-amnesia | Bronco – Pastillas De Amnesia | Mexican | Grupero | https://www.youtube.com/watch?v=UDvk2E5xjos | b+o | 0 | 5 |
| r910 | lis-grupo-limite-yo-sin-tu-amor | Grupo Limite – Yo Sin Tu Amor | Mexican | Grupero | https://www.youtube.com/watch?v=hjPdxYJpFRE | b+o | 0 | 5 |
| r911 | lis-yuridia-que-se-vaya | Yuridia – Que Se Vaya | Latin American | Latin | https://www.youtube.com/watch?v=rCt-1VtzU6M | b+o | 0 | 5 |
| r912 | lis-juan-gabriel-esta-noche-voy-a-verla | Juan Gabriel – Esta Noche Voy a Verla | Mexican | Ranchera / Balada | https://www.youtube.com/watch?v=fLXY_YKUot8 | b+o | 0 | 5 |
| r913 | lis-los-reyes-del-camino-hazme-olvidarla | Los Reyes Del Camino – Házme Olvidarla | Latin American | Latin | https://www.youtube.com/watch?v=6rcEIyE6mGY | b+o | 0 | 5 |
| r914 | lis-ana-barbara-todo-lo-aprendi-de-ti | Ana Bárbara – Todo Lo Aprendí De Ti | Mexican | Grupero / Banda | https://www.youtube.com/watch?v=bkFPzM5pAYA | b+o | 0 | 5 |
| r915 | lis-daniela-romo-todo-todo-todo | Daniela Romo – Todo, Todo, Todo | Latin American | Latin | https://www.youtube.com/watch?v=b5tqJ3klpjI | b+o | 0 | 5 |
| r916 | lis-control-cumbia-del-sol | Control – Cumbia Del Sol | Mexican | Cumbia | https://www.youtube.com/watch?v=QMWyOpCVdUI | b+o | 0 | 5 |
| r917 | lis-roberto-pulido-obsesion | Roberto Pulido – Obsesión | Latin American | Latin | https://www.youtube.com/watch?v=ms9VKOCNXnM | b+o | 0 | 5 |
| r918 | lis-cumbia-pedregal-se-que-te-amo | Cumbia Pedregal, Mariana Seoane – Sé Que Te Amo | Mexican | Cumbia | https://www.youtube.com/watch?v=jk94TbMDJ_w | b+o | 0 | 5 |
| r919 | lis-thalia-piel-morena | Thalia – Piel Morena | Mexican | Latin Pop | https://www.youtube.com/watch?v=PeLskwbfWCo | b+o | 0 | 5 |
| r920 | lis-los-rehenes-ni-una-lagrima-mas | Los Rehenes – Ni Una Lágrima Más | Mexican | Grupero | https://www.youtube.com/watch?v=s3-vAvimIcw | b+o | 0 | 5 |
| r921 | lis-tropicalisimo-apache-es-tan-linda | Tropicalísimo Apache – Es Tan Linda | Mexican | Cumbia | https://www.youtube.com/watch?v=KmZ_CQSLyxw | b+o | 0 | 5 |
| r922 | lis-encadenado-ven-junto-a-mi | Encadenado – Ven Junto A Mi | Latin American | Latin | https://www.youtube.com/watch?v=roP7ADnp_X4 | b+o | 0 | 5 |
| r923 | lis-selena-baila-esta-cumbia | Selena – Baila Esta Cumbia | Mexican-American | Tejano / Cumbia | https://www.youtube.com/watch?v=jfbnGYEoA6c | b+o | 0 | 5 |
| r924 | lis-selena-la-carcacha | Selena – La Carcacha | Mexican-American | Tejano / Cumbia | https://www.youtube.com/watch?v=prVVuRhu7A8 | b+o | 0 | 5 |
| r925 | lis-liberacion-estuve-loco-por-ti | Liberación – Estuve Loco Por Ti | Mexican | Grupero | https://www.youtube.com/watch?v=1RmvEnX9wtw | b+o | 0 | 5 |
| r926 | lis-selena-y-los-dinos-la-llamada-1993-version | Selena Y Los Dinos – La Llamada (1993 Version) | Mexican-American | Tejano / Cumbia | https://www.youtube.com/watch?v=vS17SguyxIk | b+o | 0 | 5 |
| r927 | lis-la-mafia-ayudame-luna | La Mafia – Ayúdame Luna | Latin American | Latin | https://www.youtube.com/watch?v=c9EjrI-Ry-Y | b+o | 0 | 5 |
| r928 | lis-la-nueva-idea-nortena-si-fueras-mia | La Nueva Idea Norteña – Si Fueras Mia | Mexican | Norteño | https://www.youtube.com/watch?v=a9ib5-_7GKE | b+o | 0 | 5 |
| r929 | lis-ana-barbara-nada | Ana Bárbara – Nada | Mexican | Grupero / Banda | https://www.youtube.com/watch?v=ayUjD6VCBt0 | b+o | 0 | 5 |
| r930 | lis-grupo-limite-quiero | Grupo Limite – Quiero | Mexican | Grupero | https://www.youtube.com/watch?v=AHH9IwfD8lA | b+o | 0 | 5 |
| r931 | lis-yoselin-tamara-la-del-mono-colorado | Yoselin Tamara – LA DEL MOÑO COLORADO | Latin American | Latin | https://www.youtube.com/watch?v=vus8FHDcy7U | b+o | 0 | 5 |
| r932 | lis-dj-chihuahua-por-que-te-vas | DJ CHIHUAHUA – Por Qué Te Vas? | Latin American | Latin | https://www.youtube.com/watch?v=dw1tUYnc3hg | b+o | 0 | 5 |
| r933 | lis-super-combo-los-tropicales-caiman-y-gallinazos | Super Combo Los Tropicales – Caimán Y Gallinazos | Mexican | Cumbia | https://www.youtube.com/watch?v=GEhajwwHDoU | b+o | 0 | 5 |
| r934 | lis-los-hispanos-fantasia-nocturna | Los Hispanos, Gustavo Quintero – Fantasía Nocturna | Latin American | Latin | https://www.youtube.com/watch?v=RpkzQl7qY3Q | b+o | 0 | 5 |
| r935 | lis-la-tipica-ra7-adonay | La Tipica Ra7 – Adonay | Colombian | Cumbia | https://www.youtube.com/watch?v=cHjLtJ4TsL8 | b+o | 0 | 5 |
| r936 | lis-nelson-henriquez-enganadora | Nelson Henriquez – Engañadora | Latin American | Latin | https://www.youtube.com/watch?v=hhrMXjasloA | b+o | 0 | 4 |
| r937 | lis-la-sonora-dinamita-se-me-perdio-la-cadenita | La Sonora Dinamita – Se Me Perdio La Cadenita | Colombian | Cumbia | https://www.youtube.com/watch?v=EjZna5PFSNI | b+o | 0 | 5 |
| r938 | lis-los-warahuaco-el-pescador-de-baru | Los Warahuaco – El Pescador de Baru | Latin American | Latin | https://www.youtube.com/watch?v=tBEZg960RfA | b+o | 0 | 5 |
| r939 | lis-octavio-mesa-y-su-conjunto-la-pelea-con-el-diablo | Octavio Mesa y Su Conjunto – La Pelea Con el Diablo | Latin American | Latin | https://www.youtube.com/watch?v=mJ9KJCYtYZA | b+o | 0 | 5 |
| r940 | lis-los-angeles-azules-entrega-de-amor | Los Ángeles Azules – Entrega De Amor | Mexican (cumbia) | Cumbia | https://www.youtube.com/watch?v=JOwobO_y7R0 | b+o | 0 | 5 |
| r941 | lis-joe-arroyo-en-barranquilla-me-quedo | Joe Arroyo – En Barranquilla Me Quedo | Colombian | Salsa | https://www.youtube.com/watch?v=sS4Idr4y6DY | b+o | 0 | 5 |
| r942 | lis-carlos-vives-la-gota-fria | Carlos Vives – La Gota Fria | Colombian | Vallenato | https://www.youtube.com/watch?v=cMn3ortVBeE | b+o | 0 | 5 |
| r943 | lis-marco-antonio-solis-mas-que-tu-amigo | Marco Antonio Solís – Más Que Tu Amigo | Mexican | Balada / Grupero | https://www.youtube.com/watch?v=SpjKusfs9CE | b+o | 0 | 5 |
| r944 | lis-edgar-leandro-pagaras | Edgar Leandro – Pagarás | Latin American | Latin | https://www.youtube.com/watch?v=wgWFvZKCsoQ | b+o | 0 | 5 |
| r945 | lis-el-combo-de-las-estrellas-en-silencio-te-amare | El Combo De Las Estrellas – En Silencio Te Amaré | Mexican | Cumbia | https://www.youtube.com/watch?v=CfLDUy2Eui0 | b+o | 0 | 5 |
| r946 | lis-afrosound-mar-de-emociones | Afrosound – Mar de Emociones | Latin American | Latin | https://www.youtube.com/watch?v=gKyl4g_f3bA | b+o | 0 | 5 |
| r947 | lis-los-8-de-colombia-por-cuanto-me-lo-da | Los 8 De Colombia – Por Cuanto Me Lo Da | Latin American | Latin | https://www.youtube.com/watch?v=E1SlL7fANR0 | b+o | 0 | 5 |
| r948 | lis-julio-jaramillo-rondando-tu-esquina | Julio Jaramillo – Rondando tu esquina | Latin American | Latin | https://www.youtube.com/watch?v=FhRnO_cKd9I | b+o | 0 | 5 |
| r949 | lis-a-mover-la-colita-cumbias-muneca-esquiva | A Mover La Colita Cumbias – Muñeca Esquiva | Mexican | Cumbia | https://www.youtube.com/watch?v=uhFUSpRMz7c | b+o | 0 | 5 |
| r950 | lis-el-combo-de-las-estrellas-no-me-falles-corazon | El Combo De Las Estrellas – No Me Falles Corazon | Mexican | Cumbia | https://www.youtube.com/watch?v=K2lygembdqA | b+o | 0 | 5 |
| r951 | lis-la-tipica-ra7-vagabundo-soy | La Tipica Ra7 – Vagabundo Soy | Colombian | Cumbia | https://www.youtube.com/watch?v=qXN2pERmblA | b+o | 0 | 5 |
| r952 | lis-bad-bunny-party | Bad Bunny, Rauw Alejandro – Party | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=ZuJbaB27LzY | b+o | 0 | 5 |
| r953 | lis-christian-nodal-la-intencion | Christian Nodal – La Intención | Mexican | Mariachi / Regional Mexicano | https://www.youtube.com/watch?v=-4Jc_wSdsSg | n | 0 | 5 |
| r954 | lis-brray-corazon-roto-remix | Brray – Corazón Roto (Remix) | Latin American | Latin | https://www.youtube.com/watch?v=-eFUNYtFtsg | n | 0 | 5 |
| r955 | lis-j-balvin-safari-feat-pharrell-williams-bia-sky | J Balvin – Safari (feat. Pharrell Williams, BIA & Sky) | Colombian | Reggaetón | https://www.youtube.com/watch?v=0izBPiNaNtI | n | 0 | 5 |
| r956 | lis-fuerza-regida-crazyz | Fuerza Regida – CRAZYZ | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=0qofKeGA3TQ | n | 0 | 5 |
| r957 | lis-eslabon-armado-ella-baila-sola-peso-pluma | Eslabon Armado – Ella Baila Sola (Peso Pluma) | Mexican-American | Sierreño | https://www.youtube.com/watch?v=1TVyEcR5pcw | n | 0 | 5 |
| r958 | lis-fuerza-regida-brillarosa | Fuerza Regida – Brillarosa | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=1YMim23cSbY | n | 0 | 5 |
| r959 | lis-brray-corazon-roto-pt-3-feat-jhayco-ryan-castro | Brray, Anuel AA & Chencho Corleone – Corazón Roto, Pt. 3 (feat. Jhayco & Ryan Castro) | Puerto Rican | Reggaetón / Trap Latino | https://www.youtube.com/watch?v=2yy36dsAUXQ | n | 0 | 5 |
| r960 | lis-kali-uchis-no-hay-ley-parte-2 | Kali Uchis & Rauw Alejandro – No Hay Ley Parte 2 | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=6qN8pXqVHTo | n | 0 | 5 |
| r961 | lis-josean-log-chachacha | Jósean Log – Chachachá | Puerto Rican | Latin Indie / Folk | https://www.youtube.com/watch?v=DRcBwJJdUDc | n | 0 | 5 |
| r962 | lis-romeo-santos-la-diabla | Romeo Santos – La Diabla | Dominican | Bachata | https://www.youtube.com/watch?v=DyckxNxAUug | n | 0 | 5 |
| r963 | lis-ivan-cornejo-la-ultima-vez-deluxe | Ivan Cornejo – La Última Vez (Deluxe) | Mexican-American | Sierreño / Sad Boyz | https://www.youtube.com/watch?v=Eqp2KV6d5DY | n | 0 | 5 |
| r964 | lis-los-del-limit-amor-fugaz | Los Del Limit – Amor Fugaz | Latin American | Latin | https://www.youtube.com/watch?v=GC4Ew9N5aCk | n | 0 | 5 |
| r965 | lis-la-guardia-cuando-brille-el-sol | La Guardia – Cuando Brille el Sol | Spain | Spanish Pop Rock | https://www.youtube.com/watch?v=KpRSHK9Zj5c | n | 0 | 5 |
| r966 | lis-peso-pluma-la-people-ii | Peso Pluma – LA PEOPLE II | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=LSEctevR0Ls | n | 0 | 5 |
| r967 | lis-serge-seguro-te-pierdo | Serge & KID FLEX – Seguro Te Pierdo | Latin American | Latin | https://www.youtube.com/watch?v=PijtKKDElFw | n | 0 | 5 |
| r968 | lis-peso-pluma-por-las-noches-remix | Peso Pluma – Por las Noches (Remix) | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=Q0kw8d7Ji3I | n | 0 | 5 |
| r969 | lis-depresion-sonora-hasta-que-llegue-la-muerte | Depresión Sonora – Hasta Que Llegue la Muerte | Spain | Post-Punk / Darkwave | https://www.youtube.com/watch?v=RPFY7nrC-JA | n | 0 | 5 |
| r970 | lis-rauw-alejandro-diluvio | Rauw Alejandro – DILUVIO | Puerto Rican | Reggaetón | https://www.youtube.com/watch?v=TCCpYERZBGY | n | 0 | 5 |
| r971 | lis-kali-uchis-la-luna-enamorada | Kali Uchis – la luna enamorada | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=UZu-7ni-ric | n | 0 | 5 |
| r972 | lis-depresion-sonora-dime-que-me-odias | Depresión Sonora – Dime Que Me Odias | Spain | Post-Punk / Darkwave | https://www.youtube.com/watch?v=VQa2NJ7VR7M | n | 0 | 5 |
| r973 | lis-taichu-noche-de-sateo | TAICHU – NOCHE DE SATEO | Latin American | Latin | https://www.youtube.com/watch?v=YQWDnB5gzoE | n | 0 | 5 |
| r974 | lis-virlan-garcia-en-donde-esta-tu-amor | Virlan Garcia – En Donde Esta Tu Amor | Mexican | Sierreño | https://www.youtube.com/watch?v=Zj5cyYApfLo | n | 0 | 5 |
| r975 | lis-kali-uchis-nuestro-planeta-feat-reykon | Kali Uchis – Nuestro Planeta (feat. Reykon) | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=aXP9mHiROXc | n | 0 | 5 |
| r976 | lis-becky-g-sin-pijama | Becky G & NATTI NATASHA – Sin Pijama | Mexican-American | Reggaetón | https://www.youtube.com/watch?v=awxH9kkROlQ | n | 0 | 5 |
| r977 | lis-doble-one-flow-letal-mi-kryptonita | Doble ONE Flow Letal – Mi Kryptonita | Latin American | Latin | https://www.youtube.com/watch?v=dL9eXS3aiVA | n | 0 | 5 |
| r978 | lis-fuerza-regida-harley-quinn | Fuerza Regida – HARLEY QUINN | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=dv70-lv8ifE | n | 0 | 5 |
| r979 | lis-depresion-sonora-generacion-perdida-diversion-prohibida | Depresión Sonora – Generación Perdida, Diversión Prohibida | Spain | Post-Punk / Darkwave | https://www.youtube.com/watch?v=iXyWWjx6-i4 | n | 0 | 5 |
| r980 | lis-kali-uchis-fue-mejor | Kali Uchis – fue mejor | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=jeouaERkWj4 | n | 0 | 5 |
| r981 | lis-eslabon-armado-jugaste-y-sufri-feat-dannylux | Eslabon Armado – Jugaste y Sufrí (feat. DannyLux) | Mexican-American | Sierreño | https://www.youtube.com/watch?v=jfMboau-Kzs | n | 0 | 5 |
| r982 | lis-the-marias-basta-ya | The Marías – Basta Ya | Latin American | Dream Pop / Indie | https://www.youtube.com/watch?v=kPb7qcwwHSk | n | 0 | 5 |
| r983 | lis-kali-uchis-labios-mordidos | Kali Uchis – Labios Mordidos | Colombian-American | Latin R&B / Alt-pop | https://www.youtube.com/watch?v=peUjZ3n18Uk | n | 0 | 5 |
| r984 | lis-fuerza-regida-sabor-fresa | Fuerza Regida – SABOR FRESA | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=rP5PXi_mX8E | n | 0 | 5 |
| r985 | lis-fuerza-regida-excesos | Fuerza Regida – EXCESOS | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=sVjHj0izNBk | n | 0 | 5 |
| r986 | lis-natanael-cano-amor-tumbado | Natanael Cano – Amor Tumbado | Mexican | Corridos Tumbados | https://www.youtube.com/watch?v=vyk81K1lhpk | n | 0 | 5 |
| r987 | lis-la-maquinaria-nortena-eres-ese-algo | La Maquinaria Norteña – Eres Ese Algo | Mexican | Norteño | https://www.youtube.com/watch?v=zKrHnjbuR2o | n | 0 | 5 |
| r988 | lis-jr-torres-un-suspiro | Jr Torres – Un Suspiró | Latin American | Latin | https://www.youtube.com/watch?v=Ef1g28xnE_0 | n | 0 | 5 |

### Skipped library tracks without verified lyrics

- maye – La Máquina (`lnKG0oiG5jA`)
- maye – Versión de Mí (`rEJRoK_TY10`)
- maye – Ángel (`Uvdo3pAcbsw`)
- Coso – Tu Compañía (`PqN8IN8TMC8`)
- Laura Itandehui – Solo La Noche (`v-Mr0XAFx2w`)
- Chema Bello – Trigo y corazones (`kSOTExUXYk0`)
- Rodolfo Aicardi, La Tipica RA7 – Soledad en la Playa (`eupNJ6hUDjg`)
- Sonora Tropicana – Las Manitas (`C5nelgXRJ8Q`)
- Charly Aicardi, La Típica Ra7 – La Chica del Metro (`ahV0CmG_EOM`)
- La Trombanda De Chick – Chico Vacilón (`XKPse4wXHpY`)
- Henry Parra – EL MECHONCITO 2026 (feat. DE COLOMBIA LA TIPICA RA 7) (`C3wLZvGKsrY`)
- Rodolfo Su Tipica – El Tizon (`obQaBeCQ_iQ`)
- Rodolfo Su Tipica – La Cerveza (`WYBiueg8RHM`)
- Lorena Herrera – Ámame (`BsHfG08prt4`)
- Lorena Herrera – ¿Qué Culpa Tengo Yo? (`3kPoltI0sx0`)
- Lorena Herrera – Eres Mi Todo (`ejHBxIrnPVE`)
- Lorena Herrera – Déjame (`L308yQoWESQ`)
- Vagon Chicano – Si Me Quedo Contigo (`ypQdqxGISUo`)
- Carino de Javier Lui – Ya se me Olvido (`2dPIcvJYm5U`)
- Conjunto Agua Azul – Solo Como Amiga (`g-4pzDqBcvY`)
- Verónica Castro – Yo Quisiera Señor Locutor (`Nz-ynpBCHO0`)
- Andariego – Vuelva Amor (`tLQxKFF-2MQ`)
- Laura León – Un Poquito De Amor (`EtJvFEZzW0Y`)
- Zayda y los Culpables – Te Acuso (`JSPlzKmnb34`)
- Oasis – Dos Copas De Shampan (`0nEF8wJqqjQ`)
- Rocio Banquells – La Pollera Colorada (`IohkSnbytdw`)
- Las Hermanas Vazquez Py – La Trampa (`TTVmenk8XVc`)
- EnergiaPositivaConAmor – Antes muerta que sencilla (`Be0219sCCbY`)
- Heidy Ocampos – Tenemos Algo en Comun (`eawR-wC5BlQ`)
- JORGE CEA – COMO UN TATTOO (`5IJPROJEuZE`)
- Las Hermanas Vazquez Py – Sueño Contigo (`K_iJsbpO_lQ`)
- Flor y Amor Joven – Millones De Estrellas (`_FmkQ6gs_8g`)
- LSound – No Es Mi Culpa (La Respuesta) (`tMZja-03JCU`)
- Valeria Monteluz – Vive el Momento (`kmTc2AZbibU`)
- Las Hermanas Vazquez Py – La Ventanita (`S0vRcJyGjQg`)
- Carmen Trujillo – Soy unica (`ITLAyqeIPZE`)
- Las Hermanas Vazquez Py – Te Quiero Mucho (`yrSJB--DCbw`)
- EnergiaPositivaConAmor – Viviras dentro de mi (`hKzcTHm_7pI`)
- Cumbia Sonidera – Cumbia en el Tayrona(Cumbia Sonidera) (`e0VBWE_Xuy0`)
- éxitos y más éxitos, ewuars soun – Llorando Se Fue (Cover) (`GJhoGRImzDY`)
- Tu Chica Romantica De La Kumbia – Mi Cumbia Eres Tu (`mqvfV3v9K0Y`)
- Isaveli Laina – No Te Creas Tan Importante (Version Tropical) (`7mLdFdGNxYk`)
- Heidy Ocampos – Tómame o Déjame (`45VpMFx3d0s`)
- Hermanas Vazquez – Si Una vez (`Oq7P3QsuLMI`)
- Las Hermanas Vazquez Py, Derlis Vazquez, Clara Vazquez, Micaela Vazquez – La Pipiripau (`g33JQAiEzkE`)
- Heidy Ocampos, Katherine Ocampos – Para Qué Quiero un Corazón (`gXf8VPo8sw8`)
- Las Hermanas Vazquez Py, Derlis Vazquez, Clara Vazquez, Micaela Vazquez – El Moñito Azul (`QPIAeIQ3ko0`)
- Yaquelin Oliver – Ya no te extraño (`UBEWwvnaLOA`)
- Las Hermanas Vazquez Py – Corazon Adolorido (`K4rb9Hg4-g4`)
- Hermanas Vazquez – Ven (`IpjNp6RuwDw`)
- Las Hermanas Vazquez Py – Hoja en Blanco (`MmgFhK2YDjs`)
- El Quitin Producciónes – Cumbia De La Bahia(Cumbia Sonidera) (`cYdJNtMnCaU`)
- Las Hermanas Vazquez Py, Derlis Vazquez, Clara Vazquez, Micaela Vazquez – La Fuerza del Engaño (`AcoKIHxvOZI`)
- Chanclybass – Que Vuelvas (GF Bass Cover) (`0WeWRujbNXY`)
- Refugio de Amor – Ya Olvidé (feat. La Retrocumbia) (`VLadLWyTrXM`)
- Mily Britez – Todo el Mundo Menos a Mi (`mOjYTplWR0g`)
- La Tipica Ra7 – Ocho Días (`tHAtrmax4sA`)
- La Tipica Ra7 – La Fiesta De Mi Pueblo (`oufJbilJSx0`)
- La Tipica Ra7 – El Preso (`VHtkqkqjJVQ`)
- La Tipica Ra7 – Cómo Voy A Olvidarte (`GI2Rj1IUL80`)
- La Tipica Ra7 – El Son De Un Licor (`qM5y1jBPONs`)
- Manuel Cervantes y Su Sonora – El Solitario (`-5v3iW-TAjE`)
- La Tipica Ra7 – A Mover La Colita (`0Vk1_bIDAAE`)
- Cabra – Me voy, Me fui (Capitulo 2) (`fQWCep-i35I`)
