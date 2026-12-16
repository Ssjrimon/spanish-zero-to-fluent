#!/usr/bin/env node
// Merges the new phrasebook material (tools/content/phrases/extra.mjs) into data/phrasebook.json.
// Run after tools/build-content.mjs. Skips phrases that already exist in the phrasebook (same Spanish, ignoring punctuation).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import extra, { newSituations } from './content/phrases/extra.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = JSON.parse(readFileSync(join(root, 'data/phrasebook.json'), 'utf8'));
const norm = (s) => s.toLowerCase().normalize('NFC').replace(/\(.*?\)/g, '').replace(/[¿?¡!.,;:…]/g, '').replace(/\s+/g, ' ').trim();
let sits = file.situations;
for (const s of sits) s.phrases = s.phrases.filter((p) => !p.srcTag);
file.situations = sits.filter((s) => s.phrases.length || !newSituations.some((n) => n.id === s.id));
sits = file.situations;
for (const n of newSituations) if (!sits.some((s) => s.id === n.id)) sits.push({ id: n.id, titleEn: n.titleEn, titleEs: n.titleEs, label: 'Added', phrases: [] });
const existing = new Set();
for (const s of sits) for (const p of s.phrases) if (!p.srcTag) existing.add(norm(p.es));
const stats = { added: {}, dupExisting: {}, dupNew: {}, dupList: [] };
const seenNew = new Set();
const problems = [];
for (const row of extra.trim().split('\n')) {
  const p = row.split('|');
  if (p.length < 5 || p.length > 6) { problems.push(`bad row: ${row}`); continue; }
  const [sit, esRaw, en, stage, src, note] = p;
  const s = sits.find((x) => x.id === sit); if (!s) { problems.push(`unknown situation ${sit}`); continue; }
  const es = esRaw.replace(/\.\.\./g, '…');
  const k = norm(es);
  const srcs = src.split('+');
  if (existing.has(k)) { for (const t of srcs) stats.dupExisting[t] = (stats.dupExisting[t] || 0) + 1; stats.dupList.push(`${es} (already in phrasebook)`); continue; }
  if (seenNew.has(k)) { for (const t of srcs) stats.dupNew[t] = (stats.dupNew[t] || 0) + 1; stats.dupList.push(`${es} (repeat in new material)`); continue; }
  seenNew.add(k);
  const n = s.phrases.length + 1;
  let id = `pb-${sit}-${String(n).padStart(2, '0')}`;
  while (s.phrases.some((x) => x.id === id)) id += 'x';
  const st = stage === 'm' ? 'm' : Number(stage);
  s.phrases.push({ id, es, en, stage: st, srcTag: srcs.length > 1 ? srcs : srcs[0], ...(note ? { note } : {}) });
  for (const t of srcs) stats.added[t] = (stats.added[t] || 0) + 1;
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
file.description = 'Travel/real-life phrasebook by situation. src (optional) = course vocab id when the phrase already exists in data/course.json. srcTag (optional) = phrases500 ("500 Frases y Palabras Diarias") or cheatsheet ("Spanish Cheat Sheet for Real-Life Scenarios"), or both. note (optional) = usage note. stage = earliest stage 0-5 or "m".';
writeFileSync(join(root, 'data/phrasebook.json'), JSON.stringify(file, null, 1) + '\n');
console.log('phrasebook merge:', JSON.stringify({ added: stats.added, dupExisting: stats.dupExisting, dupNew: stats.dupNew }), 'situations', sits.length, 'phrases', sits.reduce((a, s) => a + s.phrases.length, 0));
console.log('skipped:', stats.dupList.join('; '));
