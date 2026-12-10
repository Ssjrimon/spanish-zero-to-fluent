import { conjugate } from './conjugate.mjs';
import { VERBS } from './verbs.mjs';
const T = Object.fromEntries(VERBS.map(([v, , o]) => [v, conjugate(v, o)]));
// hand-checked reference forms: verb.tense.index = form
const CHECK = `
tener present 1 tienes|tener present 3 tenemos|tener preterite 2 tuvo|tener future 0 tendré|tener subjunctive 3 tengamos|tener imperative tú ten
hacer present 0 hago|hacer preterite 2 hizo|hacer preterite 4 hicieron|hacer subjunctive 0 haga|hacer participle - hecho|hacer conditional 0 haría
poder present 0 puedo|poder present 3 podemos|poder preterite 0 pude|poder subjunctive 3 podamos|poder gerund - pudiendo
decir present 0 digo|decir present 1 dices|decir preterite 4 dijeron|decir subjunctive 3 digamos|decir gerund - diciendo|decir imperative tú di
seguir present 0 sigo|seguir present 2 sigue|seguir preterite 2 siguió|seguir subjunctive 0 siga|seguir subjunctive 3 sigamos|seguir gerund - siguiendo
conseguir present 0 consigo|conseguir preterite 4 consiguieron
pedir present 0 pido|pedir present 3 pedimos|pedir preterite 2 pidió|pedir subjunctive 3 pidamos|pedir gerund - pidiendo
sentir present 0 siento|sentir preterite 2 sintió|sentir subjunctive 3 sintamos|sentir gerund - sintiendo
dormir present 0 duermo|dormir preterite 4 durmieron|dormir subjunctive 3 durmamos|dormir gerund - durmiendo
morir participle - muerto|morir preterite 2 murió
jugar present 0 juego|jugar present 3 jugamos|jugar preterite 0 jugué|jugar subjunctive 0 juegue|jugar subjunctive 3 juguemos
empezar present 0 empiezo|empezar preterite 0 empecé|empezar subjunctive 0 empiece|empezar subjunctive 3 empecemos
almorzar present 0 almuerzo|almorzar preterite 0 almorcé|almorzar subjunctive 0 almuerce|almorzar subjunctive 3 almorcemos
buscar preterite 0 busqué|buscar subjunctive 0 busque|buscar subjunctive 3 busquemos
llegar preterite 0 llegué|llegar subjunctive 3 lleguemos|pagar subjunctive 0 pague
conocer present 0 conozco|conocer subjunctive 0 conozca|conocer subjunctive 3 conozcamos|conocer preterite 0 conocí
parecer present 0 parezco|ofrecer present 0 ofrezco|nacer present 0 nazco|pertenecer present 0 pertenezco
conducir present 0 conduzco|conducir preterite 0 conduje|conducir preterite 4 condujeron|conducir subjunctive 0 conduzca
producir preterite 2 produjo
construir present 0 construyo|construir present 3 construimos|construir present 4 construyen|construir preterite 2 construyó|construir gerund - construyendo|construir subjunctive 0 construya
elegir present 0 elijo|elegir present 1 eliges|elegir subjunctive 0 elija|elegir subjunctive 3 elijamos|elegir preterite 2 eligió
leer preterite 2 leyó|leer preterite 4 leyeron|leer preterite 1 leíste|leer gerund - leyendo|leer participle - leído
creer preterite 2 creyó|creer gerund - creyendo|caer present 0 caigo|caer preterite 2 cayó|caer gerund - cayendo|caer participle - caído
traer present 0 traigo|traer preterite 0 traje|traer preterite 4 trajeron|traer gerund - trayendo|traer participle - traído
oír preterite 2 oyó|oír preterite 4 oyeron|oír subjunctive 0 oiga|oír future 0 oiré|oír gerund - oyendo|oír participle - oído|oír imperfect 0 oía
venir present 1 vienes|venir preterite 0 vine|venir preterite 2 vino|venir future 0 vendré|venir imperative tú ven
salir present 0 salgo|salir future 0 saldré|salir imperative tú sal|salir subjunctive 3 salgamos
volver participle - vuelto|volver present 3 volvemos|volver subjunctive 0 vuelva
ser imperative tú sé|ser imperative usted sea|ir imperative nosotros vamos|ir imperative tú ve
querer preterite 0 quise|querer future 0 querré|saber preterite 2 supo|saber subjunctive 0 sepa
estar preterite 4 estuvieron|andar preterite 0 anduve
poner preterite 2 puso|poner participle - puesto|poner imperative tú pon
mantener present 0 mantengo|mantener present 1 mantienes|mantener preterite 0 mantuve
ver imperfect 0 veía|ver participle - visto|dar preterite 2 dio
escribir participle - escrito|abrir participle - abierto|romper participle - roto
repetir present 0 repito|repetir preterite 2 repitió|preferir preterite 4 prefirieron|servir gerund - sirviendo
cerrar present 2 cierra|cerrar imperative tú cierra|cerrar imperative no tú no cierres
hablar imperative usted hable|comer imperative ustedes coman|vivir imperative no tú no vivas
estudiar present 0 estudio|cambiar subjunctive 0 cambie|enviar present 0 envío
haber present 2 ha|haber subjunctive 0 haya|haber future 0 habré
`.trim().split(/\n|\|/).map((s) => s.trim()).filter(Boolean);
let fail = 0;
for (const line of CHECK) {
  const parts = line.split(' ');
  const [v, tense] = parts;
  let got, want;
  if (tense === 'imperative') { const key = parts[2] === 'no' ? 'no tú' : parts[2]; want = parts.slice(parts[2] === 'no' ? 4 : 3).join(' '); got = T[v].imperative[key]; }
  else if (parts[2] === '-') { got = T[v][tense]; want = parts[3]; }
  else { got = T[v][tense][+parts[2]]; want = parts[3]; }
  if (got !== want) { fail++; console.log(`FAIL ${line}: got ${got}`); }
}
console.log(`${CHECK.length - fail}/${CHECK.length} reference forms OK`);
process.exitCode = fail ? 1 : 0;
