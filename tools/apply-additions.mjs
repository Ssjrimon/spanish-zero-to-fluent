#!/usr/bin/env node
// Merges tools/additions.mjs (all labelled "Added") into data/course.json. Idempotent; run after tools/extract.mjs.
// Never overwrites content that already exists in the source (goals, vocab, exercises are only filled when empty).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { goals, vocab, exercises, checks, checkItemsMexican } from './additions.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'data/course.json');
const course = JSON.parse(readFileSync(file, 'utf8'));
const units = [...course.stages.flatMap((s) => s.units), ...course.mexicanTrack.units];
const byId = Object.fromEntries(units.map((u) => [u.id, u]));
const n = { goals: 0, vocab: 0, exercises: 0, checkQuestions: 0 };
const addSource = (u) => { if (!u.sources.includes('Added')) u.sources.push('Added'); };

for (const [id, g] of Object.entries(goals)) {
  const u = byId[id]; if (!u) throw new Error('no unit ' + id);
  if (u.goals.length && u.goalsLabel !== 'Added') continue; // keep goals that come from the source
  u.goals = g; u.goalsLabel = 'Added'; addSource(u); n.goals += g.length;
}
for (const [id, items] of Object.entries(vocab)) {
  const u = byId[id];
  if (u.vocab.length && !u.vocab.every((v) => v.label === 'Added')) continue;
  u.vocab = items.map((v, i) => ({ ...v, label: 'Added', id: `${id}-v${i + 1}` }));
  u.vocabSource = 'added'; addSource(u); n.vocab += items.length;
}
for (const [id, items] of Object.entries(exercises)) {
  const u = byId[id];
  if (u.exercises.length && !u.exercises.every((e) => e.label === 'Added')) continue;
  u.exercises = items.map((e, i) => ({ id: `${id}-e${i + 1}`, ...e, label: 'Added' })); addSource(u); n.exercises += items.length;
}
const mkQs = (key, list) => list.map((q, i) => ({ id: `chk-${key}-q${i + 1}`, ...q, label: 'Added' }));
for (const st of course.stages) {
  st.check.questions = mkQs(st.id, checks[st.id]); st.check.questionsLabel = 'Added'; n.checkQuestions += st.check.questions.length;
}
course.mexicanTrack.check = {
  title: 'Mexican track check · Ready for real Mexican Spanish?',
  items: checkItemsMexican, itemsLabel: 'Added',
  questions: mkQs('m', checks.m), questionsLabel: 'Added',
};
n.checkQuestions += checks.m.length;

writeFileSync(file, JSON.stringify(course, null, 1));
console.log('additions applied:', JSON.stringify(n));

// Extra lesson vocabulary from the new phrase/word material (idempotent).
execFileSync(process.execPath, [join(root, 'tools', 'apply-lesson-extra.mjs')], { stdio: 'inherit' });
