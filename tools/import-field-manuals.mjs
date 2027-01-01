#!/usr/bin/env node
// Idempotently imports approved US-government Spanish field manual content into data/.
// Re-runnable after git pull --rebase origin main to re-apply cleanly on top of concurrent edits.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = (f) => join(root, 'data', f);
const readJson = (f) => JSON.parse(readFileSync(dataPath(f), 'utf8'));
const writeJson = (f, obj) => writeFileSync(dataPath(f), JSON.stringify(obj, null, 2) + '\n');
const normEs = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]+/g, '').replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------------------
// 1. DLI Basic LSK (MX, CO, VE, June 2012) + DLI Medical LSK (MX, CO, VE, 2012)
//    Civilian wording only; commands & interrogation sections dropped.
// ---------------------------------------------------------------------------
const PHRASEBOOK_ADDITIONS = {
  greetings: [
    { id: 'pb-fm-gr-01', es: 'Bienvenidos, pasen por favor.', en: 'Welcome, please come in.', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'MX/VE: Bienvenido; CO: Bienvenidos (plural greeting).' },
    { id: 'pb-fm-gr-02', es: '¿Cómo está usted hoy?', en: 'How are you today? (formal)', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'MX: ¿Cómo está?; CO/VE: ¿Cómo está usted? Formal usted is standard with strangers.' },
    { id: 'pb-fm-gr-03', es: 'Mi nombre es Carlos, mucho gusto.', en: 'My name is Carlos, nice to meet you.', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (CO)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'CO kit uses Mi nombre es ___; MX/VE kits use Me llamo ___.' },
    { id: 'pb-fm-gr-04', es: 'Con permiso, ¿puedo pasar?', en: 'Excuse me, may I pass?', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'Polite everyday phrase across MX, CO, and VE when walking past someone.' },
    { id: 'pb-fm-gr-05', es: 'Disculpe, no entendí bien.', en: 'Excuse me, I did not understand well.', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'Civilian polite phrasing from Helpful Words & Phrases (MX/CO/VE).' },
    { id: 'pb-fm-gr-06', es: '¿De qué país es usted?', en: 'What country are you from?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['greetings', 'MX', 'CO', 'VE'], note: 'From Greetings & Introductions (MX/CO/VE).' },
  ],
  'cafe-restaurant': [
    { id: 'pb-fm-fd-01', es: '¿Este platillo es muy picoso?', en: 'Is this dish very spicy?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'MX: picoso; CO/VE: picante.' },
    { id: 'pb-fm-fd-02', es: 'Quisiera verduras frescas, por favor.', en: 'I would like fresh vegetables, please.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'MX: verduras; CO/VE: vegetales.' },
    { id: 'pb-fm-fd-03', es: '¿Tienen agua potable o embotellada?', en: 'Do you have drinking or bottled water?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'From Food & Sanitation section (MX/CO/VE).' },
    { id: 'pb-fm-fd-04', es: '¿Me puede traer una bebida fría?', en: 'Can you bring me a cold drink?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'MX/CO: bebida; VE kit also uses refresco for cold soft drinks.' },
    { id: 'pb-fm-fd-05', es: 'Me gustaría un tazón de sopa caliente.', en: 'I would like a bowl of hot soup.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'MX/CO: tazón; VE: plato hondo / plato.' },
    { id: 'pb-fm-fd-06', es: '¿La fruta ya está lavada?', en: 'Is the fruit already washed?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'Adapted from Food & Sanitation (MX/CO/VE).' },
    { id: 'pb-fm-fd-07', es: 'Quisiera pan, arroz y frijoles.', en: 'I would like bread, rice, and beans.', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'MX/CO: frijoles; VE: caraotas (black beans).' },
    { id: 'pb-fm-fd-08', es: 'Todo estuvo muy rico, gracias.', en: 'Everything was delicious, thank you.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['food', 'MX', 'CO', 'VE'], note: 'Common across MX, CO, and VE after a meal.' },
  ],
  directions: [
    { id: 'pb-fm-dr-01', es: 'Siga todo derecho hasta la esquina.', en: 'Go straight ahead to the corner.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX/CO: derecho; VE: recto.' },
    { id: 'pb-fm-dr-02', es: 'El pueblo está detrás del cerro.', en: 'The town is behind the hill.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX: cerro; CO/VE: colina. VE: pueblo; MX/CO kits also list aldea.' },
    { id: 'pb-fm-dr-03', es: '¿Esta carretera lleva al centro?', en: 'Does this road lead to downtown?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'CO/VE: carretera; MX kit also uses camino for smaller roads.' },
    { id: 'pb-fm-dr-04', es: 'La calle es muy angosta aquí.', en: 'The street is very narrow here.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX: angosto; CO/VE: estrecho.' },
    { id: 'pb-fm-dr-05', es: 'Está justo enfrente de la plaza.', en: 'It is right across from the square.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'From Locations & Directions (MX/CO/VE).' },
    { id: 'pb-fm-dr-06', es: '¿Qué tan lejos está la estación de autobuses?', en: 'How far is the bus station?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX: camión / autobús; CO: bus; VE: autobús / buseta.' },
    { id: 'pb-fm-dr-07', es: 'Doble a la derecha después del puente.', en: 'Turn right after the bridge.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX: doble / dé vuelta a la derecha; CO/VE: gire a la derecha.' },
    { id: 'pb-fm-dr-08', es: '¿El río es muy hondo por aquí?', en: 'Is the river very deep around here?', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['directions', 'MX', 'CO', 'VE'], note: 'MX: hondo; CO/VE: profundo.' },
  ],
  hotel: [
    { id: 'pb-fm-ht-01', es: '¿Tienen una habitación disponible para esta noche?', en: 'Do you have a room available for tonight?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'From Lodging section (MX/CO/VE). MX also uses cuarto.' },
    { id: 'pb-fm-ht-02', es: '¿Cuánto cuesta la habitación por noche?', en: 'How much does the room cost per night?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'From Lodging section (MX/CO/VE).' },
    { id: 'pb-fm-ht-03', es: '¿La habitación tiene agua caliente y aire acondicionado?', en: 'Does the room have hot water and air conditioning?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'From Lodging section (MX/CO/VE).' },
    { id: 'pb-fm-ht-04', es: '¿A qué hora hay que entregar la habitación?', en: 'What time is checkout?', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'Natural civilian phrasing from Lodging (MX/CO/VE).' },
    { id: 'pb-fm-ht-05', es: '¿Puedo ver el cuarto antes de decidir?', en: 'May I see the room before deciding?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'MX: cuarto; CO/VE: habitación.' },
    { id: 'pb-fm-ht-06', es: 'Necesito toallas limpias y una cobija extra.', en: 'I need clean towels and an extra blanket.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'MX/CO: cobija; VE: cobija / frazada.' },
    { id: 'pb-fm-ht-07', es: '¿El desayuno está incluido en el precio?', en: 'Is breakfast included in the price?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'From Lodging section (MX/CO/VE).' },
    { id: 'pb-fm-ht-08', es: '¿Tienen un lugar seguro para guardar el equipaje?', en: 'Do you have a safe place to store luggage?', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['hotel', 'MX', 'CO', 'VE'], note: 'From Lodging section (MX/CO/VE).' },
  ],
  'airport-travel': [
    { id: 'pb-fm-tr-01', es: 'Aquí está mi pasaporte y mi boleto.', en: 'Here is my passport and my ticket.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'MX: boleto; CO: tiquete / boleto; VE: pasaje / boleto.' },
    { id: 'pb-fm-tr-02', es: 'Vengo de turismo por dos semanas.', en: 'I am visiting as a tourist for two weeks.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'From Customs / Port of Entry (MX/CO/VE).' },
    { id: 'pb-fm-tr-03', es: 'No tengo nada que declarar en la aduana.', en: 'I have nothing to declare at customs.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'From Customs / Port of Entry (MX/CO/VE).' },
    { id: 'pb-fm-tr-04', es: '¿Dónde puedo recoger mis maletas?', en: 'Where can I pick up my suitcases?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'From Customs / Port of Entry (MX/CO/VE).' },
    { id: 'pb-fm-tr-05', es: '¿Dónde está la oficina de migración?', en: 'Where is the immigration office?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'MX/CO/VE: migración / inmigración.' },
    { id: 'pb-fm-tr-06', es: 'Mi maleta es de color café y mediana.', en: 'My suitcase is brown and medium-sized.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'MX: café; CO: café / chocolate; VE: marrón.' },
    { id: 'pb-fm-tr-07', es: '¿Dónde puedo cambiar dólares a moneda local?', en: 'Where can I exchange dollars for local currency?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'From Customs / Port of Entry (MX/CO/VE).' },
    { id: 'pb-fm-tr-08', es: 'Soy extranjero y necesito ayuda con este formulario.', en: 'I am a foreigner and I need help with this form.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['travel', 'MX', 'CO', 'VE'], note: 'MX/CO/VE: extranjero (from Descriptions & Customs).' },
  ],
  emergencies: [
    { id: 'pb-fm-em-01', es: '¡Ayuda, por favor! ¡Es una emergencia!', en: 'Help, please! It is an emergency!', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'MX: ¡Ayuda!; CO: ¡Socorro!; VE: ¡Auxilio!' },
    { id: 'pb-fm-em-02', es: 'Por favor, llame a una ambulancia rápido.', en: 'Please call an ambulance quickly.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'From Emergency Terms (MX/CO/VE).' },
    { id: 'pb-fm-em-03', es: '¡Cuidado, hay peligro ahí!', en: 'Watch out, there is danger there!', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'From Helpful Words & Emergency Terms (MX/CO/VE).' },
    { id: 'pb-fm-em-04', es: '¿Qué pasó? ¿Hay alguien herido?', en: 'What happened? Is anyone injured?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'MX/VE: ¿Qué pasó?; CO: ¿Qué ocurrió?' },
    { id: 'pb-fm-em-05', es: 'Necesito ir al hospital más cercano.', en: 'I need to go to the nearest hospital.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'From Medical / General & Emergency Terms (MX/CO/VE).' },
    { id: 'pb-fm-em-06', es: '¿Dónde está la estación de policía o de bomberos?', en: 'Where is the police or fire station?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'From Emergency Terms (MX/CO/VE).' },
    { id: 'pb-fm-em-07', es: 'Perdí mi cartera y mis documentos.', en: 'I lost my wallet and my documents.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'MX: cartera; CO/VE: billetera / cartera.' },
    { id: 'pb-fm-em-08', es: '¿Hay algún paramédico cerca?', en: 'Is there a paramedic nearby?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['emergencies', 'MX', 'CO', 'VE'], note: 'MX: paramédico; CO: médico / enfermero; VE: paramédico / médico.' },
  ],
  weather: [
    { id: 'pb-fm-wt-01', es: 'Hoy hace mucho viento y está nublado.', en: 'It is very windy and cloudy today.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'From Weather section (MX/CO/VE).' },
    { id: 'pb-fm-wt-02', es: 'El camino está mojado por la lluvia.', en: 'The road is wet from the rain.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'MX/VE: mojado; CO kit also uses húmedo.' },
    { id: 'pb-fm-wt-03', es: 'Parece que va a caer una tormenta fuerte.', en: 'It looks like a strong storm is going to hit.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'From Weather section (MX/CO/VE).' },
    { id: 'pb-fm-wt-04', es: 'En las mañanas hay neblina en las montañas.', en: 'In the mornings there is fog in the mountains.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'From Weather section (MX/CO/VE).' },
    { id: 'pb-fm-wt-05', es: 'El clima aquí es seco y caluroso.', en: 'The climate here is dry and hot.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'From Weather & Descriptions (MX/CO/VE).' },
    { id: 'pb-fm-wt-06', es: '¿Cómo va a estar el tiempo mañana?', en: 'What is the weather going to be like tomorrow?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['weather', 'MX', 'CO', 'VE'], note: 'MX/CO/VE: tiempo / clima.' },
  ],
  family: [
    { id: 'pb-fm-fm-01', es: 'Mis abuelos viven en un pueblo pequeño.', en: 'My grandparents live in a small town.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'MX: chico / pequeño; CO/VE: pequeño.' },
    { id: 'pb-fm-fm-02', es: 'Tengo dos hermanos y una hermana menor.', en: 'I have two brothers and a younger sister.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'From Relatives section (MX/CO/VE).' },
    { id: 'pb-fm-fm-03', es: 'Ellos son mis tíos y mis primos.', en: 'They are my aunt and uncle and my cousins.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'From Relatives section (MX/CO/VE).' },
    { id: 'pb-fm-fm-04', es: 'Mi esposa y mi hijo llegan más tarde.', en: 'My wife and my son arrive later.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'MX/VE: más tarde; CO: después.' },
    { id: 'pb-fm-fm-05', es: 'Mi cuñado trabaja como ingeniero.', en: 'My brother-in-law works as an engineer.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'From Relatives & Occupations (MX/CO/VE).' },
    { id: 'pb-fm-fm-06', es: 'Mis suegros nos invitaron a cenar.', en: 'My in-laws invited us to dinner.', stage: 2, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['family', 'MX', 'CO', 'VE'], note: 'From Relatives section (MX/CO/VE).' },
  ],
  'small-talk': [
    { id: 'pb-fm-st-01', es: 'Bueno, no hay ningún problema.', en: 'Okay, no problem at all.', stage: 0, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'MX: Bueno; CO: Está bien; VE: Okey.' },
    { id: 'pb-fm-st-02', es: 'Tal vez podamos vernos mañana por la tarde.', en: 'Maybe we can see each other tomorrow afternoon.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'MX: tal vez; CO/VE: quizás.' },
    { id: 'pb-fm-st-03', es: '¿A qué se dedica usted?', en: 'What do you do for a living?', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'From Occupations section (MX/CO/VE).' },
    { id: 'pb-fm-st-04', es: 'Soy maestro en una escuela local.', en: 'I am a teacher at a local school.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'MX: maestro / profesor; CO/VE: profesor.' },
    { id: 'pb-fm-st-05', es: '¿Qué servicios hacen falta en este barrio?', en: 'What services are needed in this neighborhood?', stage: 2, src: 'dli-civil-affairs-lsk-2012', srcTag: 'DLI Civil Affairs LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'Civilian community phrase from Civil Affairs LSK. MX also uses colonia.' },
    { id: 'pb-fm-st-06', es: 'La gente aquí es muy amable y tranquila.', en: 'The people here are very kind and calm.', stage: 1, src: 'dli-basic-lsk-2012', srcTag: 'DLI Basic LSK (MX/CO/VE)', topic: ['small-talk', 'MX', 'CO', 'VE'], note: 'VE: tranquilo; MX/CO kits also list callado for quiet.' },
  ],
};

// Dedicated "At the doctor" phrase pack from DLI Medical LSK (MX, CO, VE, 2012)
const AT_THE_DOCTOR_SITUATION = {
  id: 'at-the-doctor',
  titleEn: 'At the doctor (DLI Medical pack)',
  titleEs: 'En el médico (guía médica)',
  label: 'Added',
  phrases: [
    // Registration
    { id: 'pb-doc-01', es: '¿Cuál es su nombre y apellido?', en: 'What is your first and last name?', stage: 0, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Registration desk question (MX/CO/VE).' },
    { id: 'pb-doc-02', es: '¿Cuál es su fecha de nacimiento?', en: 'What is your date of birth?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Registration intake (MX/CO/VE).' },
    { id: 'pb-doc-03', es: '¿Tiene seguro médico o identificación?', en: 'Do you have health insurance or ID?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Registration intake (MX/CO/VE).' },
    { id: 'pb-doc-04', es: 'Quisiera sacar una cita con el doctor.', en: 'I would like to make an appointment with the doctor.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX/CO: doctor; VE kit also uses médico.' },
    // Symptoms & Pain Interview
    { id: 'pb-doc-05', es: '¿Qué tiene? ¿Qué le molesta hoy?', en: 'What is wrong? What is bothering you today?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX: ¿Qué tiene?; CO: ¿Qué le ocurre?; VE: ¿Qué le pasa?' },
    { id: 'pb-doc-06', es: '¿Le duele aquí cuando presiono?', en: 'Does it hurt here when I press?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX: ¿Le duele?; CO/VE: ¿Tiene dolor?' },
    { id: 'pb-doc-07', es: '¿Desde cuándo tiene este dolor?', en: 'How long have you had this pain?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Pain Interview (MX/CO/VE).' },
    { id: 'pb-doc-08', es: 'El dolor es constante o viene y va.', en: 'The pain is constant or comes and goes.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Pain Interview (MX/CO/VE).' },
    { id: 'pb-doc-09', es: 'En una escala del uno al diez, ¿qué tan fuerte es el dolor?', en: 'On a scale from one to ten, how strong is the pain?', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Pain Interview (MX/CO/VE).' },
    { id: 'pb-doc-10', es: 'Tengo escalofríos y dolor de cuerpo.', en: 'I have chills and body aches.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Medicine Interview (MX/CO/VE).' },
    { id: 'pb-doc-11', es: 'Me cuesta trabajo respirar hondo.', en: 'I have trouble taking a deep breath.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX: respirar hondo; CO/VE: respirar profundo.' },
    { id: 'pb-doc-12', es: 'Tengo náuseas y he vomitado dos veces.', en: 'I feel nauseous and I have thrown up twice.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Medicine Interview (MX/CO/VE).' },
    { id: 'pb-doc-13', es: 'Me duele la garganta al tragar.', en: 'My throat hurts when I swallow.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Medicine Interview (MX/CO/VE).' },
    { id: 'pb-doc-14', es: 'Tengo un dolor agudo en la espalda baja.', en: 'I have a sharp pain in my lower back.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Orthopedic / Pain Interview (MX/CO/VE).' },
    { id: 'pb-doc-15', es: 'Se me hinchó el tobillo después de caerme.', en: 'My ankle swelled up after I fell.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Orthopedic / Trauma (MX/CO/VE).' },
    { id: 'pb-doc-16', es: 'Me salió un sarpullido rojo en el brazo.', en: 'I got a red rash on my arm.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX/CO/VE: sarpullido / erupción.' },
    // Body parts & regional terms
    { id: 'pb-doc-17', es: 'Me duele el pecho y el hombro izquierdo.', en: 'My chest and left shoulder hurt.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Cardiology / Body Parts (MX/CO/VE).' },
    { id: 'pb-doc-18', es: 'Siento una presión fuerte en la barriga.', en: 'I feel strong pressure in my belly.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX: panza / estómago; CO: vientre / abdomen; VE: barriga.' },
    { id: 'pb-doc-19', es: 'Tengo visión borrosa en el ojo derecho.', en: 'I have blurry vision in my right eye.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Ophthalmology (MX/CO/VE).' },
    { id: 'pb-doc-20', es: 'Me zumba el oído izquierdo desde ayer.', en: 'My left ear has been ringing since yesterday.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Neurology / ENT (MX/CO/VE).' },
    // Allergies & Medical History
    { id: 'pb-doc-21', es: '¿Es usted alérgico a algún medicamento?', en: 'Are you allergic to any medication?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Assessment & Pharmaceutical Issues (MX/CO/VE).' },
    { id: 'pb-doc-22', es: '¿Está tomando alguna medicina actualmente?', en: 'Are you currently taking any medicine?', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Medicine Interview (MX/CO/VE).' },
    { id: 'pb-doc-23', es: 'Tengo diabetes y presión arterial alta.', en: 'I have diabetes and high blood pressure.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Medical Conditions (MX/CO/VE).' },
    { id: 'pb-doc-24', es: '¿Cuándo fue la última vez que comió o bebió algo?', en: 'When was the last time you ate or drank anything?', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Assessment / Pre-exam question (MX/CO/VE).' },
    // Exam instructions (civilian polite phrasing)
    { id: 'pb-doc-25', es: 'Por favor, respire profundo y sostenga el aire.', en: 'Please breathe deeply and hold your breath.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Exam Instructions (MX/CO/VE).' },
    { id: 'pb-doc-26', es: 'Abra la boca y diga ah, por favor.', en: 'Open your mouth and say ah, please.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Exam Instructions (MX/CO/VE).' },
    { id: 'pb-doc-27', es: 'Voy a tomarle la temperatura y la presión.', en: 'I am going to take your temperature and blood pressure.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Procedures & Assessment (MX/CO/VE).' },
    { id: 'pb-doc-28', es: 'Esto le va a ayudar a sentirse mejor.', en: 'This is going to help you feel better.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'From Procedures section: Esto le ayudará (MX/CO/VE).' },
    // Pharmacy & Medication Instructions
    { id: 'pb-doc-29', es: 'Tome una pastilla cada ocho horas con comida.', en: 'Take one pill every eight hours with food.', stage: 1, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Pharmaceutical Issues (MX/CO/VE).' },
    { id: 'pb-doc-30', es: 'Termine todos los antibióticos aunque se sienta bien.', en: 'Finish all the antibiotics even if you feel well.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Pharmaceutical Issues (MX/CO/VE).' },
    { id: 'pb-doc-31', es: 'No maneje después de tomar este medicamento.', en: 'Do not drive after taking this medication.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'MX: manejar; CO/VE: conducir / manejar.' },
    { id: 'pb-doc-32', es: 'Si la fiebre no baja en dos días, regrese a consulta.', en: 'If the fever does not go down in two days, come back for a visit.', stage: 2, src: 'dli-medical-lsk-2012', srcTag: 'DLI Medical LSK (MX/CO/VE)', topic: ['medical', 'MX', 'CO', 'VE'], note: 'Post-visit & Prognosis (MX/CO/VE).' },
  ],
};

// ---------------------------------------------------------------------------
// 2. FSI Spanish Basic Course Vols. 1–4 + FSI FAST -> data/dialogues.json
//    Modernized Latin American Spanish; Ana/Lucía = Dalia, male names = Jorge.
// ---------------------------------------------------------------------------
const FSI_DIALOGUES = [
  {
    id: 'dlg-fsi-1',
    stage: 0,
    titleEs: 'Saludos y presentaciones (FSI)',
    titleEn: 'Greetings and introductions (FSI Vol. 1)',
    setting: 'Ana and Luis meet in a café lobby; adapted and modernized from FSI Spanish Basic Course Vol. 1, Units 1–2.',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-1-01', speaker: 'Ana', es: 'Buenos días, señor. ¿Cómo está usted?', en: 'Good morning, sir. How are you?', notes: 'Formal usted greeting from FSI Vol. 1 Unit 1.' },
      { id: 'dlg-fsi-1-02', speaker: 'Luis', es: 'Muy bien, gracias. ¿Y usted, cómo le va?', en: 'Very well, thank you. And how is it going for you?', notes: '¿Cómo le va? is polite and natural across Latin America.' },
      { id: 'dlg-fsi-1-03', speaker: 'Ana', es: 'Todo bien, gracias. Me llamo Ana Morales.', en: 'All good, thanks. My name is Ana Morales.', notes: 'Me llamo + name for introductions.' },
      { id: 'dlg-fsi-1-04', speaker: 'Luis', es: 'Mucho gusto, Ana. Yo soy Luis Herrera.', en: 'Nice to meet you, Ana. I am Luis Herrera.', notes: 'Mucho gusto is standard for Nice to meet you.' },
      { id: 'dlg-fsi-1-05', speaker: 'Ana', es: '¿Es usted de aquí o viene de visita?', en: 'Are you from here or are you visiting?', notes: 'Ser de + place asks origin.' },
      { id: 'dlg-fsi-1-06', speaker: 'Luis', es: 'Soy de Guadalajara, pero trabajo aquí ahora.', en: 'I am from Guadalajara, but I work here now.', notes: 'Modernized from FSI Vol. 1 origin drills.' },
      { id: 'dlg-fsi-1-07', speaker: 'Ana', es: 'Qué bien. Si necesita algo, con mucho gusto.', en: 'How nice. If you need anything, gladly.', notes: 'Con mucho gusto = my pleasure / gladly.' },
    ],
  },
  {
    id: 'dlg-fsi-2',
    stage: 1,
    titleEs: 'Almorzando en el centro (FSI)',
    titleEn: 'Having lunch downtown (FSI FAST & Vol. 1)',
    setting: 'Lucía and Mateo order lunch and ask for the check; modernized from FSI FAST & Basic Vol. 1.',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-2-01', speaker: 'Mateo', es: 'Buenas tardes. ¿Tienen mesa para dos personas?', en: 'Good afternoon. Do you have a table for two people?', notes: 'Classic FSI restaurant opening.' },
      { id: 'dlg-fsi-2-02', speaker: 'Lucía', es: 'Claro que sí, pasen por aquí junto a la ventana.', en: 'Of course, come this way by the window.', notes: 'Claro que sí = of course.' },
      { id: 'dlg-fsi-2-03', speaker: 'Mateo', es: '¿Qué nos recomienda hoy del menú del día?', en: 'What do you recommend today from the daily menu?', notes: 'Menú del día / comida corrida is common at lunch.' },
      { id: 'dlg-fsi-2-04', speaker: 'Lucía', es: 'El pollo con arroz y verduras salió muy bueno hoy.', en: 'The chicken with rice and vegetables turned out really good today.', notes: 'Salió muy bueno = came out great.' },
      { id: 'dlg-fsi-2-05', speaker: 'Mateo', es: 'Perfecto, tráigame eso y un agua de limón sin azúcar.', en: 'Perfect, bring me that and a lime water without sugar.', notes: 'Agua de limón = fresh limeade in Mexico.' },
      { id: 'dlg-fsi-2-06', speaker: 'Lucía', es: 'Enseguida se lo traigo. ¿Desea algo más?', en: 'I will bring it right away. Would you like anything else?', notes: 'Enseguida = right away.' },
      { id: 'dlg-fsi-2-07', speaker: 'Mateo', es: 'Por ahora es todo, y después me trae la cuenta, por favor.', en: 'That is all for now, and later please bring me the bill.', notes: 'La cuenta = the check/bill.' },
    ],
  },
  {
    id: 'dlg-fsi-3',
    stage: 2,
    titleEs: 'De compras en una tienda (FSI)',
    titleEn: 'Shopping in a store (FSI Vol. 2)',
    setting: 'Ana shops for a jacket and asks about sizes and payment; modernized from FSI Basic Course Vol. 2.',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-3-01', speaker: 'Diego', es: 'Buenas tardes, ¿en qué le puedo ayudar?', en: 'Good afternoon, how can I help you?', notes: 'Standard polite shop greeting.' },
      { id: 'dlg-fsi-3-02', speaker: 'Ana', es: 'Estoy buscando una chamarra ligera para la lluvia.', en: 'I am looking for a light jacket for the rain.', notes: 'Chamarra (MX) = chaqueta (CO/VE/general).' },
      { id: 'dlg-fsi-3-03', speaker: 'Diego', es: 'Tenemos este modelo en azul marino y en negro. ¿Qué talla usa?', en: 'We have this style in navy blue and in black. What size do you wear?', notes: 'Talla = clothing size.' },
      { id: 'dlg-fsi-3-04', speaker: 'Ana', es: 'Normalmente uso mediana. ¿Me la puedo probar?', en: 'I normally wear medium. May I try it on?', notes: 'Probarse = to try on.' },
      { id: 'dlg-fsi-3-05', speaker: 'Diego', es: 'Por supuesto, los probadores están al fondo a la izquierda.', en: 'Of course, the fitting rooms are at the back on the left.', notes: 'Al fondo = at the back.' },
      { id: 'dlg-fsi-3-06', speaker: 'Ana', es: 'Me queda muy bien. ¿Cuánto cuesta y aceptan tarjeta?', en: 'It fits me very well. How much is it and do you take card?', notes: 'Modernized payment question (replacing old FSI cash/check prices).' },
      { id: 'dlg-fsi-3-07', speaker: 'Diego', es: 'Son novecientos pesos y sí aceptamos tarjeta de débito o crédito.', en: 'It is nine hundred pesos and yes, we accept debit or credit card.', notes: 'Updated modern MXN pricing.' },
    ],
  },
  {
    id: 'dlg-fsi-4',
    stage: 3,
    titleEs: 'Un fin de semana en la playa (FSI)',
    titleEn: 'A weekend at the beach (FSI Vol. 3)',
    setting: 'Lucía and Carlos plan a coastal drive and talk about the weather; modernized from FSI Basic Vol. 3, Unit 44.',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-4-01', speaker: 'Carlos', es: '¡Qué calor hace hoy! ¿Te gustaría ir a la playa este sábado?', en: 'It is so hot today! Would you like to go to the beach this Saturday?', notes: 'Exclamatory ¡Qué + noun! from FSI Vol. 3 Unit 44.' },
      { id: 'dlg-fsi-4-02', speaker: 'Lucía', es: 'Me encantaría, hace meses que no salgo de la ciudad.', en: 'I would love to, I have not left the city in months.', notes: 'Hace + time + que + present = for [time].' },
      { id: 'dlg-fsi-4-03', speaker: 'Carlos', es: 'Si salimos a las siete de la mañana, evitamos todo el tráfico.', en: 'If we leave at seven in the morning, we avoid all the traffic.', notes: 'First conditional: si + present, present.' },
      { id: 'dlg-fsi-4-04', speaker: 'Lucía', es: 'Buena idea. Voy a revisar el pronóstico del tiempo por si llueve.', en: 'Good idea. I will check the weather forecast in case it rains.', notes: 'Por si + present = just in case.' },
      { id: 'dlg-fsi-4-05', speaker: 'Carlos', es: 'Yo paso a cargar gasolina el viernes en la noche.', en: 'I will stop to get gas on Friday night.', notes: 'Cargar gasolina (MX) = echar gasolina.' },
      { id: 'dlg-fsi-4-06', speaker: 'Lucía', es: 'Perfecto, entonces llevo protector solar, toallas y agua fría.', en: 'Perfect, then I will bring sunscreen, towels, and cold water.', notes: 'Everyday travel vocabulary.' },
      { id: 'dlg-fsi-4-07', speaker: 'Carlos', es: 'Trato hecho. Te paso a buscar a las siete en punto.', en: 'Deal. I will pick you up at seven sharp.', notes: 'Pasar a buscar = to pick someone up.' },
    ],
  },
  {
    id: 'dlg-fsi-5',
    stage: 4,
    titleEs: 'Cuando uno se enferma de viaje (FSI)',
    titleEn: 'Getting sick while traveling (FSI Vol. 4)',
    setting: 'Ana checks in on Luis after he catches a cold; modernized from FSI Basic Vol. 4, Unit 46 ("José gets sick").',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-5-01', speaker: 'Ana', es: 'Luis, te escucho muy mormado. ¿Ya fuiste al doctor?', en: 'Luis, you sound very congested. Have you gone to the doctor yet?', notes: 'Mormado (MX) = stuffed up / congested.' },
      { id: 'dlg-fsi-5-02', speaker: 'Luis', es: 'Fui ayer en la tarde porque tenía fiebre y dolor de garganta.', en: 'I went yesterday afternoon because I had a fever and a sore throat.', notes: 'Preterite (fui) + imperfect background (tenía).' },
      { id: 'dlg-fsi-5-03', speaker: 'Ana', es: '¿Y qué te dijo? Espero que no sea nada grave.', en: 'And what did they tell you? I hope it is nothing serious.', notes: 'Esperar que + subjunctive (sea).' },
      { id: 'dlg-fsi-5-04', speaker: 'Luis', es: 'Me dijo que es solo un resfriado fuerte y que descanse tres días.', en: 'They told me it is just a bad cold and to rest for three days.', notes: 'Reported advice: decir que + subjunctive (descanse).' },
      { id: 'dlg-fsi-5-05', speaker: 'Ana', es: '¿Te recetó algo en la farmacia o necesitas que te compre algo?', en: 'Did they prescribe anything at the pharmacy or do you need me to buy you something?', notes: 'Necesitar que + subjunctive (compre).' },
      { id: 'dlg-fsi-5-06', speaker: 'Luis', es: 'Ya compré las pastillas, pero te agradecería un caldo caliente más tarde.', en: 'I already bought the pills, but I would appreciate some hot broth later.', notes: 'Conditional polite request: te agradecería.' },
      { id: 'dlg-fsi-5-07', speaker: 'Ana', es: 'Cuenta con eso. Toma mucha agua y avísame si empeoras.', en: 'Count on it. Drink plenty of water and let me know if you get worse.', notes: 'Cuenta con eso = count on it.' },
    ],
  },
  {
    id: 'dlg-fsi-6',
    stage: 5,
    titleEs: 'Cómo cambia el español por país (FSI)',
    titleEn: 'How Spanish varies by country (FSI Vol. 4)',
    setting: 'Lucía and Diego compare Mexican, Colombian, and Venezuelan words; inspired by FSI Vol. 4 ("Discussing language") and DLI regional kits.',
    label: 'Added',
    lines: [
      { id: 'dlg-fsi-6-01', speaker: 'Diego', es: 'Me di cuenta de que aunque hablamos el mismo idioma, muchas palabras cambian.', en: 'I noticed that even though we speak the same language, many words change.', notes: 'Darse cuenta de que = to realize that.' },
      { id: 'dlg-fsi-6-02', speaker: 'Lucía', es: 'Totalmente. En México decimos picoso y verduras, pero en Colombia escuchas más picante y vegetales.', en: 'Totally. In Mexico we say picoso and verduras, while in Colombia you hear picante and vegetales more.', notes: 'Real MX/CO/VE contrasts verified in DLI Basic kits.' },
      { id: 'dlg-fsi-6-03', speaker: 'Diego', es: 'Y con el color café pasa igual: en Venezuela casi siempre le dicen marrón.', en: 'And the same happens with the color brown: in Venezuela they almost always call it marrón.', notes: 'Real MX/VE color contrast.' },
      { id: 'dlg-fsi-6-04', speaker: 'Lucía', es: 'Lo bueno es que, aunque cambie una palabra, el contexto siempre te salva.', en: 'The good thing is that even if a word changes, context always saves you.', notes: 'Aunque + subjunctive (cambie) for hypothetical/general.' },
      { id: 'dlg-fsi-6-05', speaker: 'Diego', es: 'Además, si preguntas con confianza qué significa algo, a la gente le encanta explicarlo.', en: 'Besides, if you ask comfortably what something means, people love explaining it.', notes: 'Con confianza = comfortably / freely.' },
      { id: 'dlg-fsi-6-06', speaker: 'Lucía', es: 'Exacto. Aprender español latinoamericano es aprender a escuchar muchos acentos sin miedo.', en: 'Exactly. Learning Latin American Spanish means learning to listen to many accents without fear.', notes: 'Stage 5 fluent reflection.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// 3. FSI Basic Vols. 1–4 + Programmatic Vol. 1 -> data/drills.json
//    Mapped to existing course units so hub-drills.js stage/unit filters work!
// ---------------------------------------------------------------------------
const FSI_DRILLS = [
  // Stage 0 (units 0-1, 0-2, 0-3, 0-4) — FSI Basic Vol. 1 Units 1–4 & Programmatic Vol. 1
  { id: 'drill-fsi-01', unit: '0-1', order: 101, cueEn: 'Good morning, how are you? (formal)', answerEs: 'Buenos días, ¿cómo está usted?', accepted: ['Buenos días, ¿cómo está usted?', 'Buenos días, ¿cómo está?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-02', unit: '0-1', order: 102, cueEn: 'Very well, thank you, and you? (formal)', answerEs: 'Muy bien, gracias, ¿y usted?', accepted: ['Muy bien, gracias, ¿y usted?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-03', unit: '0-1', order: 103, cueEn: 'Please speak more slowly.', answerEs: 'Por favor, hable más despacio.', accepted: ['Por favor, hable más despacio.', 'Hable más despacio, por favor.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-04', unit: '0-2', order: 104, cueEn: 'I am from the United States.', answerEs: 'Soy de los Estados Unidos.', accepted: ['Soy de los Estados Unidos.', 'Soy de Estados Unidos.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-05', unit: '0-2', order: 105, cueEn: 'Where is the train station?', answerEs: '¿Dónde está la estación de tren?', accepted: ['¿Dónde está la estación de tren?', '¿Dónde queda la estación de tren?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-06', unit: '0-2', order: 106, cueEn: 'It is right here on the right.', answerEs: 'Está aquí mismo a la derecha.', accepted: ['Está aquí mismo a la derecha.', 'Está aquí a la derecha.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-07', unit: '0-3', order: 107, cueEn: 'Give me the pen, please. (formal)', answerEs: 'Deme la pluma, por favor.', accepted: ['Deme la pluma, por favor.', 'Deme el bolígrafo, por favor.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-08', unit: '0-3', order: 108, cueEn: 'Pass me the book, please. (formal)', answerEs: 'Páseme el libro, por favor.', accepted: ['Páseme el libro, por favor.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-09', unit: '0-4', order: 109, cueEn: 'What time is it right now?', answerEs: '¿Qué hora es ahora mismo?', accepted: ['¿Qué hora es ahora mismo?', '¿Qué hora es?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-10', unit: '0-4', order: 110, cueEn: 'It is half past three in the afternoon.', answerEs: 'Son las tres y media de la tarde.', accepted: ['Son las tres y media de la tarde.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-11', unit: '0-4', order: 111, cueEn: 'Minimal pair (r vs rr): but / dog', answerEs: 'pero, perro', accepted: ['pero, perro', 'pero perro'], pauseSec: 3, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-12', unit: '0-4', order: 112, cueEn: 'Minimal pair (r vs rr): expensive / car', answerEs: 'caro, carro', accepted: ['caro, carro', 'caro carro'], pauseSec: 3, reaskOf: null, label: 'Added' },

  // Stage 1 (units 1-1, 1-2, 1-3, 1-4, 1-5) — FSI Basic Vol. 1 Units 5–15
  { id: 'drill-fsi-13', unit: '1-1', order: 101, cueEn: 'I want to eat something light.', answerEs: 'Quiero comer algo ligero.', accepted: ['Quiero comer algo ligero.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-14', unit: '1-1', order: 102, cueEn: 'We want to drink cold water.', answerEs: 'Queremos tomar agua fría.', accepted: ['Queremos tomar agua fría.', 'Queremos beber agua fría.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-15', unit: '1-2', order: 103, cueEn: 'How much does this shirt cost?', answerEs: '¿Cuánto cuesta esta camisa?', accepted: ['¿Cuánto cuesta esta camisa?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-16', unit: '1-2', order: 104, cueEn: 'Do you have a smaller size? (formal)', answerEs: '¿Tiene una talla más pequeña?', accepted: ['¿Tiene una talla más pequeña?', '¿Tiene una talla más chica?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-17', unit: '1-3', order: 105, cueEn: 'I have to go to the bank before noon.', answerEs: 'Tengo que ir al banco antes del mediodía.', accepted: ['Tengo que ir al banco antes del mediodía.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-18', unit: '1-3', order: 106, cueEn: 'She has to call her office today.', answerEs: 'Ella tiene que llamar a su oficina hoy.', accepted: ['Ella tiene que llamar a su oficina hoy.', 'Tiene que llamar a su oficina hoy.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-19', unit: '1-4', order: 107, cueEn: 'We are going to visit the museum tomorrow.', answerEs: 'Vamos a visitar el museo mañana.', accepted: ['Vamos a visitar el museo mañana.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-20', unit: '1-4', order: 108, cueEn: 'They are going to arrive at eight.', answerEs: 'Ellos van a llegar a las ocho.', accepted: ['Ellos van a llegar a las ocho.', 'Van a llegar a las ocho.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-21', unit: '1-5', order: 109, cueEn: 'I know how to speak a little Spanish.', answerEs: 'Sé hablar un poco de español.', accepted: ['Sé hablar un poco de español.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-22', unit: '1-5', order: 110, cueEn: 'Do you know Mexico City? (familiarity)', answerEs: '¿Conoces la Ciudad de México?', accepted: ['¿Conoces la Ciudad de México?', '¿Conoce la Ciudad de México?'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-23', unit: '1-5', order: 111, cueEn: 'I cannot go out tonight because I am tired.', answerEs: 'No puedo salir esta noche porque estoy cansado.', accepted: ['No puedo salir esta noche porque estoy cansado.', 'No puedo salir esta noche porque estoy cansada.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-24', unit: '1-5', order: 112, cueEn: 'He just called five minutes ago.', answerEs: 'Acaba de llamar hace cinco minutos.', accepted: ['Acaba de llamar hace cinco minutos.', 'Él acaba de llamar hace cinco minutos.'], pauseSec: 5, reaskOf: null, label: 'Added' },

  // Stage 2 (units 2-1, 2-2, 2-3, 2-4, 2-5) — FSI Basic Vol. 2 Units 16–30
  { id: 'drill-fsi-25', unit: '2-1', order: 101, cueEn: 'Yesterday I bought fruit at the market.', answerEs: 'Ayer compré fruta en el mercado.', accepted: ['Ayer compré fruta en el mercado.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-26', unit: '2-1', order: 102, cueEn: 'Did you speak with the manager this morning?', answerEs: '¿Hablaste con el gerente esta mañana?', accepted: ['¿Hablaste con el gerente esta mañana?', '¿Habló con el gerente esta mañana?'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-27', unit: '2-2', order: 103, cueEn: 'We went to the theater last night.', answerEs: 'Fuimos al teatro anoche.', accepted: ['Fuimos al teatro anoche.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-28', unit: '2-2', order: 104, cueEn: 'They could not find a taxi.', answerEs: 'No pudieron encontrar un taxi.', accepted: ['No pudieron encontrar un taxi.', 'Ellos no pudieron encontrar un taxi.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-29', unit: '2-3', order: 105, cueEn: 'He told me he is coming right away.', answerEs: 'Me dijo que viene enseguida.', accepted: ['Me dijo que viene enseguida.', 'Él me dijo que viene enseguida.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-30', unit: '2-3', order: 106, cueEn: 'I gave him the address yesterday.', answerEs: 'Le di la dirección ayer.', accepted: ['Le di la dirección ayer.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-31', unit: '2-4', order: 107, cueEn: 'Can you ask him if he has time?', answerEs: '¿Puedes preguntarle si tiene tiempo?', accepted: ['¿Puedes preguntarle si tiene tiempo?', '¿Puede preguntarle si tiene tiempo?'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-32', unit: '2-4', order: 108, cueEn: 'I am going to send it to you today.', answerEs: 'Te lo voy a mandar hoy.', accepted: ['Te lo voy a mandar hoy.', 'Voy a mandártelo hoy.', 'Te lo voy a enviar hoy.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-33', unit: '2-5', order: 109, cueEn: 'What a lot of people on the street!', answerEs: '¡Qué cantidad de gente en la calle!', accepted: ['¡Qué cantidad de gente en la calle!', '¡Cuánta gente en la calle!'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-34', unit: '2-5', order: 110, cueEn: 'This coffee is hotter than that one.', answerEs: 'Este café está más caliente que ese.', accepted: ['Este café está más caliente que ese.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-35', unit: '2-5', order: 111, cueEn: 'It has been raining since this morning.', answerEs: 'Hace horas que llueve desde esta mañana.', accepted: ['Hace horas que llueve desde esta mañana.', 'Llueve desde esta mañana.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-36', unit: '2-5', order: 112, cueEn: 'I still have not seen that movie.', answerEs: 'Todavía no he visto esa película.', accepted: ['Todavía no he visto esa película.'], pauseSec: 4, reaskOf: null, label: 'Added' },

  // Stage 3 (units 3-1, 3-2, 3-3, 3-4) — FSI Basic Vol. 3 Units 31–44
  { id: 'drill-fsi-37', unit: '3-1', order: 101, cueEn: 'When I lived there, I walked to work every day.', answerEs: 'Cuando vivía allá, caminaba al trabajo todos los días.', accepted: ['Cuando vivía allá, caminaba al trabajo todos los días.', 'Cuando vivía allí, caminaba al trabajo todos los días.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-38', unit: '3-1', order: 102, cueEn: 'It was raining when we left the house.', answerEs: 'Estaba lloviendo cuando salimos de la casa.', accepted: ['Estaba lloviendo cuando salimos de la casa.', 'Llovía cuando salimos de la casa.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-39', unit: '3-2', order: 103, cueEn: 'This beach is as pretty as the other one.', answerEs: 'Esta playa es tan bonita como la otra.', accepted: ['Esta playa es tan bonita como la otra.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-40', unit: '3-2', order: 104, cueEn: 'He has as many books as his sister.', answerEs: 'Tiene tantos libros como su hermana.', accepted: ['Tiene tantos libros como su hermana.', 'Él tiene tantos libros como su hermana.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-41', unit: '3-3', order: 105, cueEn: 'My keys got lost on the way.', answerEs: 'Se me perdieron las llaves en el camino.', accepted: ['Se me perdieron las llaves en el camino.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-42', unit: '3-3', order: 106, cueEn: 'I forgot to bring my wallet.', answerEs: 'Se me olvidó traer mi cartera.', accepted: ['Se me olvidó traer mi cartera.', 'Se me olvidó traer la cartera.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-43', unit: '3-4', order: 107, cueEn: 'Spanish is spoken in over twenty countries.', answerEs: 'Se habla español en más de veinte países.', accepted: ['Se habla español en más de veinte países.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-44', unit: '3-4', order: 108, cueEn: 'Tickets are sold at the entrance.', answerEs: 'Se venden boletos en la entrada.', accepted: ['Se venden boletos en la entrada.', 'Los boletos se venden en la entrada.'], pauseSec: 4, reaskOf: null, label: 'Added' },

  // Stage 4 (units 4-1, 4-2, 4-3, 4-4) — FSI Basic Vol. 3–4 (Subjunctive, Future, Conditional)
  { id: 'drill-fsi-45', unit: '4-1', order: 101, cueEn: 'I hope you feel better soon.', answerEs: 'Espero que te sientas mejor pronto.', accepted: ['Espero que te sientas mejor pronto.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-46', unit: '4-1', order: 102, cueEn: 'The doctor recommends that you rest.', answerEs: 'El doctor recomienda que descanses.', accepted: ['El doctor recomienda que descanses.', 'El médico recomienda que descanses.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-47', unit: '4-2', order: 103, cueEn: 'Call me as soon as you arrive at the airport.', answerEs: 'Llámame en cuanto llegues al aeropuerto.', accepted: ['Llámame en cuanto llegues al aeropuerto.', 'Llámame tan pronto como llegues al aeropuerto.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-48', unit: '4-2', order: 104, cueEn: 'We will eat before the movie starts.', answerEs: 'Vamos a comer antes de que empiece la película.', accepted: ['Vamos a comer antes de que empiece la película.', 'Comeremos antes de que empiece la película.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-49', unit: '4-3', order: 105, cueEn: 'I would like to visit Colombia next year.', answerEs: 'Me gustaría visitar Colombia el próximo año.', accepted: ['Me gustaría visitar Colombia el próximo año.', 'Me gustaría visitar Colombia el año que viene.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-50', unit: '4-3', order: 106, cueEn: 'Could you tell me where the clinic is? (formal)', answerEs: '¿Podría decirme dónde está la clínica?', accepted: ['¿Podría decirme dónde está la clínica?'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-51', unit: '4-4', order: 107, cueEn: 'I doubt that they will finish today.', answerEs: 'Dudo que terminen hoy.', accepted: ['Dudo que terminen hoy.', 'Dudo que ellos terminen hoy.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-52', unit: '4-4', order: 108, cueEn: 'It is important that we practice every day.', answerEs: 'Es importante que practiquemos todos los días.', accepted: ['Es importante que practiquemos todos los días.'], pauseSec: 5, reaskOf: null, label: 'Added' },

  // Stage 5 (units 5-1, 5-2, 5-3, 5-4) — FSI Basic Vol. 4 Units 46–55
  { id: 'drill-fsi-53', unit: '5-1', order: 101, cueEn: 'If I had more time, I would travel by train.', answerEs: 'Si tuviera más tiempo, viajaría en tren.', accepted: ['Si tuviera más tiempo, viajaría en tren.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-54', unit: '5-1', order: 102, cueEn: 'If we lived near the coast, we would swim every day.', answerEs: 'Si viviéramos cerca de la costa, nadaríamos todos los días.', accepted: ['Si viviéramos cerca de la costa, nadaríamos todos los días.'], pauseSec: 6, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-55', unit: '5-2', order: 103, cueEn: 'She asked me to send her the report.', answerEs: 'Me pidió que le mandara el informe.', accepted: ['Me pidió que le mandara el informe.', 'Me pidió que le enviara el informe.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-56', unit: '5-2', order: 104, cueEn: 'I did not think it would be so easy.', answerEs: 'No creía que fuera tan fácil.', accepted: ['No creía que fuera tan fácil.', 'No pensé que fuera tan fácil.'], pauseSec: 5, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-57', unit: '5-3', order: 105, cueEn: 'Even if it rains, we are going to go out.', answerEs: 'Aunque llueva, vamos a salir.', accepted: ['Aunque llueva, vamos a salir.'], pauseSec: 4, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-58', unit: '5-3', order: 106, cueEn: 'By the time you get back, I will have finished.', answerEs: 'Para cuando regreses, ya habré terminado.', accepted: ['Para cuando regreses, ya habré terminado.', 'Para cuando vuelvas, ya habré terminado.'], pauseSec: 6, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-59', unit: '5-4', order: 107, cueEn: 'I realized that the word means something else here.', answerEs: 'Me di cuenta de que la palabra significa otra cosa aquí.', accepted: ['Me di cuenta de que la palabra significa otra cosa aquí.'], pauseSec: 6, reaskOf: null, label: 'Added' },
  { id: 'drill-fsi-60', unit: '5-4', order: 108, cueEn: 'Had I known earlier, I would have booked another flight.', answerEs: 'Si hubiera sabido antes, habría reservado otro vuelo.', accepted: ['Si hubiera sabido antes, habría reservado otro vuelo.'], pauseSec: 6, reaskOf: null, label: 'Added' },
];

// ---------------------------------------------------------------------------
// 4. TM 30-300 (1975) & DLI Medical Conversational (1977) -> data/listening.json
//    Appended ONLY to listening.passages (listening.external is untouched!).
// ---------------------------------------------------------------------------
const TM_PASSAGES = [
  {
    id: 'lis-tm-01',
    level: 'A1',
    stage: 1,
    titleEs: 'Preguntando por el camino (TM 30-300)',
    titleEn: 'Asking for directions (TM 30-300)',
    label: 'Added',
    sentences: [
      { id: 'lis-tm-01-s01', es: 'Disculpe, señor, ¿dónde está el centro de la ciudad?', en: 'Excuse me, sir, where is the city center?' },
      { id: 'lis-tm-01-s02', es: 'Está muy cerca de aquí, a unas cinco cuadras.', en: 'It is very close to here, about five blocks away.' },
      { id: 'lis-tm-01-s03', es: 'Siga derecho por esta calle hasta la plaza principal.', en: 'Go straight down this street to the main square.' },
      { id: 'lis-tm-01-s04', es: 'Después doble a la izquierda frente al hotel.', en: 'Then turn left in front of the hotel.' },
      { id: 'lis-tm-01-s05', es: '¿También hay una estación de autobús por ahí?', en: 'Is there also a bus station around there?' },
      { id: 'lis-tm-01-s06', es: 'Sí, está justo a la derecha del mercado.', en: 'Yes, it is right to the right of the market.' },
      { id: 'lis-tm-01-s07', es: 'Muchas gracias por su ayuda, que tenga buen día.', en: 'Thank you very much for your help, have a good day.' },
    ],
  },
  {
    id: 'lis-tm-02',
    level: 'A1',
    stage: 1,
    titleEs: 'Pidiendo comida y agua potable (TM 30-300)',
    titleEn: 'Ordering food and drinking water (TM 30-300)',
    label: 'Added',
    sentences: [
      { id: 'lis-tm-02-s01', es: 'Buenas tardes, quiero comer algo, por favor.', en: 'Good afternoon, I want to eat something, please.' },
      { id: 'lis-tm-02-s02', es: '¿Tiene pan fresco, fruta y agua potable?', en: 'Do you have fresh bread, fruit, and drinking water?' },
      { id: 'lis-tm-02-s03', es: 'Sí, tenemos naranjas, plátanos, uvas y pan recién hecho.', en: 'Yes, we have oranges, bananas, grapes, and freshly baked bread.' },
      { id: 'lis-tm-02-s04', es: 'También quiero una taza de café caliente sin azúcar.', en: 'I also want a cup of hot coffee without sugar.' },
      { id: 'lis-tm-02-s05', es: '¿Cuánto cuesta todo esto?', en: 'How much does all of this cost?' },
      { id: 'lis-tm-02-s06', es: 'Son ochenta pesos en total.', en: 'It is eighty pesos in total.' },
      { id: 'lis-tm-02-s07', es: 'Aquí tiene el dinero, muchas gracias.', en: 'Here is the money, thank you very much.' },
    ],
  },
  {
    id: 'lis-tm-03',
    level: 'A2',
    stage: 2,
    titleEs: 'Llegando al pueblo (TM 30-300)',
    titleEn: 'Arriving in town (TM 30-300)',
    label: 'Added',
    sentences: [
      { id: 'lis-tm-03-s01', es: 'Llegamos al pueblo justo antes de que anocheciera.', en: 'We arrived in town right before it got dark.' },
      { id: 'lis-tm-03-s02', es: 'Primero buscamos un hotel limpio cerca de la plaza.', en: 'First we looked for a clean hotel near the square.' },
      { id: 'lis-tm-03-s03', es: 'En la recepción preguntamos cuánto costaba un cuarto con baño.', en: 'At the front desk we asked how much a room with a bathroom cost.' },
      { id: 'lis-tm-03-s04', es: 'El empleado habló muy claro y despacio para que entendiéramos.', en: 'The clerk spoke very clearly and slowly so that we would understand.' },
      { id: 'lis-tm-03-s05', es: 'Nos explicó dónde cenar y a qué hora salía el primer autobús.', en: 'He explained to us where to have dinner and what time the first bus left.' },
      { id: 'lis-tm-03-s06', es: 'Después de dejar las maletas, salimos a caminar un rato.', en: 'After dropping off our suitcases, we went out to walk for a while.' },
      { id: 'lis-tm-03-s07', es: 'Todo estaba tranquilo y la gente nos saludó con una sonrisa.', en: 'Everything was peaceful and people greeted us with a smile.' },
    ],
  },
  {
    id: 'lis-tm-04',
    level: 'A2',
    stage: 2,
    titleEs: 'En la clínica local (TM 30-300 y DLI Médico)',
    titleEn: 'At the local clinic (TM 30-300 & DLI Medical)',
    label: 'Added',
    sentences: [
      { id: 'lis-tm-04-s01', es: 'Hoy me desperté cansado y me sentí enfermo.', en: 'Today I woke up tired and felt sick.' },
      { id: 'lis-tm-04-s02', es: 'Fui a la clínica local para ver a un médico.', en: 'I went to the local clinic to see a doctor.' },
      { id: 'lis-tm-04-s03', es: 'La enfermera me preguntó mi nombre y si tenía fiebre.', en: 'The nurse asked me my name and whether I had a fever.' },
      { id: 'lis-tm-04-s04', es: 'Le expliqué que me dolía la garganta y el estómago.', en: 'I explained to her that my throat and stomach hurt.' },
      { id: 'lis-tm-04-s05', es: 'El doctor me revisó con calma y me dio una receta.', en: 'The doctor examined me calmly and gave me a prescription.' },
      { id: 'lis-tm-04-s06', es: 'Me indicó descansar dos días y tomar mucha agua potable.', en: 'He instructed me to rest for two days and drink plenty of clean water.' },
      { id: 'lis-tm-04-s07', es: 'Al salir pasé por la farmacia y regresé a descansar.', en: 'On the way out I stopped by the pharmacy and went back to rest.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// 5. DLI Culture Guides (5 In Perspective + 4 Cultural Orientation) -> data/resources.json
//    Text-only summaries (no photos reused), date-stamped for politics/economy/security.
// ---------------------------------------------------------------------------
const CULTURE_RESOURCES = [
  {
    id: 'r-fm-01',
    type: 'Books & readers',
    name: 'Mexico in Perspective (DLI Culture Guide)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Mexican',
    href: 'https://fieldsupport.dliflc.edu/products/cip/mexico/mexico.pdf',
    use: 'Public-domain English text overview of Mexican geography, history, economy, society, and security. Text only (photos excluded). Note: economic and security facts reflect its ~2010–2011 edition.',
  },
  {
    id: 'r-fm-02',
    type: 'Books & readers',
    name: 'Spanish-Mexico Cultural Orientation (DLI)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Mexican',
    href: 'https://fieldsupport.dliflc.edu/products/mexican/qbm_co/mexican.pdf',
    use: 'Public-domain English guide to Mexican customs, religion, traditions, urban and rural life, and family etiquette (July 2016 edition). Text only (photos excluded); date-stamp political/economic figures to 2016.',
  },
  {
    id: 'r-fm-03',
    type: 'Books & readers',
    name: 'Colombia in Perspective (DLI Culture Guide)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Colombian',
    href: 'https://fieldsupport.dliflc.edu/products/cip/colombia/colombia.pdf',
    use: 'Public-domain English text overview of Colombian geography, history, economy, society, and security. Text only (photos excluded). Note: politics, economy, and security data reflect its ~2010 edition.',
  },
  {
    id: 'r-fm-04',
    type: 'Books & readers',
    name: 'Spanish-Colombia Cultural Orientation (DLI)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Colombian',
    href: 'https://fieldsupport.dliflc.edu/products/colombian/co_co/colombia_co_web.pdf',
    use: 'Public-domain English cultural orientation on Colombian profile, religion, traditions, and urban/rural life (March 2016 edition). Text only (photos excluded); political/economic context dated 2016.',
  },
  {
    id: 'r-fm-05',
    type: 'Books & readers',
    name: 'Venezuela in Perspective (DLI Culture Guide)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Venezuelan',
    href: 'https://fieldsupport.dliflc.edu/products/cip/venezuela/venezuela.pdf',
    use: 'Public-domain English text overview of Venezuelan geography, history, economy, and society (November 2011 edition). Text only (photos excluded); economic and political facts are dated to 2011.',
  },
  {
    id: 'r-fm-06',
    type: 'Books & readers',
    name: 'Spanish-Venezuela Cultural Orientation (DLI)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Venezuelan',
    href: 'https://fieldsupport.dliflc.edu/products/venezuelan/vn_co/venezuela.pdf',
    use: 'Public-domain English cultural orientation covering Venezuelan traditions, religion, urban life, and social etiquette (2015 edition). Text only (photos excluded); current-events section is dated 2013–2015.',
  },
  {
    id: 'r-fm-07',
    type: 'Books & readers',
    name: 'Spanish America Cultural Orientation (DLI)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Latin American',
    href: 'https://fieldsupport.dliflc.edu/products/spanish_america/qba_co/spanishamerica.pdf',
    use: 'Public-domain regional English overview of Spanish America: historical background, economic development, society, and political trends (July 2014 edition). Text only (photos excluded); stats dated 2014.',
  },
  {
    id: 'r-fm-08',
    type: 'Books & readers',
    name: 'Cuba in Perspective (DLI Culture Guide)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Cuban',
    href: 'https://fieldsupport.dliflc.edu/products/cip/cuba/cuba.pdf',
    use: 'Public-domain English text overview of Cuban geography, history, economy, and society (May 2014 edition). Text only (photos excluded); economic and political information reflects 2014.',
  },
  {
    id: 'r-fm-09',
    type: 'Books & readers',
    name: 'Peru in Perspective (DLI Culture Guide)',
    by: 'Defense Language Institute (DLIFLC)',
    level: 'All levels',
    region: 'Peruvian',
    href: 'https://fieldsupport.dliflc.edu/products/cip/Peru/Peru.pdf',
    use: 'Public-domain English text overview of Peruvian geography, history, economy, and society (March 2011 edition). Text only (photos excluded); economic and political context reflects 2011.',
  },
];

// --- Apply to data/phrasebook.json ---
const pb = readJson('phrasebook.json');
let pbAdded = 0;
let pbDoctorAdded = 0;
// Remove any prior run's fm/doc entries for idempotency
pb.situations = pb.situations.filter((s) => s.id !== 'at-the-doctor');
for (const sit of pb.situations) {
  sit.phrases = sit.phrases.filter((p) => !p.id.startsWith('pb-fm-'));
}
const existingPbEs = new Set(pb.situations.flatMap((s) => s.phrases.map((p) => normEs(p.es))));
for (const [sitId, phrases] of Object.entries(PHRASEBOOK_ADDITIONS)) {
  const sit = pb.situations.find((s) => s.id === sitId);
  if (!sit) throw new Error('Missing phrasebook situation: ' + sitId);
  for (const p of phrases) {
    const k = normEs(p.es);
    if (existingPbEs.has(k)) continue;
    existingPbEs.add(k);
    sit.phrases.push(p);
    pbAdded++;
  }
}
const docSit = { ...AT_THE_DOCTOR_SITUATION, phrases: [] };
for (const p of AT_THE_DOCTOR_SITUATION.phrases) {
  const k = normEs(p.es);
  if (existingPbEs.has(k)) continue;
  existingPbEs.add(k);
  docSit.phrases.push(p);
  pbDoctorAdded++;
}
// Insert at-the-doctor right after doctor-pharmacy
const docIdx = pb.situations.findIndex((s) => s.id === 'doctor-pharmacy');
if (docIdx >= 0) pb.situations.splice(docIdx + 1, 0, docSit);
else pb.situations.push(docSit);
writeJson('phrasebook.json', pb);

// --- Apply to data/dialogues.json ---
const dlg = readJson('dialogues.json');
dlg.dialogues = dlg.dialogues.filter((d) => !d.id.startsWith('dlg-fsi-'));
dlg.dialogues.push(...FSI_DIALOGUES);
writeJson('dialogues.json', dlg);

// --- Apply to data/drills.json ---
const drl = readJson('drills.json');
drl.drills = drl.drills.filter((d) => !d.id.startsWith('drill-fsi-'));
const existingDrlEs = new Set(drl.drills.map((d) => normEs(d.answerEs)));
let drlAdded = 0;
for (const d of FSI_DRILLS) {
  const k = normEs(d.answerEs);
  if (existingDrlEs.has(k)) continue;
  existingDrlEs.add(k);
  drl.drills.push(d);
  drlAdded++;
}
writeJson('drills.json', drl);

// --- Apply to data/listening.json ---
const lst = readJson('listening.json');
lst.passages = lst.passages.filter((p) => !p.id.startsWith('lis-tm-'));
lst.passages.push(...TM_PASSAGES);
writeJson('listening.json', lst);

// --- Apply to data/resources.json ---
const res = readJson('resources.json');
const filteredRes = res.filter((r) => !r.id.startsWith('r-fm-'));
const existingHrefs = new Set(filteredRes.map((r) => r.href));
let resAdded = 0;
for (const r of CULTURE_RESOURCES) {
  if (existingHrefs.has(r.href)) continue;
  existingHrefs.add(r.href);
  filteredRes.push(r);
  resAdded++;
}
writeJson('resources.json', filteredRes);

// --- Validate no duplicate IDs across all modified files ---
function assertUnique(label, ids) {
  const s = new Set();
  for (const id of ids) {
    if (s.has(id)) throw new Error(`Duplicate ID in ${label}: ${id}`);
    s.add(id);
  }
}
assertUnique('phrasebook situations', pb.situations.map((s) => s.id));
assertUnique('phrasebook phrases', pb.situations.flatMap((s) => s.phrases.map((p) => p.id)));
assertUnique('dialogues', dlg.dialogues.map((d) => d.id));
assertUnique('dialogue lines', dlg.dialogues.flatMap((d) => d.lines.map((l) => l.id)));
assertUnique('drills', drl.drills.map((d) => d.id));
assertUnique('listening passages', lst.passages.map((p) => p.id));
assertUnique('listening sentences', lst.passages.flatMap((p) => p.sentences.map((s) => s.id)));
assertUnique('resources', filteredRes.map((r) => r.id));

console.log(JSON.stringify({
  phrasebookBasicAdded: pbAdded,
  phrasebookDoctorAdded: pbDoctorAdded,
  phrasebookTotalAdded: pbAdded + pbDoctorAdded,
  dialoguesAdded: FSI_DIALOGUES.length,
  dialogueLinesAdded: FSI_DIALOGUES.reduce((a, d) => a + d.lines.length, 0),
  drillsAdded: drlAdded,
  listeningPassagesAdded: TM_PASSAGES.length,
  listeningSentencesAdded: TM_PASSAGES.reduce((a, p) => a + p.sentences.length, 0),
  resourcesAdded: resAdded,
}, null, 2));
