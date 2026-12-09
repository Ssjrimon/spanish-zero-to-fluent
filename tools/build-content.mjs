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
