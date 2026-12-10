// Shadowing: stage -> [es, en, focus]. focus: vowels | rr | r | linking | stress | intonation | jota | ll-y | d | b-v | rhythm | ñ
export const shadowing = {
  0: [
    ['Hola, ¿cómo estás?', 'Hi, how are you?', 'intonation'],
    ['Me llamo Simon.', 'My name is Simon.', 'vowels'],
    ['Mucho gusto.', 'Nice to meet you.', 'vowels'],
    ['Buenos días, señora.', 'Good morning, ma’am.', 'ñ'],
    ['Perro, carro, arroz.', 'Dog, car, rice.', 'rr'],
    ['Pero, caro, para.', 'But, expensive, for.', 'r'],
    ['Hasta mañana.', 'See you tomorrow.', 'linking'],
    ['¿De dónde eres?', 'Where are you from?', 'intonation'],
  ],
  1: [
    ['Mi casa es tu casa.', 'My house is your house.', 'linking'],
    ['La mesa está en la cocina.', 'The table is in the kitchen.', 'vowels'],
    ['Estoy muy cansado.', 'I am very tired.', 'stress'],
    ['Tengo una hermana y un hermano.', 'I have a sister and a brother.', 'linking'],
    ['El agua está fría.', 'The water is cold.', 'stress'],
    ['Vivo en la ciudad.', 'I live in the city.', 'd'],
    ['Bebo vino, no cerveza.', 'I drink wine, not beer.', 'b-v'],
    ['¿Puedes ayudarme?', 'Can you help me?', 'intonation'],
  ],
  2: [
    ['Me gusta mucho la música.', 'I really like music.', 'stress'],
    ['Ayer comí con mis amigos.', 'Yesterday I ate with my friends.', 'stress'],
    ['Hablé, hablo, hablaré.', 'I spoke, I speak, I will speak.', 'stress'],
    ['Me levanto a las siete.', 'I get up at seven.', 'linking'],
    ['Lo conozco desde hace años.', 'I have known him for years.', 'rhythm'],
    ['Juan juega en el jardín.', 'Juan plays in the garden.', 'jota'],
    ['Yo llamo a mi hermana.', 'I call my sister.', 'll-y'],
    ['¿Se lo diste a ella?', 'Did you give it to her?', 'intonation'],
  ],
  3: [
    ['Cuando era niño, jugaba en la calle.', 'When I was a child, I played in the street.', 'rhythm'],
    ['El ferrocarril corre rápido.', 'The railroad runs fast.', 'rr'],
    ['Lo hice por ti, para ti.', 'I did it because of you, for you.', 'linking'],
    ['Es la mejor ciudad del mundo.', 'It is the best city in the world.', 'd'],
    ['No hay nadie en la oficina.', 'There is no one in the office.', 'linking'],
    ['¡Cierra la puerta, por favor!', 'Close the door, please!', 'intonation'],
    ['He vivido aquí tres años.', 'I have lived here three years.', 'b-v'],
    ['Ya había salido cuando llegaste.', 'I had already left when you arrived.', 'rhythm'],
  ],
  4: [
    ['Mañana iremos a la playa.', 'Tomorrow we will go to the beach.', 'stress'],
    ['Me encantaría ir contigo.', 'I would love to go with you.', 'rr'],
    ['¿Qué harías en mi lugar?', 'What would you do in my place?', 'intonation'],
    ['Lo que necesito es descansar.', 'What I need is to rest.', 'linking'],
    ['Para entonces habré terminado.', 'By then I will have finished.', 'stress'],
    ['Según las noticias, va a llover.', 'According to the news, it is going to rain.', 'rhythm'],
    ['Podríamos vernos el sábado.', 'We could see each other on Saturday.', 'b-v'],
    ['Aunque estaba cansado, siguió trabajando.', 'Although he was tired, he kept working.', 'linking'],
  ],
  5: [
    ['Espero que tengas un buen viaje.', 'I hope you have a good trip.', 'linking'],
    ['Si tuviera tiempo, aprendería a bailar.', 'If I had time, I would learn to dance.', 'rhythm'],
    ['Es importante que lleguemos temprano.', 'It is important that we arrive early.', 'stress'],
    ['Ojalá que no llueva mañana.', 'I hope it does not rain tomorrow.', 'll-y'],
    ['No creo que sea tan difícil.', 'I do not think it is that difficult.', 'intonation'],
    ['Me alegro de que hayas venido.', 'I am glad you came.', 'linking'],
    ['En mi opinión, deberíamos esperar.', 'In my opinion, we should wait.', 'rhythm'],
    ['Erre con erre, cigarro; erre con erre, barril.', 'R with R, cigar; R with R, barrel (tongue twister).', 'rr'],
  ],
  m: [
    ['¿Mande? No le escuché.', 'Pardon? I did not hear you.', 'intonation'],
    ['Ahorita vengo, un momentito.', 'I will be right back, just a moment.', 'rhythm'],
    ['¡Órale, qué padre!', 'Wow, how cool!', 'intonation'],
    ['¿Qué onda? ¿Cómo andas?', 'What is up? How are you doing?', 'intonation'],
    ['Está bien rico el elote.', 'The corn is really tasty.', 'rr'],
    ['Voy a tomar el camión.', 'I am going to take the bus.', 'linking'],
    ['Me regala un cafecito, por favor.', 'Could I have a little coffee, please.', 'stress'],
    ['Ya mero llegamos a Xochimilco.', 'We are almost at Xochimilco.', 'jota'],
  ],
};

// Dictation: stage -> [es, en, extraAccepted?] (easy to hard). Matching ignores punctuation, accents and case.
export const dictation = {
  0: [
    ['Hola.', 'Hello.'], ['Gracias.', 'Thank you.'], ['Buenos días.', 'Good morning.'], ['Me llamo Ana.', 'My name is Ana.'], ['¿Cómo estás?', 'How are you?'],
    ['Mucho gusto.', 'Nice to meet you.'], ['Hoy es lunes.', 'Today is Monday.'], ['Son las tres.', 'It is three o’clock.'], ['No entiendo.', 'I do not understand.'], ['¿Dónde está el baño?', 'Where is the bathroom?'],
  ],
  1: [
    ['Soy de México.', 'I am from Mexico.'], ['Tengo un perro.', 'I have a dog.'], ['La casa es grande.', 'The house is big.'], ['Estoy en casa.', 'I am at home.'], ['Ella es profesora.', 'She is a teacher.', ['Es profesora.']],
    ['Vivimos en Texas.', 'We live in Texas.', ['Nosotros vivimos en Texas.']], ['Mi hermana está cansada.', 'My sister is tired.'], ['¿Cuánto cuesta el libro?', 'How much does the book cost?'], ['Estoy estudiando español.', 'I am studying Spanish.'], ['Voy a comer con mis amigos.', 'I am going to eat with my friends.'],
  ],
  2: [
    ['Me gusta el café.', 'I like coffee.'], ['Te llamo mañana.', 'I will call you tomorrow.'], ['Ayer fui al mercado.', 'Yesterday I went to the market.'], ['No lo conozco.', 'I do not know him.'], ['Me levanto a las siete.', 'I get up at seven.'],
    ['Quiero pedir la cuenta.', 'I want to ask for the check.'], ['¿Se lo diste a tu mamá?', 'Did you give it to your mom?'], ['El sábado jugamos fútbol.', 'On Saturday we played soccer.'], ['Sé hablar un poco de español.', 'I know how to speak a little Spanish.'], ['Anoche me acosté muy tarde.', 'Last night I went to bed very late.'],
  ],
  3: [
    ['Cuando era niño, vivía en Puebla.', 'When I was a child, I lived in Puebla.'], ['Este regalo es para ti.', 'This gift is for you.'], ['Ella es más alta que yo.', 'She is taller than I am.'], ['No hay nadie aquí.', 'There is nobody here.'], ['Cierra la ventana, por favor.', 'Close the window, please.'],
    ['He comido demasiado.', 'I have eaten too much.'], ['Gracias por tu ayuda.', 'Thanks for your help.'], ['Llovía cuando salimos del cine.', 'It was raining when we left the cinema.'], ['Nunca había visto algo así.', 'I had never seen anything like that.'], ['No se lo digas a nadie.', 'Do not tell anyone.'],
  ],
  4: [
    ['Mañana iré al médico.', 'Tomorrow I will go to the doctor.'], ['¿Podrías ayudarme?', 'Could you help me?'], ['Lo que quiero es dormir.', 'What I want is to sleep.'], ['Me gustaría viajar más.', 'I would like to travel more.'], ['Para el lunes habré terminado.', 'By Monday I will have finished.'],
    ['¿Qué harías con un millón de pesos?', 'What would you do with a million pesos?'], ['Según el pronóstico, hará calor.', 'According to the forecast, it will be hot.'], ['Aunque es caro, vale la pena.', 'Although it is expensive, it is worth it.'], ['Dijo que vendría a las ocho.', 'He said he would come at eight.'], ['No sé lo que pasó anoche.', 'I do not know what happened last night.'],
  ],
  5: [
    ['Espero que estés bien.', 'I hope you are well.'], ['Quiero que vengas conmigo.', 'I want you to come with me.'], ['Ojalá que haga buen tiempo.', 'I hope the weather is nice.'], ['Es posible que llegue tarde.', 'It is possible that I will arrive late.'], ['Dudo que sea verdad.', 'I doubt it is true.'],
    ['Si tuviera dinero, viajaría.', 'If I had money, I would travel.'], ['Me alegro de que hayas venido.', 'I am glad you came.'], ['Te lo explico para que lo entiendas.', 'I will explain it so that you understand.'], ['Si hubiera sabido, te habría llamado.', 'If I had known, I would have called you.'], ['Busco a alguien que hable japonés.', 'I am looking for someone who speaks Japanese.'],
  ],
  m: [
    ['¿Mande?', 'Pardon?'], ['¿Bueno?', 'Hello? (phone)'], ['Ahorita vengo.', 'I will be right back.'], ['¡Qué padre!', 'How cool!'], ['Sale, nos vemos.', 'OK, see you.'],
    ['¿Me regala una servilleta?', 'Could I have a napkin?'], ['La neta, no sé.', 'Honestly, I do not know.'], ['Voy a tomar el camión.', 'I am going to take the bus.'], ['¿Qué onda? ¿Cómo andas?', 'What is up? How are you doing?'], ['Ya mero termino la chamba.', 'I am almost done with work.'],
  ],
};
