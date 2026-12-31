# Verification report: Spanish Bot's 100 channels and 50 songs (commit 0786463)

Checked Dec 31, 2026 by Open Source Intelligence, read-only. Only failures are listed.

How each item was checked: the channel's /about page loaded live and its YouTube country field was read; the latest upload date came from yt-dlp on the channel's Videos tab; every song was checked through YouTube oEmbed; chart claims were matched against this week's kworb.net Spotify weekly pages (MX, CO, AR, ES, CL, PE, US, Global) and Billboard Hot Latin Songs. YouTube's family-safe flag was set on all 100 channels, and none is aimed at children.

## Passed

- All 100 channel links and all 50 song links are live.
- 49 of 50 chart claims match a live chart.

## 1. US or Puerto Rico based channels (8, YouTube country field)

- Pautips (YouTube): United States. https://www.youtube.com/@Pautips
- El Pitazo (YouTube): United States. https://www.youtube.com/@ElPitazo
- Chente Ydrach (YouTube): Puerto Rico. https://www.youtube.com/@ChenteYdrach
- MoluscoTV (YouTube): Puerto Rico. https://www.youtube.com/@MoluscoTV
- Jay Fonseca (YouTube): Puerto Rico. https://www.youtube.com/@JayFonsecapr
- Alofokeradioshow (YouTube): United States. https://www.youtube.com/@Alofokeradioshow
- Cubanos por el Mundo (YouTube): United States. https://www.youtube.com/@Cubanosporelmundo
- ALAIN PAPARAZZI CUBANO (YouTube): United States. https://www.youtube.com/@ALAINPAPARAZZICUBANO

## 2. Channel country not a Spanish-speaking country (1)

- VisualPolitik (YouTube): YouTube lists Estonia. The content is Spanish-language, so keep it or drop it on purpose. https://www.youtube.com/@VisualPolitik

## 3. Inactive channels, no upload since July 2026 (13)

- HolaSoyGerman. (YouTube): latest upload 2016-11-20. https://www.youtube.com/@HolaSoyGerman
- AuronPlay (YouTube): latest upload 2020-11-09. https://www.youtube.com/@AuronPlay
- Yuya (YouTube): latest upload 2021-12-24. https://www.youtube.com/@Yuya
- Werever2morro (YouTube): latest upload 2022-08-10. https://www.youtube.com/@werevertumorro
- Kimberly Loaiza (YouTube): latest upload 2023-12-18. https://www.youtube.com/@KimberlyLoaiza
- Jaime Altozano (YouTube): latest upload 2024-01-28. https://www.youtube.com/@JaimeAltozano
- Juanpa Zurita (YouTube): latest upload 2024-04-05. https://www.youtube.com/@juanpazurita
- DataEspresso (YouTube): latest upload 2025-11-04. https://www.youtube.com/@DataEspresso
- Campechaneando (YouTube): latest upload 2026-02-24. https://www.youtube.com/@Campechaneando
- urugoddos (YouTube): latest upload 2026-03-18. https://www.youtube.com/@urugoddos
- Ari Gameplays (YouTube): latest upload 2026-04-17. https://www.youtube.com/@arigameplays
- ATB (YouTube): latest upload 2026-04-30. https://www.youtube.com/@atb
- Edo Caroe (YouTube): latest upload 2026-06-08. https://www.youtube.com/@EdoCaroe

## 4. Unverified

These channels have no country set on YouTube, so I couldn't confirm the country claim from YouTube. That doesn't mean they failed:

- Werever2morro (YouTube). https://www.youtube.com/@werevertumorro
- Yuya (YouTube). https://www.youtube.com/@Yuya
- LosPolinesios (YouTube). https://www.youtube.com/@LosPolinesios
- Escorpión Dorado el Chido (YouTube). https://www.youtube.com/@escorpiondorado
- LUZU TV (YouTube). https://www.youtube.com/@luzutv
- elrubiusOMG (YouTube). https://www.youtube.com/@elrubiusOMG
- VEGETTA777 (YouTube). https://www.youtube.com/@vegetta777
- Jaime Altozano (YouTube). https://www.youtube.com/@JaimeAltozano
- Capricornio TV (YouTube). https://www.youtube.com/@CapricornioTV
- CiberCuba (YouTube). https://www.youtube.com/@CiberCuba
- enchufetv (YouTube). https://www.youtube.com/@enchufetv
- ATB (YouTube). https://www.youtube.com/@atb

yt-dlp couldn't read the latest upload date for these, so activity is unverified:

- LosPolinesios (YouTube). https://www.youtube.com/@LosPolinesios
- Penitencia (YouTube). https://www.youtube.com/@Penitencia_mx
- elrubiusOMG (YouTube). https://www.youtube.com/@elrubiusOMG
- CdeCiencia (YouTube). https://www.youtube.com/@CdeCiencia
- El diario de Curwen (YouTube). https://www.youtube.com/@curwen
- Capricornio TV (YouTube). https://www.youtube.com/@CapricornioTV

## 5. Chart claim not found (1)

- Clave Especial – SIETE: tagged 'Spotify Mexico #11 (new entry)', but the title isn't on this week's kworb Spotify Mexico weekly or on Billboard Hot Latin. Re-source it or retag it.
