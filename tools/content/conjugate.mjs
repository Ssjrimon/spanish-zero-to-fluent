// Spanish verb conjugator for the beginner reference (Latin American: 5 persons, no vosotros).
// Regular patterns are generated; stem changes, spelling changes and irregulars are declared per verb
// in VERBS below and hand-checked by tools/content/conjugate.test.mjs.
export const PERSONS = ['yo', 'tú', 'él/ella/usted', 'nosotros', 'ellos/ellas/ustedes'];
const END = {
  present: { ar: ['o', 'as', 'a', 'amos', 'an'], er: ['o', 'es', 'e', 'emos', 'en'], ir: ['o', 'es', 'e', 'imos', 'en'] },
  preterite: { ar: ['é', 'aste', 'ó', 'amos', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'ieron'] },
  imperfect: { ar: ['aba', 'abas', 'aba', 'ábamos', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'ían'] },
  subj: { ar: ['e', 'es', 'e', 'emos', 'en'], er: ['a', 'as', 'a', 'amos', 'an'], ir: ['a', 'as', 'a', 'amos', 'an'] },
};
const FUT = ['é', 'ás', 'á', 'emos', 'án'], COND = ['ía', 'ías', 'ía', 'íamos', 'ían'];
const STRONG = ['e', 'iste', 'o', 'imos', 'ieron'];

// last-vowel stem change: 'ie' (e>ie), 'ue' (o>ue / u>ue), 'i' (e>i)
function changeStem(stem, ch) {
  const re = ch === 'ue' ? /([ou])([^aeiouáéíóú]*(?:(?<=[gq])u)?)$/ : /(e)([^aeiouáéíóú]*(?:(?<=[gq])u)?)$/;
  return stem.replace(re, (m, v, rest) => (ch === 'ie' ? 'ie' : ch === 'ue' ? 'ue' : 'i') + rest);
}
// -ir weak change in nosotros subj, 3rd-person preterite, gerund: e>i, o>u
const weak = (stem) => stem.replace(/([eo])([^aeiouáéíóú]*(?:(?<=[gq])u)?)$/, (m, v, r) => (v === 'e' ? 'i' : 'u') + r);

export function conjugate(inf, o = {}) {
  const cls = inf.slice(-2) === 'ír' ? 'ir' : inf.slice(-2);
  const stem = inf.slice(0, -2).replace(/í$/, 'i');
  const ch = o.stem; // 'ie' | 'ue' | 'i'
  const irWeak = cls === 'ir' && ch;
  const t = {};
  // ---- present ----
  t.present = END.present[cls].map((e, i) => (ch && i !== 3 ? changeStem(stem, ch) : stem) + e);
  if (o.yo) t.present[0] = o.yo;
  if (o.present) t.present = o.present;
  // spelling: -ger/-gir -> jo ; -guir -> go ; -cer/-cir after vowel -> zco ; -uir -> y
  if (!o.yo) {
    if (/[^u]g(er|ir)$/.test(inf) || /^g(er|ir)$/.test(inf.slice(-3))) t.present[0] = t.present[0].replace(/go$/, 'jo');
    if (/guir$/.test(inf)) t.present[0] = t.present[0].replace(/guo$/, 'go');
    if (/[aeiou]c(er|ir)$/.test(inf) && !o.noZco) t.present[0] = t.present[0].replace(/co$/, 'zco');
  }
  if (/[^gq]uir$/.test(inf)) t.present = t.present.map((f, i) => (i === 3 ? f : f.replace(/u([oae])/, 'uy$1').replace(/uy(o|es|e|en)$/, 'uy$1')));
  // ---- preterite ----
  if (o.pretStem) {
    const s = o.pretStem; const j = /j$/.test(s);
    t.preterite = STRONG.map((e, i) => (i === 4 && j ? s + 'eron' : i === 2 && s === 'hic' ? 'hizo' : s + e));
  } else {
    t.preterite = END.preterite[cls].map((e, i) => (irWeak && (i === 2 || i === 4) ? weak(changeStem(stem, '')) : stem) + e);
    if (irWeak) t.preterite = t.preterite.map((f, i) => (i === 2 || i === 4 ? weak(stem) + END.preterite.ir[i] : f));
    // vowel + er/ir: leyó, leyeron, leíste...
    if (/[aeo]$/.test(stem) && cls !== 'ar') {
      t.preterite = [stem + 'í', stem + 'íste', stem + 'yó', stem + 'ímos', stem + 'yeron'];
    }
    if (/[^gq]u$/.test(stem) && cls === 'ir') { t.preterite[2] = stem + 'yó'; t.preterite[4] = stem + 'yeron'; }
    // -car/-gar/-zar yo
    t.preterite[0] = t.preterite[0].replace(/cé$/, 'qué').replace(/gé$/, 'gué').replace(/zé$/, 'cé');
    if (/car$/.test(inf)) t.preterite[0] = stem.slice(0, -1) + 'qué';
    if (/gar$/.test(inf)) t.preterite[0] = stem + 'ué';
    if (/zar$/.test(inf)) t.preterite[0] = stem.slice(0, -1) + 'cé';
  }
  // ---- imperfect ----
  t.imperfect = END.imperfect[cls].map((e) => stem + e);
  // ---- future / conditional ----
  const fs = o.futStem || inf.replace(/ír$/, 'ir');
  t.future = FUT.map((e) => fs + e);
  t.conditional = COND.map((e) => fs + e);
  // ---- present subjunctive (from yo present) ----
  const yo = t.present[0];
  let sb = yo.replace(/o$/, '');
  if (cls === 'ar') sb = sb.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
  t.subjunctive = END.subj[cls].map((e, i) => {
    if (i === 3) {
      // nosotros: no strong stem change; -ir stem changers take the weak change
      let b;
      if (/zc$|g$|j$|y$/.test(sb) || o.yo) b = sb;
      else if (cls === 'ir' && ch) b = weak(stem);
      else if (cls === 'ar') b = stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');
      else b = stem;
      return b + e;
    }
    return sb + e;
  });
  // ---- gerund / participle ----
  const gStem = irWeak ? weak(stem) : stem;
  t.gerund = cls === 'ar' ? stem + 'ando' : /[aeou]$/.test(stem) && !/qu$|gu$/.test(stem) ? stem + 'yendo' : gStem + 'iendo';
  t.participle = cls === 'ar' ? stem + 'ado' : /[aeo]$/.test(stem) ? stem + 'ído' : stem + 'ido';
  // overrides
  for (const k of ['present', 'preterite', 'imperfect', 'future', 'conditional', 'subjunctive', 'gerund', 'participle']) if (o[k]) t[k] = o[k];
  // ---- imperative (tú, usted, nosotros, ustedes, negative tú) ----
  t.imperative = o.noImperative ? null : {
    'tú': o.tuCmd || t.present[2],
    usted: t.subjunctive[2],
    nosotros: o.nosCmd || t.subjunctive[3],
    ustedes: t.subjunctive[4],
    'no tú': 'no ' + t.subjunctive[1],
  };
  return t;
}
