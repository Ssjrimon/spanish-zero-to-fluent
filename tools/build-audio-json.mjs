#!/usr/bin/env node
// Builds data/audio.json: portable content asset mapping each spoken Spanish string -> clip path per voice.
// Run after tools/gen-audio.mjs. Only clips that exist on disk are listed.
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { audioPathForHash } from '../js/voices.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const man = JSON.parse(readFileSync(join(root, 'audio/manifest.json'), 'utf8'));
const acc = JSON.parse(readFileSync(join(root, 'data/accents.json'), 'utf8'));
const accHash = new Map(man.accents.phrases.map((p) => [p.id, p.hash]));

const voices = {
  dalia: { edgeVoice: 'es-MX-DaliaNeural', label: 'Dalia', locale: 'es-MX', country: 'Mexico', gender: 'F', main: true },
  jorge: { edgeVoice: 'es-MX-JorgeNeural', label: 'Jorge', locale: 'es-MX', country: 'Mexico', gender: 'M', main: true },
};
for (const v of acc.voices) {
  if (v.main) continue;
  voices[v.id] = { edgeVoice: v.id, label: v.label, locale: v.id.split('-').slice(0, 2).join('-'), country: v.country, gender: v.gender, main: false };
}
const clips = {};
let n = 0, bytes = 0;
const put = (text, key, hash) => {
  const rel = audioPathForHash(voices[key].edgeVoice, hash);
  const f = join(root, rel);
  if (!existsSync(f) || !statSync(f).size) return;
  (clips[text] ||= {})[key] = rel; n++; bytes += statSync(f).size;
};
for (const it of man.items) for (const k of ['dalia', 'jorge']) put(it.text, k, it.hash);
const phrases = acc.phrases.map((p) => ({ id: p.id, es: p.es, text: man.accents.phrases.find((q) => q.id === p.id)?.text, hash: accHash.get(p.id) }));
for (const p of phrases) for (const k of Object.keys(voices)) { if (!voices[k].main) put(p.text, k, p.hash); }
const out = {
  version: 1,
  description: 'Recorded Spanish clips (Microsoft neural voices via edge-tts). Keys of "clips" are speakable(text) strings; values map voice key -> mp3 path relative to the site root.',
  audioFormat: 'mp3, 24 kHz, mono, 48 kbps',
  basePath: '',
  normalizer: 'speakable() in js/text.js (strip parenthetical marks, "/" alternates, ellipses, collapse spaces). For a vocab card use vocabText(card) = say || es; for a typed exercise use exerciseText(ex) = accepted[0] || answer, then speakable().',
  hash: 'cyrb53 of speakable(text), 12 lowercase hex chars (js/hash.js). Path = audio/<dalia|jorge|accents/<edgeVoice>>/<hash>.mp3',
  slowMode: 'Not separate files: play the same clip with playbackRate 0.75.',
  voices,
  accentPhraseIds: phrases.map((p) => ({ id: p.id, text: p.text })),
  stats: { texts: Object.keys(clips).length, clips: n, bytes },
  clips,
};
writeFileSync(join(root, 'data/audio.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`data/audio.json: ${out.stats.texts} texts, ${n} clips, ${(bytes / 1e6).toFixed(1)} MB`);
