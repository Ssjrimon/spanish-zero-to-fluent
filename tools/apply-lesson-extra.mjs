#!/usr/bin/env node
// Attaches extra lesson vocabulary (tools/content/lesson-extra.mjs) from the dictionary, phrasebook and Mexican slang
// to course units in data/course.json as vocab items with label "Added". Idempotent: earlier extras (ids <unit>-xNN) are
// removed and re-added. Keeps the course.json shape (vocab items keep {es, en, notes, id, label}).
// Run after tools/extract.mjs / tools/apply-additions.mjs and after the content builds.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import extra from './content/lesson-extra.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => JSON.parse(readFileSync(join(root, f), 'utf8'));
const course = rd('data/course.json');
const units = [...course.stages.flatMap((s) => s.units), ...course.mexicanTrack.units];
const byId = Object.fromEntries(units.map((u) => [u.id, u]));
const dict = new Map();
for (const e of rd('data/dictionary.json').entries) if (!dict.has(e.word.toLowerCase())) dict.set(e.word.toLowerCase(), e);
const pb = new Map(rd('data/phrasebook.json').situations.flatMap((s) => s.phrases.map((p) => [p.id, p])));
const mex = new Map(rd('data/mexican.json').slang.map((m) => [m.es.toLowerCase(), m]));


// Source text that softened swear words: rewrite it in place (same shape) so a re-run of extract.mjs keeps the change.
const UNSOFTEN = [
  ['Strong swear words and crude slang are left out on purpose. Learn passive understanding of them from native media later; avoid using them until you know the social context well.',
    'Strong swear words and crude slang are part of everyday Mexican speech. This unit includes them: no mames (no way!), ¿qué pedo? (what is up?), pedo (drunk; problem: no hay pedo = no problem), chingar (to fuck, to screw up), chingón (awesome), pinche (damn), a toda madre (awesome) and qué poca madre (how shameless).'],
  ['coger (Spain; vulgar in Mexico, avoid)', 'coger (Spain; in Mexico = to have sex)'],
  ['In Mexico coger is a vulgar word for having sex; use tomar.', 'In Mexico coger means to have sex.'],
  ['Which verb for "to take the bus" should you avoid in Mexico, and what do you use instead?', 'Which verb do Mexicans use for "to take the bus", and what does coger mean in Mexico?'],
  ['Avoid coger; use tomar.', 'Tomar; in Mexico coger means to have sex.'],
];
const fix = (s) => { for (const [a, b] of UNSOFTEN) if (s.includes(a)) s = s.split(a).join(b); return s; };
const walk = (o) => {
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) { if (typeof o[i] === 'string') o[i] = fix(o[i]); else walk(o[i]); } }
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (typeof o[k] === 'string') o[k] = fix(o[k]); else walk(o[k]); }
};
walk(course);

const norm = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[¿?¡!.,;:…\/]/g, ' ').replace(/\s+/g, ' ').trim();
for (const u of units) u.vocab = u.vocab.filter((v) => !/-x\d+$/.test(v.id || ''));
const everywhere = new Set(units.flatMap((u) => u.vocab.flatMap((v) => [norm(v.es), ...v.es.split('/').map(norm)])));

const problems = []; const perUnit = {}; let skipped = 0;
for (const line of extra.trim().split('\n')) {
  const l = line.trim(); if (!l || l.startsWith('//')) continue;
  const [uid, ref] = l.split('|');
  const u = byId[uid]; if (!u) { problems.push(`unknown unit ${uid}`); continue; }
  const [kind, key] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)];
  let es, en, notes = '';
  if (kind === 'pb') { const p = pb.get(key); if (!p) { problems.push(`missing ${ref}`); continue; } es = p.es; en = p.en; notes = p.note || ''; }
  else if (kind === 'd') { const e = dict.get(key.toLowerCase()); if (!e) { problems.push(`missing ${ref}`); continue; } es = e.word; en = e.en; notes = e.note || ''; }
  else if (kind === 'mx') { const m = mex.get(key.toLowerCase()); if (!m) { problems.push(`missing ${ref}`); continue; } es = m.es; en = m.en; notes = m.note || ''; }
  else { problems.push(`bad ref ${ref}`); continue; }
  const keys = [norm(es), ...es.split('/').map(norm)];
  if (keys.some((k) => everywhere.has(k))) { skipped++; continue; }
  keys.forEach((k) => everywhere.add(k));
  perUnit[uid] = (perUnit[uid] || 0) + 1;
  u.vocab.push({ es, en, notes, label: 'Added', id: `${uid}-x${String(perUnit[uid]).padStart(2, '0')}` });
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
writeFileSync(join(root, 'data/course.json'), JSON.stringify(course, null, 1));
console.log('lesson extras added:', Object.values(perUnit).reduce((a, b) => a + b, 0), 'skipped duplicates:', skipped, JSON.stringify(perUnit));
