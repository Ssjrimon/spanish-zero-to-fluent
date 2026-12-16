// Every Spanish string the new content files can speak: [text, source]. Used by audio-manifest.mjs.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => (existsSync(join(root, 'data', f)) ? JSON.parse(readFileSync(join(root, 'data', f), 'utf8')) : null);

export function contentTexts() {
  const t = [];
  for (const d of read('drills.json')?.drills || []) t.push([d.answerEs, 'drill']);
  for (const c of read('cloze.json')?.cloze || []) t.push([c.sentenceFullEs, 'cloze']);
  for (const s of read('phrasebook.json')?.situations || []) for (const p of s.phrases) t.push([p.es, 'phrasebook']);
  for (const d of read('dialogues.json')?.dialogues || []) for (const l of d.lines) t.push([l.es, 'dialogue']);
  for (const r of read('roleplays.json')?.roleplays || []) { t.push([r.openingLineEs, 'roleplay']); for (const p of r.targetPhrases) t.push([p.es, 'roleplay']); }
  for (const c of read('think-it-out.json')?.chains || []) for (const s of c.steps) t.push([s.answerEs, 'think']);
  for (const s of read('stories.json')?.stories || []) {
    for (const p of s.paragraphs) t.push([p.es, 'story']);
    for (const q of s.questions) { t.push([q.questionEs, 'story']); t.push([q.answerEs, 'story']); }
  }
  // batch 2
  for (const p of read('listening.json')?.passages || []) for (const s of p.sentences) t.push([s.es, 'listening']);
  for (const s of read('shadowing.json')?.items || []) t.push([s.es, 'shadowing']);
  for (const d of read('dictation.json')?.items || []) t.push([d.es, 'dictation']);
  for (const d of read('dictionary.json')?.entries || []) { t.push([d.word, 'dictionary']); t.push([d.example.es, 'dictionary']); }
  for (const g of read('grammar.json')?.topics || []) for (const x of g.examples) t.push([x.es, 'grammar']);
  for (const p of read('placement.json')?.items || []) t.push([p.sentenceFullEs, 'placement']);
  for (const s of read('mexican.json')?.slang || []) { t.push([s.es, 'mexican']); t.push([s.example.es, 'mexican']); }
  // batch 3: top-words bands (dictionary words; listed for completeness)
  for (const b of read('top-words.json')?.bands || []) for (const i of b.items) t.push([i.word, 'top-words']);
  return t;
}
