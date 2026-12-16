#!/usr/bin/env node
// Merges the "2,000 Most Common Spanish Words" frequency list (tools/content/freq/freq2000.csv) into data/dictionary.json
// and writes data/top-words.json. Run after tools/build-content.mjs (it starts from that build's dictionary output,
// so it first rebuilds the base dictionary by running build-content.mjs). Run: node tools/build-freq.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { slug } from './lib-slug.mjs';
import { hash } from '../js/hash.js';
import g1 from './content/freq/g1.mjs';
import g2 from './content/freq/g2.mjs';
import g3 from './content/freq/g3.mjs';
import verbforms from './content/freq/verbforms.mjs';
import vfx from './content/freq/vfx.mjs';
import vfe from './content/freq/verbform-examples.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => readFileSync(join(root, f), 'utf8');
execFileSync('node', [join(root, 'tools/build-content.mjs')], { stdio: 'inherit' });

const problems = [];
const bad = (m) => problems.push(m);
const rows = (s, n) => s.trim().split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).map((l) => l.split('|'));

// frequency list
function parseCsv(t) {
  const out = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); out.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); out.push(row); }
  return out;
}
const freq = parseCsv(rd('tools/content/freq/freq2000.csv')).slice(1).filter((r) => r[0] && r[1]).map((r) => ({ rank: Number(r[0]), word: r[1].trim().toLowerCase() }));
if (freq.length !== 2000) bad(`frequency list has ${freq.length} rows`);
const rankOf = new Map(freq.map((f) => [f.word, f.rank]));

const dictFile = JSON.parse(rd('data/dictionary.json'));
const base = dictFile.entries;
const conj = JSON.parse(rd('data/conjugations.json'));

// sources
const gloss = new Map();
for (const p of [g1, g2, g3].flatMap((s) => rows(s))) {
  if (p.length !== 9) { bad(`gloss row has ${p.length} fields: ${p.join('|')}`); continue; }
  const [word, pos, en, gender, lemma, stage, exEs, exEn, note] = p;
  if (gloss.has(word)) bad(`duplicate gloss ${word}`);
  gloss.set(word, { pos, en, gender, lemma, stage: Number(stage), exEs, exEn, note });
}
const vf = new Map();
for (const p of rows(verbforms)) vf.set(p[0], { lemma: p[1], en: p[2] });
const exAuto = new Map(rows(vfx).map((p) => [p[0], p]));
const exVf = new Map(rows(vfe).map((p) => [p[0], p]));
const autoForms = new Map(rows(rd('tools/content/freq/auto-forms.txt')).map((p) => [p[0], { lemma: p[1], en: p[2], info: p[3] || '' }]));

// lemma -> dictionary id (base dictionary)
const ids = new Set(base.map((e) => e.id));
const newId = (word, pos) => { let id = `dict-${slug(word)}-${pos}`; if (ids.has(id)) id += '-' + hash(word + pos).slice(0, 4); ids.add(id); return id; };

const byWord = new Map();
for (const e of base) { const k = e.word.toLowerCase(); if (!byWord.has(k)) byWord.set(k, []); byWord.get(k).push(e); }

let reranked = 0;
const entries = base.map((e) => ({ ...e }));
const entById = new Map(entries.map((e) => [e.id, e]));
for (const e of entries) {
  const r = rankOf.get(e.word.toLowerCase());
  if (r) { e.freqRank = r; e.freqSrc = 'freq2000'; reranked++; }
}
// words not on the list keep an approximate rank after the list, in their old order
const off = entries.filter((e) => !e.freqSrc).sort((a, b) => a.freqRank - b.freqRank);
off.forEach((e, i) => { e.freqRank = 2001 + i; });

const added = []; const missingGloss = [];
const stageOf = (r) => (r <= 300 ? 1 : r <= 800 ? 2 : r <= 1500 ? 3 : 4);
for (const { rank, word } of freq) {
  if (byWord.has(word)) continue;
  let e;
  if (gloss.has(word)) {
    const g = gloss.get(word);
    e = { word, pos: g.pos, en: g.en, ...(g.gender ? { gender: g.gender } : {}), ...(g.lemma && g.lemma !== word ? { lemma: g.lemma } : {}), example: { es: g.exEs, en: g.exEn }, stage: g.stage, ...(g.note ? { note: g.note } : {}) };
  } else if (autoForms.has(word) && word !== 'gusta') {
    const a = autoForms.get(word); const x = exAuto.get(word);
    if (!x) { missingGloss.push(word); continue; }
    e = { word, pos: 'v', en: a.en, lemma: a.lemma, example: { es: x[1], en: x[2] }, stage: stageOf(rank) };
  } else if (vf.has(word)) {
    const a = vf.get(word); const x = exVf.get(word);
    if (!x) { missingGloss.push(word); continue; }
    let en = a.en.replace(/\s*\((?=[^)]*(=|tú|usted|as in|vosotros))[^)]*\)/g, '').trim();
    const inf = /(ar|er|ir|arse|erse|irse)$/.test(word) && word === a.lemma;
    e = { word, pos: 'v', en, ...(a.lemma !== word ? { lemma: a.lemma } : {}), example: { es: x[1], en: x[2] }, stage: stageOf(rank) };
    if (/Spain/.test(a.en)) e.note = 'Spain only (vosotros form); in Mexico use ustedes.';
  } else { missingGloss.push(word); continue; }
  if (!e.example.es || !e.example.en || !e.en) bad(`incomplete entry ${word}`);
  e.id = newId(word, e.pos);
  e.freqRank = rank; e.freqSrc = 'freq2000'; e.label = 'Added';
  entries.push(e); added.push(e);
}
if (missingGloss.length) bad(`no gloss for: ${missingGloss.join(', ')}`);

// link lemma to an entry id when the lemma is in the dictionary

// overrides for forms whose most common use differs from the conjugation-table reading
const OVR = {
  'sé': { en: 'I know; be! (tú command of ser)', lemma: 'saber' },
  'ven': { en: 'come! (tú command of venir); they see', lemma: 'venir' },
  'preguntas': { en: 'questions; you ask', pos: 'n', gender: 'f', lemma: 'pregunta' },
  'ganas': { en: 'desire (tener ganas de = to feel like); you win', pos: 'n', gender: 'f', lemma: 'gana' },
  'baile': { en: 'dance; dance (subjunctive/command of bailar)', pos: 'n', gender: 'm', lemma: 'bailar' },
  'camino': { en: 'road, path; I walk' },
  'uso': { en: 'use; I use' },
  'paso': { en: 'step; I pass' },
  'pago': { en: 'payment; I pay' },
  'cuento': { en: 'story; I count, I tell' },
  'cuento': { en: 'story; I count, I tell' },
  'estudio': { en: 'study; I study' },
  'encuentro': { en: 'meeting, encounter; I find' },
  'regreso': { en: 'return; I return' },
  'llamo': { en: 'I call; me llamo = my name is' },
  'siento': { en: 'I feel; lo siento = I am sorry' },
  'haberte': { en: 'to have (done something) to/for you; gracias por haberte conocido = thanks for having met you' },
  'espere': { en: 'wait! (usted command); wait (subjunctive)' },
  'preocupe': { en: 'worry (subjunctive/usted command); no se preocupe = do not worry' },
};
for (const e of added) { const o = OVR[e.word]; if (o) { Object.assign(e, o); delete e.lemmaId; } }

// link lemma to an entry id when the lemma is in the dictionary
const lemmaId = new Map();
for (const e of entries) if (!lemmaId.has(e.word.toLowerCase()) || e.pos === 'v') lemmaId.set(e.word.toLowerCase(), e.id);
for (const e of entries) if (e.lemma) { const id = lemmaId.get(e.lemma.toLowerCase()); if (id && id !== e.id) e.lemmaId = id; }

entries.sort((a, b) => a.freqRank - b.freqRank || a.word.localeCompare(b.word));
const covered = new Set(entries.filter((e) => e.freqSrc).map((e) => e.word.toLowerCase()));
const notCovered = freq.filter((f) => !covered.has(f.word));
if (notCovered.length) bad(`list words not in dictionary: ${notCovered.map((f) => f.word).join(', ')}`);

// forbidden characters
const FORBID = /[«»"“”—–/]|\.\.\./;
for (const e of entries) for (const s of [e.word, e.example.es]) if (FORBID.test(s)) bad(`${e.id}: unsupported char in ${s}`);
const idset = new Set(); for (const e of entries) { if (idset.has(e.id)) bad(`dup id ${e.id}`); idset.add(e.id); }

if (problems.length) { console.error('PROBLEMS:\n  ' + problems.join('\n  ')); process.exit(1); }

const outDict = { ...dictFile, description: 'Dictionary in frequency order (freqRank). For words in the "2,000 Most Common Spanish Words" list, freqRank is the real rank from that list and freqSrc = "freq2000"; inflected forms link to their base word with lemma (and lemmaId). Words not on the list follow it (freqRank 2001+). pos codes in posLegend. gender m/f for nouns. src = course vocab id when the word is in data/course.json. note = usage or spelling note. Frequency ranks: invokeit / OpenSubtitles frequency list, CC BY-SA 3.0.', count: entries.length, entries };
writeFileSync(join(root, 'data/dictionary.json'), JSON.stringify(outDict, null, 1) + '\n');

// top-words deck
const pick = new Map();
for (const e of entries) if (e.freqSrc && !pick.has(e.word.toLowerCase())) pick.set(e.word.toLowerCase(), e);
// prefer the base-dictionary entry (usually the lemma sense) when a word has several
for (const e of entries) if (e.freqSrc && base.some((b) => b.id === e.id)) pick.set(e.word.toLowerCase(), e);
const bands = [];
for (let b = 0; b < 20; b++) {
  const lo = b * 100 + 1, hi = lo + 99;
  const items = freq.filter((f) => f.rank >= lo && f.rank <= hi).map((f) => { const e = pick.get(f.word); return { rank: f.rank, word: f.word, en: e.en, dictId: e.id, ...(e.lemma ? { lemma: e.lemma } : {}) }; });
  bands.push({ id: `top-${lo}-${hi}`, title: `Top ${lo}–${hi}`, from: lo, to: hi, items });
}
writeFileSync(join(root, 'data/top-words.json'), JSON.stringify({ version: 1, label: 'Added', description: 'The 2,000 most common Spanish words in frequency order, in 20 bands of 100, for flashcard decks. rank = rank in the list; dictId = entry in data/dictionary.json; lemma = base word for inflected forms. Source: "2,000 Most Common Spanish Words" list based on OpenSubtitles frequencies (invokeit), CC BY-SA 3.0. English glosses are our own.', source: { name: '2,000 Most Common Spanish Words (OpenSubtitles frequency, invokeit)', license: 'CC BY-SA 3.0' }, bands }, null, 1) + '\n');

console.log(`freq merge: base ${base.length}, re-ranked ${reranked}, added ${added.length}, total ${entries.length}, list coverage ${covered.size}/2000, off-list ${off.length}`);
