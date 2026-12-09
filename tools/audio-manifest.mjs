#!/usr/bin/env node
// Computes the exact set of strings the app can speak and writes audio/manifest.json.
// Uses the same helpers as the views (js/text.js), so nothing is missing at runtime.
//
// Call sites covered (keep in sync when adding a speak(...) call):
//   - flashcards + review (js/views/cards.js)         vocabText(card)
//   - lesson vocabulary rows (js/views/lesson.js)     vocabText(vocab)
//   - speaking practice (js/views/speak.js)           vocabText(card) (+ target(), the display/compare phrase)
//   - quiz / stage check "Hear it" (js/views/quiz.js) exerciseText(ex) for typed exercises
//   - Settings test + voice previews                  TEST_PHRASE
//   - Added content files (tools/content-texts.mjs)   drills, cloze (full sentence), phrasebook, dialogues, roleplays, think-it-out, stories
//   - Accents screen (js/views/accents.js)            data/accents.json phrases
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { speakable, target, vocabText, exerciseText, TEST_PHRASE } from '../js/text.js';
import { hash } from '../js/hash.js';
import { MAIN_VOICES } from '../js/voices.js';
import { contentTexts } from './content-texts.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const course = JSON.parse(readFileSync(join(root, 'data/course.json'), 'utf8'));
const accents = JSON.parse(readFileSync(join(root, 'data/accents.json'), 'utf8'));
const units = [...course.stages.flatMap((s) => s.units), ...course.mexicanTrack.units];

const byText = new Map(); // speakable text -> {text, hash, from:Set}
const problems = [];
function add(raw, from) {
  if (typeof raw !== 'string') return null;
  const text = speakable(raw);
  if (!/[\p{L}\p{N}]/u.test(text)) return null; // nothing pronounceable
  if (speakable(text) !== text) problems.push(`speakable is not idempotent for: ${JSON.stringify(raw)}`);
  const h = hash(text);
  let e = byText.get(text);
  if (!e) byText.set(text, (e = { text, hash: h, from: new Set() }));
  e.from.add(from);
  return e;
}

for (const u of units) {
  for (const c of u.vocab) {
    const t = vocabText(c);
    add(t, 'vocab');
    add(target(t), 'speak-target');
  }
  for (const ex of u.exercises) if (ex.kind === 'typed') add(exerciseText(ex), 'exercise');
}
// stage-check questions (typed ones have a "Hear it" button)
const checkQs = [...course.stages.flatMap((s) => s.check?.questions || []), ...(course.mexicanTrack.check?.questions || [])];
for (const ex of checkQs) if (ex.kind === 'typed') add(exerciseText(ex), 'check');
add(TEST_PHRASE, 'settings');
// added practice content (data/drills|cloze|phrasebook|dialogues|roleplays|think-it-out|stories.json)
for (const [text, from] of contentTexts()) add(text, from);

// accents: every phrase must really come from the course vocabulary
const vocabById = Object.fromEntries(units.flatMap((u) => u.vocab.map((c) => [c.id, c])));
const flat = (s) => speakable(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const accentPhrases = accents.phrases.map((p) => {
  const src = vocabById[p.src];
  if (!src) problems.push(`accent ${p.id}: unknown src ${p.src}`);
  else if (!flat(src.es + ' ' + (src.say || '')).includes(flat(p.es))) problems.push(`accent ${p.id} ${JSON.stringify(p.es)} not found in ${p.src} (${src.es})`);
  const e = add(p.es, 'accent');
  return { id: p.id, text: e.text, hash: e.hash };
});

const items = [...byText.values()].sort((a, b) => (a.hash < b.hash ? -1 : 1));
const seen = new Map();
for (const i of items) { if (seen.has(i.hash)) problems.push(`HASH COLLISION ${i.hash}: ${seen.get(i.hash)} / ${i.text}`); seen.set(i.hash, i.text); }

const accentVoices = accents.voices.filter((v) => !Object.values(MAIN_VOICES).includes(v.id)).map((v) => v.id);
const manifest = {
  version: 1,
  mainVoices: MAIN_VOICES,
  count: items.length,
  items: items.map(({ text, hash: h }) => ({ text, hash: h })),
  accents: { count: accentPhrases.length, voices: accentVoices, phrases: accentPhrases },
};
mkdirSync(join(root, 'audio'), { recursive: true });
writeFileSync(join(root, 'audio/manifest.json'), JSON.stringify(manifest, null, 1) + '\n');

const by = {};
for (const i of byText.values()) for (const f of i.from) by[f] = (by[f] || 0) + 1;
console.log(`audio/manifest.json: ${items.length} unique texts (by source: ${JSON.stringify(by)})`);
console.log(`main voices: ${Object.keys(MAIN_VOICES).join(', ')} -> ${items.length * 2} files`);
console.log(`accents: ${accentPhrases.length} phrases x ${accentVoices.length} extra voices -> ${accentPhrases.length * accentVoices.length} files`);
if (problems.length) { console.error('PROBLEMS:\n  ' + problems.join('\n  ')); process.exit(1); }
