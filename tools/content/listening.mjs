// Real external listening content. [level, type, title, creator, url, why, mexican, resourceId?]
// Every URL is checked by tools/verify-links.mjs (results in tools/content/link-check.json); dead links are dropped at build time.
// YouTube video ids were taken from YouTube search results and confirmed with YouTube oEmbed (title + channel).
export const external = [
  // ---- A0 ----
  ['A0', 'youtube-channel', 'Dreaming Spanish', 'Dreaming Spanish', 'https://www.youtube.com/@DreamingSpanish', 'Comprehensible input from zero: Superbeginner videos use drawings and gestures, no English.', false, 'r67'],
  ['A0', 'youtube-video', 'How to ask for the time', 'Dreaming Spanish', 'https://www.youtube.com/watch?v=8ADe6F-HaDE', 'Short beginner video on telling time; pairs with unit 0-3.', false],
  ['A0', 'website', 'Dreaming Spanish (graded video library)', 'Dreaming Spanish', 'https://www.dreamingspanish.com/', 'Filter videos by level and track hours of listening.', false, 'r67'],
  ['A0', 'youtube-channel', 'Rockalingua', 'Rockalingua', 'https://www.youtube.com/@Rockalingua', 'Children’s songs for the alphabet, numbers, colors and days.', false, 'r1'],
  ['A0', 'song', 'Los días de la semana', 'Rockalingua', 'https://www.youtube.com/watch?v=es9L2df7mK8', 'Days of the week song; sing along after unit 0-3.', false],
  ['A0', 'youtube-channel', 'Spanish Playground', 'Spanish Playground', 'https://www.youtube.com/@SpanishPlayground', 'Slow songs for kids: greetings, numbers, days of the week.', false, 'r2'],
  ['A0', 'youtube-video', 'Learn ALL the Basics in Spanish: Spanish Level 1', 'Butterfly Spanish', 'https://www.youtube.com/watch?v=ylKWkYVNzuk', 'A Mexican teacher explains first words and sounds slowly.', true],
  ['A0', 'youtube-video', 'Asking and answering How are you? (Coffee Break Spanish S1E01)', 'Coffee Break Spanish', 'https://www.youtube.com/watch?v=GoeCgKsKA1k', 'Episode 1 of the classic beginner course; greetings in slow, explained Spanish.', false],
  // ---- A1 ----
  ['A1', 'podcast', 'Coffee Break Spanish', 'Coffee Break Languages', 'https://podcasts.apple.com/us/podcast/coffee-break-spanish/id201598403', 'Structured beginner lessons with a teacher and a learner.', false, 'r21'],
  ['A1', 'youtube-channel', 'Butterfly Spanish', 'Ana (Butterfly Spanish)', 'https://www.youtube.com/@ButterflySpanish', 'Clear lessons from a Mexican teacher; good pronunciation model.', true, 'r68'],
  ['A1', 'youtube-video', '12 sentences to introduce yourself in Spanish', 'Butterfly Spanish', 'https://www.youtube.com/watch?v=5fJm-0XI1FQ', 'Matches unit 0-2 and 1-2: name, origin, job.', true],
  ['A1', 'youtube-video', 'Things you see in Mexico City streets (Super Easy Spanish 8)', 'Easy Languages', 'https://www.youtube.com/watch?v=bN6udn4saqk', 'Very slow street vocabulary filmed in Mexico City, with subtitles.', true],
  ['A1', 'youtube-video', '50+ Simple Phrases for Your First Spanish Conversation (Super Easy Spanish 90)', 'Easy Spanish', 'https://www.youtube.com/watch?v=BJr-6o-eYLc', 'Real Mexican speakers say first-conversation phrases slowly.', true],
  ['A1', 'youtube-channel', 'Spanish With Paul', 'Paul', 'https://www.youtube.com/@SpanishWithPaul', 'Patient grammar explanations in English for absolute beginners.', false, 'r69'],
  ['A1', 'podcast', 'Dreaming Spanish Podcast: Chats in Beginner Spanish', 'Dreaming Spanish', 'https://podcasts.apple.com/us/podcast/dreaming-spanish-podcast-chats-in-beginner-spanish/id1776743104', 'Slow conversations for learners; audio only.', false, 'r25'],
  ['A1', 'podcast', 'Simple Stories in Spanish', 'Small Town Spanish Teacher', 'https://podcasts.apple.com/us/podcast/simple-stories-in-spanish/id1497441201', 'Short stories told slowly with repetition.', false, 'r26'],
  ['A1', 'podcast', 'Notes in Spanish Inspired Beginners', 'Ben Curtis & Marina Díez', 'https://podcasts.apple.com/us/podcast/learn-spanish-notes-in-spanish-inspired-beginners/id257441540', 'Natural beginner dialogues (Spain accent; good contrast listening).', false, 'r22'],
  // ---- A2 ----
  ['A2', 'youtube-channel', 'Easy Spanish', 'Easy Spanish', 'https://www.youtube.com/@EasySpanish', 'Street interviews, mostly in Mexico, with Spanish and English subtitles.', true, 'r72'],
  ['A2', 'youtube-video', 'What Do Mexicans Have for Breakfast? (Easy Spanish 383)', 'Easy Spanish', 'https://www.youtube.com/watch?v=LyjV6FSRcgQ', 'Food vocabulary from real people in Mexico.', true],
  ['A2', 'youtube-channel', 'Español con Juan', 'Juan', 'https://www.youtube.com/@espanolconjuan', 'Funny stories and explanations entirely in clear Spanish (Spain).', false, 'r70'],
  ['A2', 'youtube-video', 'Una situación muy incómoda (Learn Spanish with Stories)', 'Español con Juan', 'https://www.youtube.com/watch?v=XIdhKE0zKW4', 'A story told slowly with lots of repetition and gestures.', false],
  ['A2', 'youtube-channel', 'Hola Spanish', 'Brenda Romaniello', 'https://www.youtube.com/@holaspanish', 'Short lessons on everyday Latin American Spanish.', false, 'r71'],
  ['A2', 'youtube-channel', 'Spring Spanish', 'Spring Spanish', 'https://www.youtube.com/@Springspanish', 'Mexican hosts, conversation and grammar for beginners.', true, 'r79'],
  ['A2', 'podcast', 'Learn Spanish and Go', 'Spanish and Go', 'https://podcasts.apple.com/us/podcast/learn-spanish-and-go/id1510277822', 'A couple living in Mexico; slow conversations on culture and travel.', true, 'r31'],
  ['A2', 'podcast', 'How to Spanish Podcast', 'How to Spanish', 'https://podcasts.apple.com/us/podcast/how-to-spanish-podcast/id1458420685', 'Two Mexican hosts speak slowly about everyday topics.', true, 'r32'],
  ['A2', 'podcast', 'Unlimited Spanish', 'Òscar Pellus', 'https://podcasts.apple.com/us/podcast/unlimited-spanish-podcast-with-oscar/id1060671460', 'Stories and question-answer listening practice (Spain).', false, 'r30'],
  ['A2', 'youtube-channel', 'Why Not Spanish?', 'Why Not Spanish', 'https://www.youtube.com/@WhyNotSpanish', 'Mexican-American couple; Mexican slang and culture explained.', true, 'r77'],
  ['A2', 'song', '¡Corre! (Video Oficial)', 'Jesse & Joy', 'https://www.youtube.com/watch?v=P2hM9CLAMu4', 'Tú commands; clear Mexican pop vocals.', true, 'r4'],
  ['A2', 'song', 'Eres (Video Oficial)', 'Café Tacvba', 'https://www.youtube.com/watch?v=98Akpf1ph2o', 'Repetitive lyrics built on eres (you are).', true, 'r6'],
  ['A2', 'song', 'Como La Flor', 'Selena y Los Dinos', 'https://www.youtube.com/watch?v=JsUt2jsLM1k', 'Clear vocals; Tejano classic; comparisons with como.', true, 'r5'],
  ['A2', 'song', 'Recuérdame (Arrullo), from Coco', 'Gael García Bernal, Lucy Hernández', 'https://www.youtube.com/watch?v=rSWj__OmHis', 'Slow lullaby with lyrics on screen; commands and the future.', true],
  ['A2', 'website', 'LyricsTraining', 'LyricsTraining', 'https://lyricstraining.com/', 'Fill-in-the-blank lyric games while the song plays.', false, 'r3'],
  // ---- B1 ----
  ['B1', 'podcast', 'Duolingo Spanish Podcast', 'Duolingo', 'https://podcasts.apple.com/us/podcast/duolingo-spanish-podcast/id1317493077', 'True stories in slow Spanish with English narration.', false, 'r29'],
  ['B1', 'podcast', 'News in Slow Spanish Latino', 'Linguistica 360', 'https://podcasts.apple.com/us/podcast/news-in-slow-spanish-latino-intermediate/id663939885', 'Weekly news read slowly in Latin American Spanish.', false, 'r36'],
  ['B1', 'podcast', 'Intermediate Spanish Podcast (Español Intermedio)', 'Spanish Language Coach', 'https://podcasts.apple.com/us/podcast/intermediate-spanish-podcast-espa%C3%B1ol-intermedio/id1479285354', 'Clear monologues on everyday topics.', false, 'r37'],
  ['B1', 'podcast', 'Notes in Spanish Intermediate', 'Notes in Spanish', 'https://podcasts.apple.com/us/podcast/notes-in-spanish-intermediate/id189219027', 'Real conversations at natural pace (Spain).', false, 'r23'],
  ['B1', 'youtube-video', 'What Mexicans Like and Dislike About Mexico City (Easy Spanish 145)', 'Easy Spanish', 'https://www.youtube.com/watch?v=zyLoe3k_LaI', 'Opinions at natural speed with subtitles.', true],
  ['B1', 'youtube-channel', 'Mextalki: Learn Mexican Spanish', 'Mextalki', 'https://www.youtube.com/@Mextalki', 'Mexican expressions and slang explained by native speakers.', true, 'r76'],
  ['B1', 'podcast', 'Cheleando con Mextalki', 'Diego M. & Efra P.', 'https://podcasts.apple.com/us/podcast/cheleando-con-mextalki/id1537726215', 'Casual Mexican conversation over a beer.', true, 'r33'],
  ['B1', 'podcast', 'Doorway to Mexico', 'Doorway to Mexico', 'https://podcasts.apple.com/us/podcast/doorway-to-mexico-learn-spanish-with-intermediate/id1183404610', 'Intermediate Mexican Spanish stories and culture.', true, 'r34'],
  ['B1', 'song', 'Hasta la Raíz', 'Natalia Lafourcade', 'https://www.youtube.com/watch?v=IKmPci5VXz0', 'Poetic but clear Mexican pop; preterite and present.', true, 'r13'],
  ['B1', 'song', 'Me Voy', 'Julieta Venegas', 'https://www.youtube.com/watch?v=y8rBC6GCUjg', 'Simple sentences about leaving; ir and reflexives.', true, 'r9'],
  ['B1', 'song', 'Cómo Te Voy a Olvidar (Video Oficial)', 'Los Ángeles Azules', 'https://www.youtube.com/watch?v=nxXvOEPsE0s', 'Mexican cumbia; ir a + infinitive.', true, 'r15'],
  ['B1', 'song', 'Rayando el Sol (Video Oficial)', 'Maná', 'https://www.youtube.com/watch?v=8lbsQyMhMT8', 'Classic Mexican rock ballad with clear diction.', true, 'r8'],
  ['B1', 'song', 'Volver, Volver (En Vivo)', 'Vicente Fernández', 'https://www.youtube.com/watch?v=gZVKe_0n7tg', 'Ranchera everyone in Mexico knows; sing along.', true, 'r12'],
  ['B1', 'song', 'La Camisa Negra', 'Juanes', 'https://www.youtube.com/watch?v=kRt2sRyup6A', 'Catchy Colombian pop; clear vowels.', false, 'r7'],
  ['B1', 'song', 'Gracias a la Vida', 'Mercedes Sosa', 'https://www.youtube.com/watch?v=6LL6NsBvhlI', 'Slow, clear folk song (Argentina); vocabulary of senses.', false, 'r20'],
  ['B1', 'show', 'El Chavo del Ocho', 'Roberto Gómez Bolaños', 'https://en.wikipedia.org/wiki/El_Chavo_del_Ocho', 'Classic Mexican sitcom with simple, repetitive dialogue.', true, 'r83'],
  ['B1', 'film', 'Coco (2017)', 'Pixar', 'https://en.wikipedia.org/wiki/Coco_(2017_film)', 'Watch the Latin American Spanish dub; family vocabulary.', true, 'r82'],
  ['B1', 'film', 'No se aceptan devoluciones (Instructions Not Included)', 'Eugenio Derbez', 'https://en.wikipedia.org/wiki/Instructions_Not_Included', 'Mexican comedy with clear everyday dialogue.', true, 'r84'],
  // ---- B2 ----
  ['B2', 'youtube-channel', 'Luisito Comunica', 'Luisito Comunica', 'https://www.youtube.com/luisitocomunica', 'Hugely popular Mexican travel vlogger; fast, natural speech.', true, 'r80'],
  ['B2', 'youtube-channel', 'CuriosaMente', 'CuriosaMente', 'https://www.youtube.com/@CuriosaMente', 'Mexican science explainers with clear narration.', true, 'r81'],
  ['B2', 'youtube-channel', 'superholly', 'superholly', 'https://www.youtube.com/@Superholly', 'Mexican-American creator; Mexican slang and culture.', true, 'r78'],
  ['B2', 'youtube-channel', 'TheLanguageBro', 'TheLanguageBro', 'https://www.youtube.com/@TheLanguageBro', 'Comprehensible input across levels.', false, 'r75'],
  ['B2', 'podcast', 'No Hay Tos (Real Mexican Spanish)', 'Roberto Andrade & Héctor Libreros', 'https://podcasts.apple.com/us/podcast/no-hay-tos-real-mexican-spanish/id1360162037', 'Two Mexicans chatting at natural speed.', true, 'r35'],
  ['B2', 'podcast', 'Notes in Spanish Advanced', 'Notes in Spanish', 'https://podcasts.apple.com/us/podcast/notes-in-spanish-advanced/id112983123', 'Unscripted conversations (Spain).', false, 'r24'],
  ['B2', 'song', 'Amor Eterno (En el Palacio de Bellas Artes)', 'Juan Gabriel', 'https://www.youtube.com/watch?v=RgKqxLAhRKE', 'Iconic Mexican ballad; emotional vocabulary.', true, 'r17'],
  ['B2', 'show', 'Club de Cuervos', 'Gaz Alazraki', 'https://en.wikipedia.org/wiki/Club_de_Cuervos', 'Mexican comedy series about a soccer club; lots of slang.', true, 'r85'],
  ['B2', 'show', 'La casa de las flores', 'Manolo Caro', 'https://en.wikipedia.org/wiki/La_casa_de_las_flores', 'Mexican dark-comedy series; upper-class Mexico City speech.', true, 'r86'],
  ['B2', 'film', 'Nosotros los Nobles', 'Gary Alazraki', 'https://en.wikipedia.org/wiki/Nosotros_los_Nobles', 'Mexican comedy; contrasts social registers.', true, 'r88'],
  // ---- C1 ----
  ['C1', 'podcast', 'Radio Ambulante', 'NPR / Radio Ambulante Studios', 'https://podcasts.apple.com/us/podcast/radio-ambulante/id527614348', 'Long-form Latin American stories, many accents.', false, 'r38'],
  ['C1', 'website', 'Radio Ambulante (transcripts and Lupa app)', 'Radio Ambulante Studios', 'https://radioambulante.org/', 'Episode pages with full Spanish transcripts.', false],
  ['C1', 'podcast', 'El hilo', 'Radio Ambulante Studios', 'https://podcasts.apple.com/us/podcast/el-hilo/id1504713161', 'Weekly Latin American news analysis.', false, 'r39'],
  ['C1', 'podcast', 'Leyendas Legendarias', 'Sonoro', 'https://podcasts.apple.com/us/podcast/leyendas-legendarias/id1454073357', 'Mexican true-crime comedy; fast and very colloquial (contains crude language).', true, 'r40'],
  ['C1', 'podcast', 'Se Regalan Dudas', 'Dudas Media', 'https://podcasts.apple.com/us/podcast/se-regalan-dudas/id1416903369', 'Mexican hosts on life and relationships; natural speed.', true, 'r41'],
  ['C1', 'song', 'La Llorona', 'Chavela Vargas', 'https://www.youtube.com/watch?v=5yxYh1DbaPA', 'Traditional Mexican song; poetic, older language.', true, 'r19'],
  ['C1', 'film', 'Roma (2018)', 'Alfonso Cuarón', 'https://en.wikipedia.org/wiki/Roma_(2018_film)', 'Mexico City in the 1970s; natural dialogue with some Mixtec.', true, 'r87'],
  ['C1', 'youtube-channel', 'MILENIO', 'Milenio', 'https://www.youtube.com/@Milenio', 'Mexican TV news.', true, 'r62'],
  ['C1', 'website', 'BBC News Mundo', 'BBC', 'https://www.bbc.com/mundo', 'Neutral Latin American news writing and video.', false, 'r52'],
  ['C1', 'website', 'Coffee Break Spanish (course site)', 'Coffee Break Languages', 'https://coffeebreaklanguages.com/coffeebreakspanish/', 'Course home with lesson notes.', false],
  ['A2', 'website', 'Notes in Spanish (site)', 'Ben Curtis & Marina Díez', 'https://www.notesinspanish.com/', 'Worksheets and transcripts for the podcast.', false],
  ['B1', 'website', 'Duolingo Spanish Podcast (site)', 'Duolingo', 'https://podcast.duolingo.com/spanish', 'Episode pages with full transcripts.', false],
];

// Our own graded passages: one sentence pair per line, spoken by Dalia and Jorge.
export const passages = [
  { level: 'A0', stage: 0, titleEs: 'Hola, soy Simon', titleEn: 'Hi, I am Simon', sentences: [
    ['Hola.', 'Hello.'], ['Me llamo Simon.', 'My name is Simon.'], ['Soy de Estados Unidos.', 'I am from the United States.'], ['Hablo inglés.', 'I speak English.'], ['Hablo un poco de español.', 'I speak a little Spanish.'], ['Mucho gusto.', 'Nice to meet you.'] ] },
  { level: 'A1', stage: 1, titleEs: 'Mi casa', titleEn: 'My house', sentences: [
    ['Vivo en una casa pequeña.', 'I live in a small house.'], ['La casa tiene dos cuartos.', 'The house has two rooms.'], ['La cocina es grande y bonita.', 'The kitchen is big and pretty.'], ['Mi perro se llama Rocky.', 'My dog is called Rocky.'], ['Él está en el jardín.', 'He is in the garden.'], ['Me gusta mucho mi casa.', 'I like my house a lot.'] ] },
  { level: 'A1', stage: 1, titleEs: 'En el mercado', titleEn: 'At the market', sentences: [
    ['Hoy es sábado.', 'Today is Saturday.'], ['Voy al mercado con mi amiga.', 'I go to the market with my friend.'], ['Compramos fruta y verduras.', 'We buy fruit and vegetables.'], ['Las manzanas cuestan treinta pesos.', 'The apples cost thirty pesos.'], ['La señora es muy amable.', 'The lady is very kind.'], ['Después tomamos un café.', 'Afterwards we have a coffee.'], ['Es un buen día.', 'It is a good day.'] ] },
  { level: 'A2', stage: 2, titleEs: 'Mi fin de semana', titleEn: 'My weekend', sentences: [
    ['El sábado me levanté tarde.', 'On Saturday I got up late.'], ['Desayuné huevos con frijoles.', 'I had eggs with beans for breakfast.'], ['Por la tarde fui al parque con mi hermano.', 'In the afternoon I went to the park with my brother.'], ['Jugamos fútbol dos horas.', 'We played soccer for two hours.'], ['El domingo visité a mis abuelos.', 'On Sunday I visited my grandparents.'], ['Mi abuela cocinó mole.', 'My grandmother cooked mole.'], ['Me gustó mucho el fin de semana.', 'I really liked the weekend.'] ] },
  { level: 'B1', stage: 3, titleEs: 'Cuando era niño', titleEn: 'When I was a child', sentences: [
    ['Cuando era niño, vivía en un pueblo cerca del mar.', 'When I was a child, I lived in a town near the sea.'], ['Todos los días caminaba a la escuela con mis primos.', 'Every day I walked to school with my cousins.'], ['Los fines de semana mi papá nos llevaba a la playa.', 'On weekends my dad took us to the beach.'], ['Un día, mientras nadábamos, vimos un delfín.', 'One day, while we were swimming, we saw a dolphin.'], ['Nunca había visto uno tan cerca.', 'I had never seen one so close.'], ['Todavía recuerdo ese día con mucho cariño.', 'I still remember that day very fondly.'] ] },
  { level: 'B1', stage: 4, titleEs: 'Mis planes', titleEn: 'My plans', sentences: [
    ['El próximo año viajaré a México.', 'Next year I will travel to Mexico.'], ['Primero pasaré una semana en la Ciudad de México.', 'First I will spend a week in Mexico City.'], ['Después iré a Oaxaca para probar la comida.', 'Then I will go to Oaxaca to try the food.'], ['Me gustaría tomar clases de cocina.', 'I would like to take cooking classes.'], ['Si tengo tiempo, visitaré las playas de Yucatán.', 'If I have time, I will visit the beaches of Yucatán.'], ['Para entonces, espero hablar español con confianza.', 'By then, I hope to speak Spanish with confidence.'] ] },
];
