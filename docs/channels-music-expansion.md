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
