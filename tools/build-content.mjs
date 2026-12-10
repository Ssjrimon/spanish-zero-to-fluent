#!/usr/bin/env node
// Generates the "Added" practice-content data files from the compact sources in tools/content/*.mjs,
// validates them against data/course.json, and writes:
//   data/drills.json data/cloze.json data/phrasebook.json data/dialogues.json
//   data/roleplays.json data/think-it-out.json data/stories.json
// Does NOT touch data/course.json. Run: node tools/build-content.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { speakable, vocabText, target } from '../js/text.js';
import { hash } from '../js/hash.js';
import * as u01 from './content/units-0-1.mjs';
import * as u23 from './content/units-2-3.mjs';
import * as u4m from './content/units-4-m.mjs';
import { situations } from './content/phrasebook.mjs';
import { dialogues } from './content/dialogues.mjs';
import { roleplays } from './content/roleplays.mjs';
import { stories } from './content/stories.mjs';
import * as listenSrc from './content/listening.mjs';
import * as practice from './content/practice.mjs';
import * as grammarSrc from './content/grammar.mjs';
import * as placementSrc from './content/placement.mjs';
import * as mexSrc from './content/mexican.mjs';
import { VERBS } from './content/verbs.mjs';
import { conjugate, PERSONS } from './content/conjugate.mjs';
import d1 from './content/dict/d1.mjs';
import d2 from './content/dict/d2.mjs';
import d3 from './content/dict/d3.mjs';
import d4 from './content/dict/d4.mjs';
import d5 from './content/dict/d5.mjs';
const dictSrc = [d1, d2, d3, d4, d5].map((x) => ({ default: x }));

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const course = JSON.parse(readFileSync(join(root, 'data/course.json'), 'utf8'));
const units = [...course.stages.flatMap((s) => s.units), ...course.mexicanTrack.units];
const unitIds = units.map((u) => u.id);
const problems = [];
const bad = (m) => problems.push(m);

const L = 'Added';
const es = (s) => s.replace(/\.\.\./g, '…'); // Spanish strings use the single ellipsis character
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const pad = (n) => String(n).padStart(2, '0');
const merge = (k) => ({ ...u01[k], ...u23[k], ...u4m[k] });
const srcDrills = merge('drills'), srcCloze = merge('cloze'), srcThink = merge('think');
for (const [name, src] of [['drills', srcDrills], ['cloze', srcCloze], ['think', srcThink]]) {
  for (const id of unitIds) if (!src[id]) bad(`${name}: no content for unit ${id}`);
  for (const id of Object.keys(src)) if (!unitIds.includes(id)) bad(`${name}: unknown unit ${id}`);
}

// ---- drills: new items 1..n; from the 3rd new item on, re-ask an earlier one (up to 4 re-asks, spaced) ----
const pause = (a) => Math.min(8, Math.max(3, 2 + Math.ceil(a.split(/\s+/).length * 0.8)));
const drills = [];
for (const unit of unitIds) {
  const base = srcDrills[unit].map(([cueEn, answerEs, extra = []], i) => {
    const ans = es(answerEs);
    return { id: `drill-${unit}-${pad(i + 1)}`, unit, cueEn, answerEs: ans, accepted: [ans, ...extra.map(es)], pauseSec: pause(ans) };
  });
  const seq = [];
  let reasks = 0;
  base.forEach((b, i) => {
    seq.push({ ...b, reaskOf: null });
    if (i >= 2 && reasks < 4) {
      const r = base[i - 2];
      seq.push({ ...r, id: `${r.id}-r`, reaskOf: r.id });
      reasks++;
    }
  });
  seq.forEach((d, i) => drills.push({ id: d.id, unit, order: i + 1, cueEn: d.cueEn, answerEs: d.answerEs, accepted: d.accepted, pauseSec: d.pauseSec, reaskOf: d.reaskOf, label: L }));
}

// ---- cloze ----
function rng(seed) { let a = parseInt(seed.slice(0, 8), 16) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const cloze = [];
for (const unit of unitIds) {
  srcCloze[unit].forEach(([sentence, answer, wrong, translationEn], i) => {
    const id = `cloze-${unit}-${pad(i + 1)}`;
    const hm = sentence.match(/\s*\(([^)]*)\)\s*$/); // trailing "(usted)" style hint is shown, never spoken
    const hint = hm ? hm[1] : undefined;
    const sentenceEs = es(hm ? sentence.slice(0, hm.index) : sentence).trim(), ans = es(answer);
    if ((sentenceEs.match(/___/g) || []).length !== 1) bad(`${id}: needs exactly one ___`);
    const w = wrong.map(es);
    if (new Set([ans.toLowerCase(), ...w.map((x) => x.toLowerCase())]).size !== w.length + 1) bad(`${id}: duplicate choices`);
    if (w.length < 2 || w.length > 3) bad(`${id}: need 3-4 choices`);
    const choices = [ans, ...w]; const r = rng(hash(id));
    for (let k = choices.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [choices[k], choices[j]] = [choices[j], choices[k]]; }
    cloze.push({ id, unit, sentenceEs, answer: ans, choices, answerIndex: choices.indexOf(ans), sentenceFullEs: sentenceEs.replace('___', ans), ...(hint ? { hint } : {}), translationEn, label: L });
  });
}

// ---- think-it-out ----
const think = unitIds.map((unit) => {
  const steps = srcThink[unit].map(([promptEn, answerEs, hint, builds], i) => ({
    id: `think-${unit}-${pad(i + 1)}`, promptEn,
    buildsOn: (builds ?? (i === 0 ? [] : [i])).map((n) => { if (!(n >= 1 && n <= i)) bad(`think-${unit}-${pad(i + 1)}: bad buildsOn ${n}`); return `think-${unit}-${pad(n)}`; }),
    answerEs: es(answerEs), hint,
  }));
  return { id: `think-${unit}`, unit, steps, finalSentenceEs: steps[steps.length - 1].answerEs, label: L };
});

// ---- phrasebook (reuse course vocab where an exact phrase exists) ----
const flat = (s) => speakable(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const vocabIndex = new Map();
for (const u of units) for (const c of u.vocab) for (const t of [vocabText(c), target(vocabText(c)), c.es]) { const k = flat(t); if (k && !vocabIndex.has(k)) vocabIndex.set(k, c.id); }
let reused = 0, pbTotal = 0;
const phrasebook = situations.map((s) => ({
  id: s.id, titleEn: s.titleEn, titleEs: es(s.titleEs), label: L,
  phrases: s.phrases.map(([e, en, stage], i) => {
    const p = { id: `pb-${s.id}-${pad(i + 1)}`, es: es(e), en, stage };
    const src = vocabIndex.get(flat(p.es)); pbTotal++;
    if (src) { p.src = src; reused++; }
    if (!(stage === 'm' || (Number.isInteger(stage) && stage >= 0 && stage <= 5))) bad(`${p.id}: bad stage ${stage}`);
    return p;
  }),
}));

// ---- dialogues ----
const cnt = {};
const dlg = dialogues.map((d) => {
  cnt[d.stage] = (cnt[d.stage] || 0) + 1;
  const id = `dlg-${d.stage}-${cnt[d.stage]}`;
  if (d.lines.length < 6 || d.lines.length > 10) bad(`${id}: ${d.lines.length} lines`);
  return { id, stage: d.stage, titleEs: es(d.titleEs), titleEn: d.titleEn, setting: d.setting, label: L,
    lines: d.lines.map(([speaker, e, en, notes], i) => ({ id: `${id}-${pad(i + 1)}`, speaker, es: es(e), en, notes })) };
});

// ---- roleplays ----
const rps = roleplays.map(([title, stage, setting, tutorRole, goalForLearner, opening, openingEn, targets, successCriteria], i) => ({
  id: `rp-${pad(i + 1)}-${slug(title)}`, stage, title, setting, tutorRole, goalForLearner,
  openingLineEs: es(opening), openingLineEn: openingEn,
  targetPhrases: targets.map(([e, en]) => ({ es: es(e), en })), successCriteria, label: L,
}));

// ---- stories ----
const stor = stories.map((s, i) => {
  const id = `story-${pad(i + 1)}`;
  if (s.questions.length !== 5) bad(`${id}: needs 5 questions`);
  return { id, titleEs: es(s.titleEs), titleEn: s.titleEn, level: s.level, stage: s.stage, label: L,
    paragraphs: s.paragraphs.map(([e, en], k) => ({ id: `${id}-p${k + 1}`, es: es(e), en })),
    questions: s.questions.map(([q, qen, a, aen], k) => ({ id: `${id}-q${k + 1}`, questionEs: es(q), questionEn: qen, answerEs: es(a), answerEn: aen })) };
});

// ---- validation: unit ids, ids unique, every Spanish string has English, no chars speakable() can't clean ----
const ids = new Set();
const FORBID = /[«»"“”—–\/]|\.\.\./;
function checkEs(where, s) { if (typeof s !== 'string' || !s.trim()) return bad(`${where}: empty Spanish`); if (FORBID.test(s)) bad(`${where}: unsupported char in ${JSON.stringify(s)}`); if (speakable(s) !== s.trim().replace(/…/g, ' ').replace(/\s+/g, ' ').trim() && /[()]/.test(s)) bad(`${where}: parentheses`); }
function checkEn(where, s) { if (typeof s !== 'string' || !s.trim()) bad(`${where}: missing English`); }
function uniq(id) { if (ids.has(id)) bad(`duplicate id ${id}`); ids.add(id); }
for (const d of drills) { uniq(d.id); checkEs(d.id, d.answerEs); checkEn(d.id, d.cueEn); if (d.accepted[0] !== d.answerEs) bad(`${d.id}: accepted[0] != answerEs`); d.accepted.forEach((a) => checkEs(d.id, a)); if (!unitIds.includes(d.unit)) bad(`${d.id}: unit`); }
for (const c of cloze) { uniq(c.id); checkEs(c.id, c.sentenceFullEs.replace(/___/g, '')); checkEn(c.id, c.translationEn); if (!unitIds.includes(c.unit)) bad(`${c.id}: unit`); }
for (const t of think) for (const s of t.steps) { uniq(s.id); checkEs(s.id, s.answerEs); checkEn(s.id, s.promptEn); checkEn(s.id, s.hint); }
for (const s of phrasebook) for (const p of s.phrases) { uniq(p.id); checkEs(p.id, p.es); checkEn(p.id, p.en); }
for (const d of dlg) for (const l of d.lines) { uniq(l.id); checkEs(l.id, l.es); checkEn(l.id, l.en); checkEn(l.id, l.notes); }
for (const r of rps) { uniq(r.id); checkEs(r.id, r.openingLineEs); r.targetPhrases.forEach((t) => { checkEs(r.id, t.es); checkEn(r.id, t.en); }); }
for (const s of stor) { uniq(s.id); s.paragraphs.forEach((p) => { uniq(p.id); checkEs(p.id, p.es); checkEn(p.id, p.en); }); s.questions.forEach((q) => { uniq(q.id); checkEs(q.id, q.questionEs); checkEs(q.id, q.answerEs); checkEn(q.id, q.questionEn); checkEn(q.id, q.answerEn); }); }

// =====================================================================================
// Batch 2 (approved 2026-12-09): listening, shadowing, dictation, dictionary, conjugations,
// grammar, placement, can-do, mexican.
// =====================================================================================
const linkCheck = JSON.parse(readFileSync(join(root, 'tools/content/link-check.json'), 'utf8'));
const dropped = [];
const verified = (url, what) => { const r = linkCheck.results[url]; if (!r || !r.ok) { dropped.push(`${what}: ${url} (${r ? r.status : 'not checked'})`); return null; } return r; };
const resources = JSON.parse(readFileSync(join(root, 'data/resources.json'), 'utf8'));
const resIds = new Set(resources.map((r) => r.id));

// ---- listening ----
const listeningItems = [];
for (const [level, type, title, creator, url, why, mexican, resourceId] of listenSrc.external) {
  const r = verified(url, title); if (!r) continue;
  if (resourceId && !resIds.has(resourceId)) bad(`listening ${title}: unknown resourceId ${resourceId}`);
  const id = `lis-${slug(creator).slice(0, 20)}-${slug(title).slice(0, 40)}`.replace(/-+$/, '');
  listeningItems.push({ id, level, type, title, creator, url, why, mexican, ...(resourceId ? { resourceId } : {}),
    verified: { checkedAt: linkCheck.checkedAt, status: r.status, ...(r.title ? { title: r.title, channel: r.channel } : {}) }, label: L });
}
const passages = listenSrc.passages.map((p, i) => {
  const id = `lis-own-${pad(i + 1)}`;
  return { id, level: p.level, stage: p.stage, titleEs: es(p.titleEs), titleEn: p.titleEn, label: L,
    sentences: p.sentences.map(([e, en], k) => ({ id: `${id}-s${pad(k + 1)}`, es: es(e), en })) };
});

// ---- shadowing / dictation ----
const STAGES = ['0', '1', '2', '3', '4', '5', 'm'];
const stageVal = (s) => (s === 'm' ? 'm' : Number(s));
const shadowing = STAGES.flatMap((s) => practice.shadowing[s].map(([e, en, focus], i) => ({ id: `shd-${s}-${pad(i + 1)}`, stage: stageVal(s), es: es(e), en, focus, label: L })));
const dictation = STAGES.flatMap((s) => practice.dictation[s].map(([e, en, alts = []], i) => ({ id: `dic-${s}-${pad(i + 1)}`, stage: stageVal(s), order: i + 1, es: es(e), en, accepted: [es(e), ...alts.map(es)], label: L })));

// ---- dictionary ----
const POS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', conj: 'conjunction', pron: 'pronoun', art: 'article', det: 'determiner', num: 'number', interj: 'interjection' };
const courseVocab = units.flatMap((u) => u.vocab.map((c) => ({ ...c, unit: u.id })));
const vocabByFlat = new Map();
for (const c of courseVocab) for (const t of [c.es, target(vocabText(c))]) { const k = flat(t.replace(/^(el|la|los|las|un|una) /i, '')); if (k && !vocabByFlat.has(k)) vocabByFlat.set(k, c.id); }
const dictRows = dictSrc.flatMap((m) => m.default.trim().split('\n'));
const dictSeen = new Set(); const dictDropped = [];
const dictionary = [];
for (const row of dictRows) {
  const p = row.split('|');
  if (p.length !== 7) { bad(`dictionary row has ${p.length} fields: ${row}`); continue; }
  const [word, pos, en, g, exEs, exEn, stage] = p;
  const key = word + '|' + pos;
  if (dictSeen.has(key)) { dictDropped.push(key); continue; }
  dictSeen.add(key);
  if (!POS[pos]) bad(`dictionary ${word}: bad pos ${pos}`);
  if (g && !['m', 'f'].includes(g)) bad(`dictionary ${word}: bad gender ${g}`);
  let did = `dict-${slug(word)}-${pos}`; if (dictionary.some((d) => d.id === did)) did += '-' + hash(word).slice(0, 4);
  const e = { id: did, word: es(word), pos, en, ...(g ? { gender: g } : {}), example: { es: es(exEs), en: exEn }, freqRank: dictionary.length + 1, stage: Number(stage) };
  const src = vocabByFlat.get(flat(word)); if (src) e.src = src;
  e.label = L;
  dictionary.push(e);
}
const dictWords = new Set(dictionary.map((d) => flat(d.word)));
const courseSingles = [...new Set(courseVocab.filter((c) => c.unit !== '0-1' && !/\s/.test(c.es.replace(/^(el|la|los|las|un|una) /i, '').replace(/[¿?¡!.,…]/g, '').trim())).map((c) => c.es.replace(/^(el|la|los|las|un|una) /i, '').replace(/[¿?¡!.,…]/g, '').trim()))];
const courseMissing = courseSingles.filter((w) => !dictWords.has(flat(w)) && !/\//.test(w) && !/^(hago|pongo|salgo|traigo|conozco|sé|doy|veo|conduzco|diré|haré|podré|pondré|querré|sabré|saldré|tendré|vendré|escrito)$/.test(w));

// ---- conjugations ----
const TENSES = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'subjunctive'];
const dictIdByVerb = Object.fromEntries(dictionary.filter((d) => d.pos === 'v').map((d) => [d.word, d.id]));
const conjugations = VERBS.map(([inf, en, o], i) => {
  const t = conjugate(inf, o);
  for (const k of TENSES) if (!Array.isArray(t[k]) || t[k].length !== 5 || t[k].some((f) => !f)) bad(`conjugation ${inf} ${k}`);
  return { id: `verb-${slug(inf)}`, infinitive: inf, en, rank: i + 1, regular: Object.keys(o).length === 0, ...(dictIdByVerb[inf] ? { dictId: dictIdByVerb[inf] } : {}),
    indicative: { present: t.present, preterite: t.preterite, imperfect: t.imperfect, future: t.future, conditional: t.conditional },
    subjunctive: { present: t.subjunctive }, imperative: t.imperative, gerund: t.gerund, participle: t.participle, label: L };
});

// ---- grammar ----
const grammar = grammarSrc.topics.map(([title, level, rel, summaryEn, rules, examples, commonMistakes]) => {
  const id = `gr-${slug(title)}`;
  for (const u of rel) if (!unitIds.includes(u)) bad(`${id}: unknown unit ${u}`);
  return { id, title, level, summaryEn, rules, examples: examples.map(([e, en]) => ({ es: es(e), en })), commonMistakes, relatedUnits: rel, label: L };
});

// ---- placement / can-do ----
const placementItems = placementSrc.items.map(([level, skill, prompt, answer, wrong, translationEn, unit, difficulty], i) => {
  const id = `pl-${pad(i + 1)}`;
  const hm = prompt.match(/\s*\(([^)]*)\)\s*$/); const hint = hm ? hm[1] : undefined;
  const promptEs = es(hm ? prompt.slice(0, hm.index) : prompt).trim();
  if ((promptEs.match(/___/g) || []).length !== 1) bad(`${id}: needs one ___`);
  if (!unitIds.includes(unit)) bad(`${id}: unknown unit ${unit}`);
  const choices = [answer, ...wrong]; const r = rng(hash(id));
  for (let k = choices.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [choices[k], choices[j]] = [choices[j], choices[k]]; }
  if (new Set(choices).size !== choices.length) bad(`${id}: duplicate choices`);
  return { id, level, skill, difficulty, promptEs, ...(hint ? { hint } : {}), answer, choices, answerIndex: choices.indexOf(answer), sentenceFullEs: promptEs.replace('___', answer), translationEn, unit, label: L };
});
const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1'];
const canDo = CEFR.map((level) => ({ level, items: placementSrc.canDo.filter((c) => c[0] === level).map(([, en, us], i) => {
  for (const u of us) if (!unitIds.includes(u)) bad(`can-do ${level} ${i + 1}: unknown unit ${u}`);
  return { id: `cando-${level.toLowerCase()}-${pad(i + 1)}`, en, units: us, label: L };
}) }));

// ---- mexican ----
const mexSlang = mexSrc.slang.map(([e, en, register, exEs, exEn, note], i) => ({ id: `mx-${pad(i + 1)}-${slug(e).slice(0, 30)}`, es: es(e), en, register, vulgar: register === 'vulgar', example: { es: es(exEs), en: exEn }, ...(note ? { note } : {}), label: L }));
const mexDiff = mexSrc.differences.map(([topic, mexico, other, en, note], i) => ({ id: `mxd-${pad(i + 1)}`, topic, mexico, other, en, ...(note ? { note } : {}), label: L }));
const mexCulture = mexSrc.culture.map(([titleEn, textEn], i) => ({ id: `mxc-${pad(i + 1)}`, titleEn, textEn, label: L }));
const mexMedia = [
  ...listeningItems.filter((x) => x.mexican && x.type !== 'website').map((x) => ({ level: x.level, type: x.type, title: x.title, creator: x.creator, url: x.url, why: x.why, listeningId: x.id })),
  ...mexSrc.media.filter((m) => verified(m[4], m[2])).map(([level, type, title, creator, url, why]) => ({ level, type, title, creator, url, why })),
].map((m, i) => ({ id: `mxm-${pad(i + 1)}`, ...m, label: L }));
const LEVEL_ORDER = { A0: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
mexMedia.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
for (const s of mexSlang) if (!['neutral', 'casual', 'very casual', 'vulgar'].includes(s.register)) bad(`${s.id}: register ${s.register}`);

// ---- validation for batch 2 ----
for (const p of passages) { uniq(p.id); for (const s of p.sentences) { uniq(s.id); checkEs(s.id, s.es); checkEn(s.id, s.en); } }
for (const x of listeningItems) { uniq(x.id); if (!LEVEL_ORDER.hasOwnProperty(x.level)) bad(`${x.id}: level`); }
for (const s of shadowing) { uniq(s.id); checkEs(s.id, s.es); checkEn(s.id, s.en); }
for (const d of dictation) { uniq(d.id); checkEs(d.id, d.es); checkEn(d.id, d.en); d.accepted.forEach((a) => checkEs(d.id, a)); }
for (const d of dictionary) { uniq(d.id); checkEs(d.id, d.word); checkEs(d.id, d.example.es); checkEn(d.id, d.en); checkEn(d.id, d.example.en); }
for (const g of grammar) { uniq(g.id); g.examples.forEach((x) => { checkEs(g.id, x.es); checkEn(g.id, x.en); }); }
for (const p of placementItems) { uniq(p.id); checkEs(p.id, p.sentenceFullEs); }
for (const s of mexSlang) { uniq(s.id); checkEs(s.id, s.es); checkEs(s.id, s.example.es); checkEn(s.id, s.en); }

if (problems.length) { console.error('PROBLEMS:\n  ' + problems.join('\n  ')); process.exit(1); }

const out = (file, description, body) => writeFileSync(join(root, 'data', file), JSON.stringify({ version: 1, label: L, description, ...body }, null, 1) + '\n');
out('drills.json', 'Hands-free Pimsleur-style drills: cue in English, learner says the Spanish within pauseSec. reaskOf marks a spaced re-ask of an earlier item.', { drills });
out('cloze.json', 'Fill-in-the-blank items on the most common words. choices are shuffled; answerIndex points at the answer.', { cloze });
out('phrasebook.json', 'Travel/real-life phrasebook by situation. src (optional) = course vocab id when the phrase already exists in data/course.json. stage = earliest stage 0-5 or "m".', { situations: phrasebook });
out('dialogues.json', 'Short model dialogues, one per stage 0-5 plus two Mexican-track dialogues.', { dialogues: dlg });
out('roleplays.json', 'Scenario definitions for the AI tutor to run as role-plays.', { roleplays: rps });
out('think-it-out.json', 'Language Transfer-style chains: each step builds on earlier steps (buildsOn = step ids) toward a new sentence.', { chains: think });
out('stories.json', 'Graded bilingual stories (A0-B1) with paragraph pairs and 5 comprehension questions.', { stories: stor });

const n = (a) => a.length;
console.log(`drills ${n(drills)} (${drills.filter((d) => !d.reaskOf).length} new + ${drills.filter((d) => d.reaskOf).length} re-asks) | cloze ${n(cloze)} | think chains ${n(think)} steps ${think.reduce((a, t) => a + n(t.steps), 0)}`);
console.log(`phrasebook ${n(phrasebook)} situations, ${pbTotal} phrases (${reused} reuse course vocab) | dialogues ${n(dlg)} (${dlg.reduce((a, d) => a + n(d.lines), 0)} lines) | roleplays ${n(rps)} | stories ${n(stor)} (${stor.reduce((a, s) => a + n(s.paragraphs), 0)} paragraphs, ${stor.reduce((a, s) => a + n(s.questions), 0)} questions)`);

out('listening.json', 'Graded listening library (A0-C1). external[] = real YouTube/podcast/song/show links, each verified with curl at build time (dead links dropped); passages[] = our own graded passages with sentence-by-sentence transcripts and Dalia/Jorge audio.', { checkedAt: linkCheck.checkedAt, external: listeningItems, passages });
out('shadowing.json', 'Repeat-after-me sets: about 8 short sentences per stage (0-5 and m). focus = the pronunciation point to imitate.', { focusTypes: ['vowels', 'r', 'rr', 'linking', 'stress', 'intonation', 'jota', 'll-y', 'd', 'b-v', 'rhythm', 'ñ'], items: shadowing });
out('dictation.json', 'Dictation: listen and type. About 10 per stage, ordered easy to hard (order). Compare after normalizing: lowercase, strip accents and punctuation, collapse spaces; any accepted[] variant counts.', { matching: { caseInsensitive: true, ignoreAccents: true, ignorePunctuation: true, collapseWhitespace: true }, items: dictation });
out('dictionary.json', 'Beginner dictionary, approximate frequency order (freqRank). pos codes in posLegend. gender m/f for nouns. src = course vocab id when the word is in data/course.json. stage = when the course first needs it.', { posLegend: POS, count: dictionary.length, entries: dictionary });
out('conjugations.json', 'Conjugation tables for ~100 common verbs (Latin American: 5 persons, no vosotros). Regular forms are generated by tools/content/conjugate.mjs; irregulars are declared in tools/content/verbs.mjs and checked by conjugate.test.mjs. imperative keys: tú, usted, nosotros, ustedes, no tú (null for haber).', { persons: PERSONS, verbs: conjugations });
out('grammar.json', 'Searchable grammar reference: plain-English summary, rules, examples, common mistakes, linked to course unit ids.', { topics: grammar });
out('placement.json', 'Placement test: 40 multiple-choice items tagged by CEFR level and difficulty, plus scoring bands mapping to a start unit.', {
  adaptive: { start: 'A1', rule: 'Serve items of the current level in difficulty order. After 2 correct in a row move up one level; after 2 wrong in a row move down. Stop after 20 items or when the same level is visited 3 times. A level is passed when at least 6 of its 8 items (or 75% of those served) are correct and every lower level is passed.', passThreshold: 0.75, maxItems: 20 },
  linearFallback: 'Without adaptivity, serve all 40 in level order and apply the same pass rule per level.',
  bands: placementSrc.bands, items: placementItems });
out('can-do.json', 'CEFR A1-C1 "I can" checklists (10 per level) mapped to course units. Users tick items; a level counts as reached when 8 of 10 are ticked.', { levels: canDo });
out('mexican.json', 'Mexican Spanish module: slang and expressions with register (vulgar ones flagged vulgar:true; hide or warn by default), Mexico vs neutral differences, culture notes, and verified Mexican media by level.', { registers: { neutral: 'safe anywhere', casual: 'friends, informal settings', 'very casual': 'close friends; can sound rude to strangers or elders', vulgar: 'crude; recognize it, do not use it with strangers, elders, or at work' }, slang: mexSlang, differences: mexDiff, culture: mexCulture, media: mexMedia });
console.log(`listening ${listeningItems.length} external (${listeningItems.filter((x) => x.mexican).length} Mexican) + ${passages.length} passages (${passages.reduce((a, p) => a + p.sentences.length, 0)} sentences) | dropped links: ${dropped.length ? dropped.join('; ') : 'none'}`);
console.log(`shadowing ${shadowing.length} | dictation ${dictation.length} | dictionary ${dictionary.length} (${dictionary.filter((d) => d.src).length} linked to course vocab; ${dictDropped.length} duplicate rows skipped: ${dictDropped.join(', ')}) | conjugations ${conjugations.length} (${conjugations.filter((v) => v.regular).length} fully regular)`);
console.log(`grammar ${grammar.length} | placement ${placementItems.length} | can-do ${canDo.reduce((a, l) => a + l.items.length, 0)} | mexican slang ${mexSlang.length} (${mexSlang.filter((s) => s.vulgar).length} vulgar), differences ${mexDiff.length}, culture ${mexCulture.length}, media ${mexMedia.length}`);
if (courseMissing.length) console.log(`course single words not in dictionary (${courseMissing.length}): ${courseMissing.join(', ')}`);
