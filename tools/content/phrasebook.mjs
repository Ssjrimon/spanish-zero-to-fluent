// situations -> [es, en, stage]. stage = earliest course stage (0-5) or "m" (Mexican track) where the phrase fits.
export const situations = [
  { id: 'greetings', titleEn: 'Greetings and introductions', titleEs: 'Saludos y presentaciones', phrases: [
    ['Hola.', 'Hello.', 0], ['Buenos días.', 'Good morning.', 0], ['Buenas tardes.', 'Good afternoon.', 0], ['Buenas noches.', 'Good evening. / Good night.', 0],
    ['¿Cómo estás?', 'How are you? (informal)', 0], ['Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?', 0], ['Me llamo Simon.', 'My name is Simon.', 0], ['¿Cómo te llamas?', 'What is your name? (informal)', 0],
    ['Mucho gusto.', 'Nice to meet you.', 0], ['Igualmente.', 'Likewise.', 0], ['¿De dónde eres?', 'Where are you from?', 1], ['Soy de Estados Unidos.', 'I am from the United States.', 1],
    ['Nos vemos mañana.', 'See you tomorrow.', 2], ['Hasta luego.', 'See you later.', 0], ['Adiós.', 'Goodbye.', 0] ] },
  { id: 'cafe-restaurant', titleEn: 'Café and restaurant', titleEs: 'Café y restaurante', phrases: [
    ['Una mesa para dos, por favor.', 'A table for two, please.', 1], ['¿Me trae el menú, por favor?', 'Could you bring me the menu, please?', 2], ['Quisiera un café con leche.', 'I would like a coffee with milk.', 2], ['Me da un agua, por favor.', 'Could I have a water, please?', 1],
    ['¿Qué recomienda?', 'What do you recommend?', 2], ['No como carne.', 'I do not eat meat.', 1], ['Soy vegetariano.', 'I am vegetarian. (male speaker)', 1], ['Sin cebolla, por favor.', 'Without onion, please.', 2],
    ['Para llevar, por favor.', 'To go, please.', 2], ['Está muy rico.', 'It is delicious.', 1], ['Buen provecho.', 'Enjoy your meal.', 1], ['La cuenta, por favor.', 'The check, please.', 1],
    ['¿Se puede pagar con tarjeta?', 'Can I pay by card?', 2], ['¿Tiene algo sin gluten?', 'Do you have anything gluten-free?', 2] ] },
  { id: 'directions', titleEn: 'Directions', titleEs: 'Direcciones', phrases: [
    ['¿Dónde está el baño?', 'Where is the bathroom?', 1], ['¿Dónde está la estación?', 'Where is the station?', 1], ['Disculpe, ¿cómo llego al centro?', 'Excuse me, how do I get downtown?', 2], ['Está cerca.', 'It is near.', 1],
    ['Está lejos.', 'It is far.', 1], ['Siga todo derecho.', 'Go straight ahead. (formal)', 3], ['Gire a la derecha.', 'Turn right. (formal)', 3], ['Gire a la izquierda.', 'Turn left. (formal)', 3],
    ['Está a dos cuadras.', 'It is two blocks away.', 2], ['Está al lado del banco.', 'It is next to the bank.', 1], ['Está enfrente de la farmacia.', 'It is across from the pharmacy.', 2], ['¿Hay una farmacia por aquí?', 'Is there a pharmacy around here?', 2],
    ['¿Puede repetir, por favor?', 'Can you repeat that, please?', 2], ['Más despacio, por favor.', 'More slowly, please.', 0], ['No entiendo.', 'I do not understand.', 0] ] },
  { id: 'shopping', titleEn: 'Shopping', titleEs: 'De compras', phrases: [
    ['¿Cuánto cuesta?', 'How much does it cost?', 1], ['Es muy caro.', 'It is very expensive.', 1], ['Es muy barato.', 'It is very cheap.', 1], ['Solo estoy mirando.', 'I am just looking.', 2],
    ['Me lo llevo.', 'I will take it.', 2], ['¿Aceptan tarjeta?', 'Do you accept cards?', 2], ['¿Hay descuento?', 'Is there a discount?', 2], ['¿Tiene una talla más grande?', 'Do you have a bigger size?', 2],
    ['¿Tiene otro color?', 'Do you have another color?', 2], ['¿Dónde están los probadores?', 'Where are the fitting rooms?', 2], ['Quisiera probármelo.', 'I would like to try it on.', 3], ['Necesito una bolsa.', 'I need a bag.', 1],
    ['¿Puede darme el recibo?', 'Can you give me the receipt?', 2], ['¿A qué hora cierran?', 'What time do you close?', 2] ] },
  { id: 'airport-travel', titleEn: 'Airport and travel', titleEs: 'Aeropuerto y viajes', phrases: [
    ['Aquí está mi pasaporte.', 'Here is my passport.', 1], ['Tengo una reservación.', 'I have a reservation.', 1], ['¿A qué hora sale el vuelo?', 'What time does the flight leave?', 2], ['¿Dónde está la puerta de embarque?', 'Where is the boarding gate?', 2],
    ['Perdí mi maleta.', 'I lost my suitcase.', 2], ['Mi vuelo se retrasó.', 'My flight was delayed.', 3], ['Un boleto de ida y vuelta, por favor.', 'A round-trip ticket, please.', 2], ['¿Cuánto tarda el viaje?', 'How long does the trip take?', 2],
    ['¿Dónde puedo tomar un taxi?', 'Where can I take a taxi?', 2], ['¿Esta es la parada del autobús?', 'Is this the bus stop?', 1], ['Quiero cambiar mi boleto.', 'I want to change my ticket.', 2], ['No tengo nada que declarar.', 'I have nothing to declare.', 3],
    ['Voy de vacaciones.', 'I am going on vacation.', 2], ['Estoy aquí por trabajo.', 'I am here for work.', 2] ] },
  { id: 'doctor-pharmacy', titleEn: 'Doctor and pharmacy', titleEs: 'Médico y farmacia', phrases: [
    ['Necesito un médico.', 'I need a doctor.', 1], ['Me duele la cabeza.', 'My head hurts.', 2], ['Me duele el estómago.', 'My stomach hurts.', 2], ['Tengo fiebre.', 'I have a fever.', 2],
    ['Tengo tos.', 'I have a cough.', 2], ['Estoy enfermo.', 'I am sick. (male speaker)', 1], ['Me siento mareado.', 'I feel dizzy.', 2], ['Soy alérgico a la penicilina.', 'I am allergic to penicillin.', 2],
    ['¿Tiene algo para el dolor?', 'Do you have something for the pain?', 2], ['Necesito una receta.', 'I need a prescription.', 2], ['¿Cuántas veces al día debo tomarlo?', 'How many times a day should I take it?', 3], ['¿Dónde está la farmacia?', 'Where is the pharmacy?', 1],
    ['Me lastimé el pie.', 'I hurt my foot.', 3], ['¿Es grave?', 'Is it serious?', 2] ] },
  { id: 'hotel', titleEn: 'Hotel', titleEs: 'Hotel', phrases: [
    ['Tengo una reservación a nombre de Simon.', 'I have a reservation under the name Simon.', 2], ['¿Tiene una habitación libre?', 'Do you have a free room?', 2], ['Una habitación para dos personas.', 'A room for two people.', 2], ['Me quedo tres noches.', 'I am staying three nights.', 2],
    ['¿A qué hora es el desayuno?', 'What time is breakfast?', 2], ['¿Cuál es la contraseña del wifi?', 'What is the wifi password?', 3], ['¿A qué hora es la salida?', 'What time is check-out?', 2], ['¿Puedo dejar mis maletas aquí?', 'Can I leave my suitcases here?', 3],
    ['Necesito más toallas.', 'I need more towels.', 2], ['El aire acondicionado no funciona.', 'The air conditioning does not work.', 3], ['Mi habitación no tiene agua caliente.', 'My room has no hot water.', 3], ['¿Hay servicio a la habitación?', 'Is there room service?', 3],
    ['Quisiera una habitación más tranquila.', 'I would like a quieter room.', 3], ['¿Me puede llamar un taxi?', 'Can you call me a taxi?', 2], ['Gracias por todo.', 'Thanks for everything.', 1] ] },
  { id: 'emergencies', titleEn: 'Emergencies', titleEs: 'Emergencias', phrases: [
    ['¡Ayuda!', 'Help!', 0], ['Necesito ayuda, por favor.', 'I need help, please.', 1], ['Es una emergencia.', 'It is an emergency.', 1], ['¡Llame a la policía!', 'Call the police!', 2],
    ['Necesito una ambulancia.', 'I need an ambulance.', 2], ['Llame a un médico, por favor.', 'Call a doctor, please.', 2], ['¿Dónde está el hospital?', 'Where is the hospital?', 1], ['Me robaron la cartera.', 'They stole my wallet.', 3],
    ['Perdí mi pasaporte.', 'I lost my passport.', 2], ['Estoy perdido.', 'I am lost. (male speaker)', 1], ['Hay un accidente.', 'There is an accident.', 1], ['No puedo respirar.', 'I cannot breathe.', 2],
    ['Me siento mal.', 'I feel sick.', 1], ['¡Fuego!', 'Fire!', 1], ['¿Puede ayudarme?', 'Can you help me?', 1] ] },
  { id: 'small-talk', titleEn: 'Small talk', titleEs: 'Conversación casual', phrases: [
    ['¿A qué te dedicas?', 'What do you do for a living?', 2], ['Trabajo en una oficina.', 'I work in an office.', 1], ['Estoy aprendiendo español.', 'I am learning Spanish.', 2], ['Hablo un poco de español.', 'I speak a little Spanish.', 1],
    ['¿Cuántos años tienes?', 'How old are you?', 1], ['¿Tienes hermanos?', 'Do you have siblings?', 1], ['Tengo dos hermanos.', 'I have two siblings.', 1], ['Me gusta la música.', 'I like music.', 2],
    ['¿Qué haces en tu tiempo libre?', 'What do you do in your free time?', 3], ['¿Qué hiciste el fin de semana?', 'What did you do over the weekend?', 2], ['Hace buen tiempo hoy.', 'The weather is nice today.', 1], ['Hace mucho calor.', 'It is very hot.', 1],
    ['¡Qué bonito lugar!', 'What a pretty place!', 2], ['Fue un placer conocerte.', 'It was a pleasure to meet you.', 3], ['Nos vemos pronto.', 'See you soon.', 1] ] },
  { id: 'phone', titleEn: 'On the phone', titleEs: 'Por teléfono', phrases: [
    ['¿Bueno?', 'Hello? (answering the phone in Mexico)', 'm'], ['Hola, habla Simon.', 'Hello, this is Simon.', 2], ['¿Está Ana, por favor?', 'Is Ana there, please?', 2], ['¿Con quién hablo?', 'Who am I speaking with?', 3],
    ['Un momento, por favor.', 'One moment, please.', 1], ['No se escucha bien.', 'I cannot hear well.', 3], ['¿Puede hablar más despacio?', 'Can you speak more slowly?', 2], ['¿Puede repetir, por favor?', 'Can you repeat, please?', 2],
    ['Le llamo más tarde.', 'I will call you later. (formal)', 3], ['Me equivoqué de número.', 'I dialed the wrong number.', 3], ['¿Me puede devolver la llamada?', 'Can you call me back?', 3], ['Se cortó la llamada.', 'The call got cut off.', 3],
    ['Te mando un mensaje.', 'I will send you a message.', 3], ['Gracias por llamar.', 'Thanks for calling.', 2] ] },
];
