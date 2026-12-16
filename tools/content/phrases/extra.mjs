// New phrasebook material from "500 Frases y Palabras Diarias" (src phrases500) and the
// "Spanish Cheat Sheet for Real-Life Scenarios" PDF (src cheatsheet).
// Row: situation|es|en|stage|src|note   (note optional; src may be "phrases500+cheatsheet")
// Spanish corrected to natural Latin American usage; duplicates of existing phrases are skipped by the build.
export const newSituations = [
  { id: 'stuck', titleEn: 'When you are stuck or need clarification', titleEs: 'Cuando no sabes qué decir' },
  { id: 'correcting', titleEn: 'Correcting yourself', titleEs: 'Corregirte' },
  { id: 'opinions', titleEn: 'Opinions and agreeing', titleEs: 'Opiniones y acuerdos' },
  { id: 'feelings', titleEn: 'Feelings and reactions', titleEs: 'Sentimientos y reacciones' },
  { id: 'plans', titleEn: 'Plans and invitations', titleEs: 'Planes e invitaciones' },
  { id: 'weather', titleEn: 'Weather', titleEs: 'El clima' },
  { id: 'work', titleEn: 'Work and studies', titleEs: 'Trabajo y estudios' },
  { id: 'family', titleEn: 'Family and relationships', titleEs: 'Familia y relaciones' },
  { id: 'fillers', titleEn: 'Fillers and connectors', titleEs: 'Muletillas y conectores' },
];
export default `
greetings|Oye.|Hey.|0|phrases500+cheatsheet|Casual way to get a friend's attention.
greetings|¿Qué pasa?|What is up?|0|phrases500|
greetings|Estoy bien.|I am good.|0|phrases500|
greetings|Estoy genial.|I am great.|0|phrases500|
greetings|Estoy ocupado.|I am busy.|0|phrases500|
greetings|Este es mi amigo.|This is my friend.|0|phrases500|Use esta es mi amiga for a woman.
greetings|Este es mi novio.|This is my boyfriend.|1|phrases500|Use esta es mi novia for a girlfriend.
stuck|¿Perdón?|Sorry? What?|0|phrases500+cheatsheet|Asking someone to repeat.
stuck|¿Cómo?|What? I did not catch that.|0|phrases500+cheatsheet|Asking someone to repeat.
stuck|¿Qué?|What?|0|phrases500+cheatsheet|Blunter than ¿Cómo? or ¿Perdón?
stuck|Entiendo.|I understand.|0|cheatsheet|
stuck|¿Cómo se dice … en español?|How do you say … in Spanish?|0|phrases500+cheatsheet|
stuck|¿Me podrías decir…?|Could you tell me…?|1|phrases500|
stuck|¿Sabes…?|Do you know…?|1|phrases500|
stuck|No sé.|I do not know.|0|phrases500+cheatsheet|
stuck|No tengo ni idea.|I have no idea.|1|phrases500+cheatsheet|
stuck|Ni idea.|No idea.|1|cheatsheet|
stuck|¿Tiene sentido?|Does that make sense?|2|phrases500|
stuck|¿Me puedes ayudar?|Can you help me?|0|phrases500|
stuck|¿Podrías…?|Could you…?|1|phrases500|
stuck|Espera.|Hold on.|0|phrases500|
stuck|Un segundo.|One second.|0|phrases500|
stuck|Dame un minuto.|Give me a minute.|0|phrases500|
stuck|Ten paciencia.|Be patient.|1|phrases500|
stuck|¿Disculpe?|Excuse me?|1|cheatsheet|Getting a waiter's or stranger's attention.
correcting|Quiero decir…|I mean…|1|cheatsheet|
correcting|Quise decir…|I meant…|2|cheatsheet|
correcting|¡Eso es lo que quería decir!|That is what I meant!|2|cheatsheet|
correcting|Recordé.|I remembered.|1|phrases500|
correcting|Olvidé.|I forgot.|1|phrases500|
correcting|Correcto.|Correct.|0|phrases500|
correcting|Eso es.|That is right.|0|phrases500|
correcting|Incorrecto.|Incorrect.|0|phrases500|
correcting|Eso es incorrecto.|That is wrong.|1|phrases500|
greetings|Por favor.|Please.|0|phrases500+cheatsheet|
greetings|Gracias.|Thank you.|0|phrases500+cheatsheet|
greetings|Muchas gracias.|Thank you very much.|0|cheatsheet|
greetings|Muchísimas gracias.|Thank you so much.|0|cheatsheet|
greetings|De nada.|You are welcome.|0|phrases500+cheatsheet|
greetings|Con mucho gusto.|You are welcome.|1|cheatsheet|Common polite reply in Mexico.
greetings|Te lo agradezco.|I appreciate it.|1|phrases500|
greetings|Claro que sí.|Of course.|0|phrases500|
greetings|No hay problema.|No problem.|0|phrases500+cheatsheet|
greetings|¡Claro!|Sure!|0|phrases500|
greetings|Lo siento.|Sorry.|0|phrases500+cheatsheet|
greetings|Está bien.|It is okay.|0|phrases500+cheatsheet|
greetings|No te preocupes.|Do not worry.|0|phrases500+cheatsheet|Informal (tú).
greetings|No se preocupe.|Do not worry.|1|cheatsheet|Formal (usted).
greetings|No es nada.|It is nothing.|1|cheatsheet|Reply to an apology: no big deal.
greetings|Perdóname.|Forgive me.|1|phrases500|
greetings|Perdone.|Excuse me.|1|cheatsheet|Formal; squeezing past people, interrupting, or noticing a mistake.
greetings|Disculpe.|Excuse me.|1|cheatsheet|Formal; approaching someone or apologizing.
greetings|De acuerdo.|Agreed.|1|cheatsheet|Ok, dale, de acuerdo all mean okay.
greetings|Dale.|Okay, go ahead.|1|cheatsheet|Casual okay.
opinions|¿Qué opinas de…?|What do you think about…?|1|phrases500|
opinions|Pienso que…|I think…|1|phrases500|
opinions|Opino que…|In my opinion…|2|phrases500|
opinions|Exacto.|Exactly.|1|phrases500|
opinions|Estoy de acuerdo.|I agree.|1|phrases500|
opinions|Creo que no.|I do not think so.|1|phrases500|
opinions|Pero…|But…|0|phrases500|
opinions|Estoy seguro.|I am certain.|1|phrases500|
opinions|No tengo duda.|I have no doubt.|2|phrases500|
opinions|Probablemente no.|Probably not.|1|phrases500|
opinions|Esto es bueno.|This is good.|0|phrases500|
opinions|Esto es malo.|This is bad.|0|phrases500|
opinions|Esto es fácil.|This is easy.|0|phrases500|
opinions|Esto es difícil.|This is hard.|0|phrases500|
opinions|Esto es interesante.|This is interesting.|1|phrases500|
opinions|¡Qué fascinante!|How fascinating!|2|phrases500|
opinions|¡Bien hecho!|Well done!|1|phrases500|
opinions|¡Buen trabajo!|Great job!|1|phrases500|
opinions|Funciona.|That works.|1|cheatsheet|
opinions|¡Eso es!|That is it!|1|cheatsheet|
opinions|¡Comencemos!|Let us start!|1|cheatsheet|
feelings|¡Genial!|Awesome!|0|phrases500+cheatsheet|
feelings|¡Me parece bien!|Sounds good!|1|phrases500|
feelings|¿De veras?|Really?|1|phrases500|
feelings|¡No puede ser!|No way!|1|phrases500|
feelings|No te creo.|I do not believe you.|1|phrases500|
feelings|Estoy tan contento.|I am so happy.|1|phrases500|
feelings|Estoy triste.|I am sad.|0|phrases500|
feelings|Estoy aburrido.|I am bored.|1|phrases500|
feelings|Esto es aburrido.|This is boring.|1|phrases500|
feelings|¿Estás bien?|Are you okay?|0|phrases500|
feelings|¿Todo bien?|Everything okay?|0|phrases500|
feelings|Eso es decepcionante.|That is disappointing.|2|phrases500|
feelings|Qué lástima.|What a shame.|1|phrases500|
feelings|Estoy cansado.|I am tired.|0|phrases500|
feelings|Estoy agotado.|I am exhausted.|1|phrases500|
feelings|Te lo prometo.|I promise.|1|phrases500|
feelings|Te lo juro.|I swear.|1|phrases500|
feelings|No quiero hablar de eso.|I do not want to talk about it.|1|phrases500|
feelings|¡Buena suerte!|Good luck!|0|phrases500|
feelings|Mala suerte.|Bad luck.|1|phrases500|
feelings|Estoy preocupado de que…|I am worried that…|2|phrases500|
feelings|Te ves bien.|You look nice.|1|phrases500|
feelings|Te ves muy bien.|You look really good.|1|phrases500|
feelings|Eres muy bueno para…|You are really good at…|2|phrases500|
feelings|¡Guau!|Wow!|0|cheatsheet|
feelings|¡Uf!|Geez!|1|cheatsheet|
feelings|Ya veo.|I see.|1|cheatsheet|
feelings|Lo sé.|I know.|0|cheatsheet|
feelings|Yo también.|Me too.|0|cheatsheet|
feelings|Yo tampoco.|Me neither.|1|cheatsheet|
feelings|Ajá.|Uh-huh, yeah.|0|cheatsheet|A listening sound in conversation.
feelings|Ah, sí.|Oh, yes.|0|cheatsheet|
plans|Estoy yendo a…|I am going to…|1|phrases500|
plans|Voy a…|I am going to…|0|phrases500|
plans|Quiero ir a…|I want to go to…|0|phrases500|
plans|Tal vez…|Maybe…|1|phrases500|
plans|Me encanta…|I love…|0|phrases500|
plans|Te quiero.|I love you.|1|phrases500|Affectionate; common with family and partners.
plans|Te amo.|I love you.|1|phrases500|Stronger, romantic.
plans|Me gusta…|I like…|0|phrases500|
plans|Me gusta mucho…|I really like…|0|phrases500|
plans|No me gusta…|I do not like…|0|phrases500|
plans|Tal vez podríamos…|Maybe we could…|2|phrases500|
plans|¿Estás libre…?|Are you free…?|1|phrases500|
plans|¿Quieres…?|Do you want to…?|0|phrases500|
plans|¿Quieres algo de comer?|Do you want something to eat?|0|phrases500|
plans|¿Quieres algo de beber?|Do you want something to drink?|0|phrases500|
plans|Yo invito.|It is on me.|1|phrases500|Also yo pago.
plans|Estoy esperando a mi amigo.|I am waiting for my friend.|1|cheatsheet|
plans|Voy a encontrarme con mi amigo.|I am meeting my friend.|1|cheatsheet|
plans|Te espero adentro.|I will wait for you inside.|1|cheatsheet|Or afuera: outside.
plans|Ya voy.|I am on my way.|1|cheatsheet|
plans|Estoy aquí.|I am here.|0|cheatsheet|
plans|Ya vuelvo.|I will be right back.|1|cheatsheet|Also ya vengo.
weather|Hoy hace frío.|It is cold today.|0|phrases500|
weather|Hoy hace calor.|It is hot today.|0|phrases500|
weather|Está nublado.|It is cloudy.|0|phrases500|
weather|Está soleado.|It is sunny.|0|phrases500|
weather|Hay niebla.|It is foggy.|1|phrases500|
weather|Está húmedo.|It is humid.|1|phrases500|
weather|Está lloviznando.|It is drizzling.|1|phrases500|
weather|Está lloviendo.|It is raining.|0|phrases500|
weather|Está lloviendo a cántaros.|It is raining cats and dogs.|2|phrases500|
work|¿Cuál es tu trabajo?|What is your job?|1|phrases500|
work|¿Dónde trabajas?|Where do you work?|1|phrases500|
work|Trabajo en…|I work at…|0|phrases500|
work|Mi trabajo es…|My job is…|1|phrases500|
work|No tengo trabajo.|I do not have a job.|1|phrases500|
work|Soy estudiante.|I am a student.|0|phrases500|
work|Estoy buscando trabajo.|I am looking for a job.|1|phrases500|
work|Tengo mi propio negocio.|I have my own business.|2|phrases500|
work|Estoy jubilado.|I am retired.|1|phrases500|
family|Tengo novio.|I have a boyfriend.|1|phrases500|
family|Tengo novia.|I have a girlfriend.|1|phrases500|
family|Soy soltero.|I am single.|1|phrases500|
family|Estoy casado.|I am married.|1|phrases500|
family|Estoy divorciado.|I am divorced.|1|phrases500|
family|Soy joven.|I am young.|0|phrases500|
family|Soy de mediana edad.|I am middle-aged.|1|phrases500|
family|Soy viejo.|I am old.|0|phrases500|
family|Soy hijo único.|I am an only son.|1|phrases500|Soy hija única for a daughter.
family|Soy padre.|I am a father.|0|phrases500|
family|Soy madre.|I am a mother.|0|phrases500|
family|Soy abuelo.|I am a grandfather.|1|phrases500|
family|Soy abuela.|I am a grandmother.|1|phrases500|
family|Ella es inteligente.|She is smart.|0|phrases500|
family|Él es inteligente.|He is smart.|0|phrases500|
family|Ella es tonta.|She is dumb.|1|phrases500|
family|Él es tonto.|He is dumb.|1|phrases500|
family|Él es rico.|He is rich.|1|phrases500|
family|Ella es rica.|She is rich.|1|phrases500|
family|Él está quebrado.|He is broke.|2|phrases500|In Mexico also está sin dinero.
family|Ella está quebrada.|She is broke.|2|phrases500|
cafe-restaurant|Buenos días, ¿cuántos son?|Good morning, how many are in your party?|1|cheatsheet|What a host asks when you arrive.
cafe-restaurant|Buenos días, somos dos.|Good morning, there are two of us.|1|cheatsheet|
cafe-restaurant|¿Hay lugar para dos?|Is there room for two?|1|cheatsheet|
cafe-restaurant|¿Podríamos sentarnos allí?|Could we sit over there?|2|cheatsheet|
cafe-restaurant|¿Se necesita reservación?|Do you need a reservation?|2|cheatsheet|
cafe-restaurant|¿Cómo le puedo ayudar?|How can I help you?|1|cheatsheet|Said by staff.
cafe-restaurant|¿En qué le puedo servir?|How can I serve you?|1|cheatsheet|Said by staff.
cafe-restaurant|¿Qué desea?|What would you like?|1|cheatsheet|Said by staff.
cafe-restaurant|¿Alguien lo está atendiendo?|Is anyone helping you?|2|cheatsheet|Said by staff.
cafe-restaurant|¿Ya decidió?|Have you decided?|1|cheatsheet|Said by the server.
cafe-restaurant|Dígame.|Tell me.|1|cheatsheet|Staff inviting your order; also Hello? on the phone.
cafe-restaurant|Voy a pedir…|I am going to order…|1|cheatsheet|
cafe-restaurant|Voy a tomar…|I will have…|1|cheatsheet|
cafe-restaurant|Y también voy a pedir…|And I am also going to order…|1|cheatsheet|
cafe-restaurant|¿Eso es todo?|Is that all?|1|cheatsheet|
cafe-restaurant|No, eso es todo.|No, that is all.|1|cheatsheet|
cafe-restaurant|No, eso sería todo.|No, that would be all.|2|cheatsheet|
cafe-restaurant|¿Se lo caliento?|Shall I heat it up for you?|2|cheatsheet|Heard at counters and bakeries.
cafe-restaurant|¿Para llevar o para comer aquí?|To go or to eat here?|1|cheatsheet|
cafe-restaurant|¿Necesita cubiertos?|Do you need silverware?|1|cheatsheet|
cafe-restaurant|¿Necesita bolsa?|Do you need a bag?|1|cheatsheet|
cafe-restaurant|Lo mismo.|The same.|1|cheatsheet|
cafe-restaurant|¿Quiere otra cerveza?|Would you like another beer?|1|cheatsheet|
cafe-restaurant|Sí, quisiera otra, gracias.|Yes, I would like another, thanks.|1|cheatsheet|
cafe-restaurant|¿El baño, por favor?|The restroom, please?|0|cheatsheet|
cafe-restaurant|¿Puedo usar el baño?|Can I use the restroom?|1|cheatsheet|
cafe-restaurant|Hay que consumir algo.|You have to buy something.|2|cheatsheet|Sometimes said when you ask to use a cafe restroom.
cafe-restaurant|¿Cómo va a pagar?|How will you pay?|1|cheatsheet|
cafe-restaurant|¿Efectivo?|Cash?|1|cheatsheet|
cafe-restaurant|Como usted quiera.|However you like.|2|cheatsheet|
cafe-restaurant|Voy a pagar todo.|I am paying for everything.|1|cheatsheet|
cafe-restaurant|Vamos a pagar mitad y mitad.|We are splitting it half and half.|2|cheatsheet|
cafe-restaurant|Vamos a pagar por separado.|We are paying separately.|2|cheatsheet|
cafe-restaurant|¿Nos trae la cuenta, por favor?|Can we get the check, please?|1|phrases500+cheatsheet|
cafe-restaurant|Tengo hambre.|I am hungry.|0|phrases500|
cafe-restaurant|¿Qué hay de desayunar?|What is there for breakfast?|1|phrases500|
cafe-restaurant|¿Qué hay de comer?|What is there for lunch?|1|phrases500|
cafe-restaurant|¿Qué hay de cenar?|What is there for dinner?|1|phrases500|
cafe-restaurant|Esto está sabroso.|This is tasty.|1|phrases500|
cafe-restaurant|Esto está delicioso.|This is delicious.|1|phrases500|
cafe-restaurant|Estoy lleno.|I am full.|1|phrases500|
shopping|¿Tiene…?|Do you have…?|0|phrases500|
shopping|¿Dónde puedo encontrar…?|Where can I find…?|1|phrases500|
shopping|¿Está en oferta?|Is it on sale?|1|phrases500|
shopping|Lo quiero.|I want it.|0|phrases500|
shopping|Es caro.|It is expensive.|0|phrases500|
shopping|Es barato.|It is cheap.|0|phrases500|
shopping|Está en descuento.|It is discounted.|1|phrases500|
shopping|No dude en preguntarme si necesita algo.|Do not hesitate to ask me if you need anything.|3|cheatsheet|Said by store staff.
shopping|Quizás la próxima vez.|Maybe next time.|2|cheatsheet|
shopping|No, lo siento, no es lo que busco.|No, sorry, it is not what I am looking for.|2|cheatsheet|
shopping|Gracias, buen día.|Thanks, have a nice day.|0|cheatsheet|
shopping|¿Está formado en la fila?|Are you in line?|2|cheatsheet|In Mexico the line is la fila.
shopping|No, puede pasar.|No, go ahead.|1|cheatsheet|
shopping|Adelante.|Go ahead.|1|cheatsheet|
shopping|¿Quiere pasar adelante?|Do you want to go ahead?|2|cheatsheet|
shopping|¿Tiene tarjeta de cliente?|Do you have a store membership card?|2|cheatsheet|
shopping|¿Quiere su recibo?|Do you want your receipt?|1|cheatsheet|
shopping|No, no lo necesito.|No, I do not need it.|1|cheatsheet|
shopping|No, así está bien.|No, that is fine.|1|cheatsheet|
fillers|Eh…|Um…|0|cheatsheet|Filler while thinking.
fillers|Pues…|Well…|1|cheatsheet|Very common filler, often ehh pues.
fillers|¿Eh?|Huh?|0|cheatsheet|
fillers|Y|And|0|cheatsheet|
fillers|O|Or|0|cheatsheet|
fillers|También|Also|0|cheatsheet|
fillers|Ahora|Now|0|cheatsheet|
fillers|Siempre|Always|0|cheatsheet|
fillers|Otra vez|Again|0|cheatsheet|
fillers|Ya no|Not anymore|1|cheatsheet|
fillers|Con|With|0|cheatsheet|
fillers|Sin|Without|0|cheatsheet|
fillers|Si|If|0|cheatsheet|
fillers|Sobre|About|1|cheatsheet|
fillers|Entonces|So, then|1|cheatsheet|
fillers|Mientras|While|1|cheatsheet|
fillers|Desde|Since, from|1|cheatsheet|
fillers|Como|Like, as|1|cheatsheet|
fillers|Muy|Very|0|cheatsheet|
fillers|Demasiado|Too much|1|cheatsheet|
fillers|Incluso|Even|2|cheatsheet|
fillers|Es que…|It is just that…|2|cheatsheet|Starts an explanation or excuse.
fillers|Esa cosa|That thing|1|cheatsheet|Placeholder when you forget a word.
fillers|De hecho|In fact|2|cheatsheet|
`;
