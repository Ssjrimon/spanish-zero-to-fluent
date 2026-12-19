// Lazy offline Spanish word lookup across dictionary.json, conjugations.json, mexican.json, and song vocab.

let indexPromise = null;

export function fold(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function cleanWord(raw) {
  return String(raw || '')
    .replace(/[’‘\x60]/g, "'")
    .replace(/^[¿¡.,;:!?()\[\]"'«»—–\-…·/]+|[¿¡.,;:!?()\[\]"'«»—–\-…·/]+$/g, '')
    .trim();
}

const STOP_WORDS = new Set([
  'a', 'al', 'con', 'de', 'del', 'el', 'en', 'es', 'la', 'las', 'le', 'les', 'lo', 'los',
  'me', 'mi', 'mis', 'ni', 'no', 'nos', 'o', 'para', 'por', 'que', 'se', 'si', 'sin', 'su',
  'sus', 'te', 'tu', 'tus', 'un', 'una', 'unas', 'unos', 'y', 'ya',
]);

const CONTRACTIONS = {
  del: { parts: 'de + el', label: 'Contraction of de + el ("of the / from the")', lookup: 'de' },
  al: { parts: 'a + el', label: 'Contraction of a + el ("to the / at the")', lookup: 'a' },
  pa: { parts: 'para', label: 'Spoken contraction of para ("for / to")', lookup: 'para' },
  "pa'": { parts: 'para', label: 'Spoken contraction of para ("for / to")', lookup: 'para' },
};

const PRONOUN_GLOSS = {
  me: 'me / myself',
  te: 'you / yourself',
  se: 'himself / herself / themselves',
  nos: 'us / ourselves',
  lo: 'him / it (m.)',
  la: 'her / it (f.)',
  los: 'them (m.)',
  las: 'them (f.)',
  le: 'to him / her / you',
  les: 'to them / you all',
};

const DOUBLE_ENCLITICS = [
  ['me', 'lo'], ['me', 'la'], ['me', 'los'], ['me', 'las'],
  ['te', 'lo'], ['te', 'la'], ['te', 'los'], ['te', 'las'],
  ['se', 'lo'], ['se', 'la'], ['se', 'los'], ['se', 'las'],
  ['nos', 'lo'], ['nos', 'la'], ['nos', 'los'], ['nos', 'las'],
];

const SINGLE_ENCLITICS = ['nos', 'los', 'las', 'les', 'me', 'te', 'se', 'lo', 'la', 'le'];

export const TENSE_META = [
  { key: 'present', group: 'indicative', label: 'Present' },
  { key: 'preterite', group: 'indicative', label: 'Preterite' },
  { key: 'imperfect', group: 'indicative', label: 'Imperfect' },
  { key: 'future', group: 'indicative', label: 'Future' },
  { key: 'conditional', group: 'indicative', label: 'Conditional' },
  { key: 'subjPresent', group: 'subjunctive', label: 'Subjunctive' },
  { key: 'imperative', group: 'imperative', label: 'Imperative' },
];

function pushMap(map, key, val) {
  if (!key) return;
  let arr = map.get(key);
  if (!arr) { arr = []; map.set(key, arr); }
  arr.push(val);
}

async function buildIndex() {
  const [dictData, conjData, mexData] = await Promise.all([
    fetch('data/dictionary.json').then((r) => r.json()),
    fetch('data/conjugations.json').then((r) => r.json()),
    fetch('data/mexican.json').then((r) => r.json()),
  ]);

  const posLegend = dictData.posLegend || {};
  const dictExact = new Map();
  const dictFold = new Map();
  const dictByLemma = new Map();

  for (const e of dictData.entries || []) {
    const wLow = String(e.word || '').toLowerCase();
    const wFold = fold(wLow);
    pushMap(dictExact, wLow, e);
    pushMap(dictFold, wFold, e);
    const lemKey = fold(e.lemma || e.word || '');
    pushMap(dictByLemma, lemKey, e);
  }

  const persons = conjData.persons || ['yo', 'tú', 'él/ella/usted', 'nosotros', 'ellos/ellas/ustedes'];
  const verbByInf = new Map();
  const conjExact = new Map();
  const conjFold = new Map();

  function addConjHit(form, hit) {
    if (!form) return;
    const low = String(form).toLowerCase();
    const fld = fold(low);
    pushMap(conjExact, low, hit);
    pushMap(conjFold, fld, hit);
  }

  for (const v of conjData.verbs || []) {
    verbByInf.set(fold(v.infinitive), v);
    addConjHit(v.infinitive, { verb: v, tense: 'present', tenseLabel: 'Infinitive', person: 'infinitive', form: v.infinitive });
    if (v.gerund) addConjHit(v.gerund, { verb: v, tense: 'present', tenseLabel: 'Gerund', person: 'gerund', form: v.gerund });
    if (v.participle) addConjHit(v.participle, { verb: v, tense: 'present', tenseLabel: 'Participle', person: 'participle', form: v.participle });

    for (const t of TENSE_META) {
      if (t.group === 'indicative') {
        const forms = v.indicative?.[t.key] || [];
        forms.forEach((f, idx) => addConjHit(f, { verb: v, tense: t.key, tenseLabel: t.label, person: persons[idx] || '', form: f }));
      } else if (t.group === 'subjunctive') {
        const forms = v.subjunctive?.present || [];
        forms.forEach((f, idx) => addConjHit(f, { verb: v, tense: t.key, tenseLabel: t.label, person: persons[idx] || '', form: f }));
      } else if (t.group === 'imperative' && v.imperative) {
        for (const [p, f] of Object.entries(v.imperative)) {
          if (!f) continue;
          addConjHit(f, { verb: v, tense: 'imperative', tenseLabel: 'Imperative', person: p, form: f });
          if (p === 'no tú' && f.startsWith('no ')) {
            addConjHit(f.slice(3), { verb: v, tense: 'imperative', tenseLabel: 'Imperative', person: p, form: f });
          }
        }
      }
    }
  }

  const slangList = (mexData.slang || []).map((s) => {
    const cleaned = cleanWord(s.es);
    const tokens = cleaned.split(/[\s/()]+/).map(cleanWord).filter(Boolean);
    return { item: s, exactFold: fold(cleaned), tokensFold: tokens.map(fold) };
  });

  const diffList = (mexData.differences || []).map((d) => {
    const cleaned = cleanWord(d.mexico);
    const tokens = cleaned.split(/[\s/(),]+/).map(cleanWord).filter(Boolean);
    return { item: d, exactFold: fold(cleaned), tokensFold: tokens.map(fold) };
  });

  return { posLegend, dictExact, dictFold, dictByLemma, persons, verbByInf, conjExact, conjFold, slangList, diffList };
}

export function loadWordIndex() {
  if (!indexPromise) indexPromise = buildIndex();
  return indexPromise;
}

function getDict(idx, word) {
  const low = word.toLowerCase();
  const exact = idx.dictExact.get(low);
  if (exact && exact.length) return exact;
  return idx.dictFold.get(fold(low)) || [];
}

function getConj(idx, word) {
  const low = word.toLowerCase();
  const exact = idx.conjExact.get(low);
  if (exact && exact.length) return exact;
  return idx.conjFold.get(fold(low)) || [];
}

function tryEnclitic(idx, low, folded) {
  const candidates = [];
  for (const [p1, p2] of DOUBLE_ENCLITICS) {
    const suf = p1 + p2;
    if (folded.length > suf.length + 1 && folded.endsWith(suf)) {
      candidates.push({ stem: folded.slice(0, -suf.length), pronouns: [p1, p2] });
    }
  }
  for (const p1 of SINGLE_ENCLITICS) {
    if (folded.length > p1.length + 1 && folded.endsWith(p1)) {
      candidates.push({ stem: folded.slice(0, -p1.length), pronouns: [p1] });
    }
  }

  for (const c of candidates) {
    const cHits = idx.conjFold.get(c.stem) || [];
    const validConj = cHits.filter((h) => h.person === 'infinitive' || h.person === 'gerund' || h.tense === 'imperative');
    if (validConj.length) {
      const pNote = c.pronouns.map((p) => `${p} (${PRONOUN_GLOSS[p] || p})`).join(' + ');
      return {
        base: validConj[0].form,
        pronouns: c.pronouns,
        parts: `${validConj[0].form} + ${c.pronouns.join(' + ')}`,
        label: `${validConj[0].verb.infinitive} + enclitic ${pNote}`,
        conjHits: validConj,
        dictHits: getDict(idx, validConj[0].verb.infinitive),
      };
    }

    const dHits = (idx.dictFold.get(c.stem) || []).filter((e) => e.pos === 'v');
    if (dHits.length) {
      const pNote = c.pronouns.map((p) => `${p} (${PRONOUN_GLOSS[p] || p})`).join(' + ');
      return {
        base: dHits[0].word,
        pronouns: c.pronouns,
        parts: `${dHits[0].word} + ${c.pronouns.join(' + ')}`,
        label: `${dHits[0].word} + enclitic ${pNote}`,
        conjHits: getConj(idx, dHits[0].lemma || dHits[0].word),
        dictHits: dHits,
      };
    }

    if (c.stem.endsWith('ando') && c.stem.length > 5) {
      const inf = c.stem.slice(0, -4) + 'ar';
      const v = idx.verbByInf.get(inf);
      const d = (idx.dictFold.get(inf) || []).filter((e) => e.pos === 'v');
      if (v || d.length) {
        const pNote = c.pronouns.map((p) => `${p} (${PRONOUN_GLOSS[p] || p})`).join(' + ');
        return {
          base: v ? v.gerund : c.stem,
          pronouns: c.pronouns,
          parts: `${v ? v.gerund : c.stem} + ${c.pronouns.join(' + ')}`,
          label: `${v ? v.infinitive : d[0].word} (gerund) + ${pNote}`,
          conjHits: v ? [{ verb: v, tense: 'present', tenseLabel: 'Gerund', person: 'gerund', form: v.gerund }] : [],
          dictHits: d,
        };
      }
    }
  }
  return null;
}

function tryMorphFallback(idx, folded) {
  if (folded.endsWith('ando') && folded.length > 5) {
    const inf = folded.slice(0, -4) + 'ar';
    const d = (idx.dictFold.get(inf) || []).filter((e) => e.pos === 'v');
    const v = idx.verbByInf.get(inf);
    if (d.length || v) return { note: `Gerund of ${v ? v.infinitive : d[0].word}`, dictHits: d, conjHits: v ? [{ verb: v, tense: 'present', tenseLabel: 'Gerund', person: 'gerund', form: v.gerund }] : [] };
  }
  if ((folded.endsWith('iendo') || folded.endsWith('yendo')) && folded.length > 6) {
    for (const suf of ['er', 'ir']) {
      const inf = folded.slice(0, -5) + suf;
      const d = (idx.dictFold.get(inf) || []).filter((e) => e.pos === 'v');
      const v = idx.verbByInf.get(inf);
      if (d.length || v) return { note: `Gerund of ${v ? v.infinitive : d[0].word}`, dictHits: d, conjHits: v ? [{ verb: v, tense: 'present', tenseLabel: 'Gerund', person: 'gerund', form: v.gerund }] : [] };
    }
  }
  if (folded.endsWith('es') && folded.length > 4) {
    const sing = folded.slice(0, -2);
    const d = idx.dictFold.get(sing) || [];
    if (d.length) return { note: `Plural of ${d[0].word}`, dictHits: d, conjHits: [] };
  }
  if (folded.endsWith('s') && folded.length > 3) {
    const sing = folded.slice(0, -1);
    const d = idx.dictFold.get(sing) || [];
    if (d.length) return { note: `Plural of ${d[0].word}`, dictHits: d, conjHits: [] };
  }
  if (folded.endsWith('a') && folded.length > 3) {
    const masc = folded.slice(0, -1) + 'o';
    const d = (idx.dictFold.get(masc) || []).filter((e) => e.pos === 'adj' || e.pos === 'n');
    if (d.length) return { note: `Feminine form of ${d[0].word}`, dictHits: d, conjHits: [] };
  }
  return null;
}

function matchSongVocab(vocabList, cleaned, folded) {
  if (!Array.isArray(vocabList) || !vocabList.length) return [];
  const low = cleaned.toLowerCase();
  const isStop = STOP_WORDS.has(folded);
  const hits = [];
  for (const v of vocabList) {
    const vClean = cleanWord(v.es);
    const vFold = fold(vClean);
    if (vFold === folded || vClean.toLowerCase() === low) {
      hits.push(v);
      continue;
    }
    const tokens = vClean.split(/[\s/(),+]+/).map(cleanWord).filter(Boolean);
    const tokFolds = tokens.map(fold);
    if (!isStop && tokFolds.includes(folded)) {
      hits.push(v);
      continue;
    }
    if ((low === "pa'" || folded === 'pa') && (tokFolds.includes("pa'") || tokFolds.includes('pa'))) {
      hits.push(v);
    }
  }
  return hits;
}

function matchSlang(idx, folded) {
  if (STOP_WORDS.has(folded) || folded.length < 3) return [];
  const hits = [];
  for (const s of idx.slangList) {
    if (s.exactFold === folded || s.tokensFold.includes(folded)) {
      hits.push({ es: s.item.es, en: s.item.en, note: s.item.note || '', example: s.item.example || null });
    }
  }
  for (const d of idx.diffList) {
    if (d.exactFold === folded || d.tokensFold.includes(folded)) {
      hits.push({ es: d.item.mexico, en: d.item.en, note: `Mexican Spanish (elsewhere: ${d.item.other})`, example: null });
    }
  }
  return hits.slice(0, 3);
}

export async function lookupWord(rawToken, songVocab = []) {
  const idx = await loadWordIndex();
  const cleaned = cleanWord(rawToken);
  const low = cleaned.toLowerCase();
  const folded = fold(low);

  const vocabHits = matchSongVocab(songVocab, cleaned, folded);
  let noteBadge = null;
  let dictHits = getDict(idx, low);
  let conjHits = getConj(idx, low);

  const contr = CONTRACTIONS[low] || CONTRACTIONS[folded];
  if (contr) {
    noteBadge = { parts: contr.parts, label: contr.label };
    if (!dictHits.length) dictHits = getDict(idx, contr.lookup);
  }

  if (!conjHits.length && !dictHits.length) {
    const enc = tryEnclitic(idx, low, folded);
    if (enc) {
      noteBadge = { parts: enc.parts, label: enc.label };
      conjHits = enc.conjHits;
      dictHits = enc.dictHits;
    }
  }

  if (!conjHits.length && !dictHits.length) {
    const morph = tryMorphFallback(idx, folded);
    if (morph) {
      noteBadge = { parts: morph.note, label: morph.note };
      dictHits = morph.dictHits;
      conjHits = morph.conjHits;
    }
  }

  if (!conjHits.length && dictHits.length) {
    for (const d of dictHits) {
      const lem = fold(d.lemma || d.word);
      const v = idx.verbByInf.get(lem);
      if (v) {
        conjHits = [{ verb: v, tense: 'present', tenseLabel: 'Verb', person: 'infinitive', form: v.infinitive }];
        break;
      }
    }
  }

  const relatedMap = new Map();
  const seenLemmas = new Set();
  for (const d of dictHits) {
    const lemKey = fold(d.lemma || d.word);
    if (!lemKey || seenLemmas.has(lemKey)) continue;
    seenLemmas.add(lemKey);
    const group = idx.dictByLemma.get(lemKey) || [];
    for (const g of group) {
      if (fold(g.word) === folded) continue;
      if (!relatedMap.has(g.id)) relatedMap.set(g.id, g);
    }
  }
  const relatedForms = [...relatedMap.values()].slice(0, 12);

  let verbInfo = null;
  if (conjHits.length) {
    const primaryVerb = conjHits[0].verb;
    const matchedForms = conjHits
      .filter((h) => h.verb.id === primaryVerb.id)
      .filter((h, i, arr) => arr.findIndex((x) => x.tense === h.tense && x.person === h.person) === i);
    verbInfo = {
      verb: primaryVerb,
      matchedForms,
      persons: idx.persons,
    };
  }

  const slangHits = matchSlang(idx, folded);

  return {
    word: cleaned || rawToken,
    noteBadge,
    vocabHits,
    dictHits: dictHits.slice(0, 4),
    posLegend: idx.posLegend,
    slangHits,
    verbInfo,
    relatedForms,
    hasAnyMatch: Boolean(vocabHits.length || dictHits.length || slangHits.length || verbInfo || noteBadge),
  };
}
