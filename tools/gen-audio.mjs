#!/usr/bin/env node
// Generates the mp3 files for audio/manifest.json with edge-tts (re-runnable: existing non-empty files are skipped).
//   node tools/audio-manifest.mjs && node tools/gen-audio.mjs
// Env: EDGE_TTS (binary, default /workspace/tts-venv/bin/edge-tts), CONC (default 6), AUDIO_DIR (output dir, default ./audio),
//      MANIFEST (default ./audio/manifest.json), LIMIT (only the first N texts; for testing), RETRIES (default 5).
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, renameSync, unlinkSync, readdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAIN_VOICES, voiceDir } from '../js/voices.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const EDGE = process.env.EDGE_TTS || '/workspace/tts-venv/bin/edge-tts';
const CONC = Math.max(1, Number(process.env.CONC) || 6);
const RETRIES = Number(process.env.RETRIES) || 5;
const OUT = process.env.AUDIO_DIR || join(root, 'audio');
const MANIFEST = process.env.MANIFEST || join(root, 'audio/manifest.json');
const LIMIT = Number(process.env.LIMIT) || 0;

const m = JSON.parse(readFileSync(MANIFEST, 'utf8'));
let items = m.items;
if (LIMIT) items = items.slice(0, LIMIT);
const accentHashes = new Set(m.accents.phrases.map((p) => p.hash));
const accentItems = items.filter((i) => accentHashes.has(i.hash));
const accentSource = LIMIT ? accentItems : m.accents.phrases.map((p) => ({ text: p.text, hash: p.hash }));

const jobs = [];
for (const [short, voice] of Object.entries(MAIN_VOICES)) for (const i of items) jobs.push({ voice, dir: short, ...i });
for (const voice of m.accents.voices) for (const i of accentSource) jobs.push({ voice, dir: voiceDir(voice), ...i });
const fileOf = (j) => join(OUT, j.dir, j.hash + '.mp3');
const nonEmpty = (f) => { try { return statSync(f).size > 0; } catch { return false; } };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function runEdge(voice, text, out) {
  return new Promise((resolve, reject) => {
    const p = spawn(EDGE, ['--voice', voice, `--text=${text}`, '--write-media', out], { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    p.stderr.on('data', (d) => { err = (err + d).slice(-500); });
    const timer = setTimeout(() => { p.kill('SIGKILL'); }, 90000);
    p.on('error', (e) => { clearTimeout(timer); reject(e); });
    p.on('close', (code, sig) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`exit ${code ?? sig}: ${err.trim().split('\n').pop()}`)); });
  });
}
async function make(j) {
  const file = fileOf(j);
  mkdirSync(dirname(file), { recursive: true });
  const tmp = file + '.tmp';
  let last;
  for (let a = 0; a <= RETRIES; a++) {
    try {
      await runEdge(j.voice, j.text, tmp);
      if (!nonEmpty(tmp)) throw new Error('empty output');
      renameSync(tmp, file);
      return;
    } catch (e) {
      last = e;
      try { unlinkSync(tmp); } catch { /* none */ }
      if (a < RETRIES) await sleep(Math.min(30000, 1000 * 2 ** a) + Math.random() * 500);
    }
  }
  throw last;
}

const todo = jobs.filter((j) => !nonEmpty(fileOf(j)));
console.log(`${jobs.length} files wanted, ${jobs.length - todo.length} already exist, ${todo.length} to generate (CONC=${CONC}, out=${OUT})`);
let done = 0, queue = todo.slice();
const failures = [];
const t0 = Date.now();
async function worker() {
  for (let j; (j = queue.shift());) {
    try { await make(j); } catch (e) { failures.push({ ...j, error: e.message }); }
    done++;
    if (done % 10 === 0 || done === todo.length) {
      const el = (Date.now() - t0) / 1000;
      const eta = done ? Math.round((el / done) * (todo.length - done)) : 0;
      const line = `[${done}/${todo.length}] ${failures.length} failed, ${Math.round(el)}s elapsed, ~${eta}s left`;
      process.stdout.isTTY ? process.stdout.write('\r' + line + '   ') : console.log(line);
    }
  }
}
await Promise.all(Array.from({ length: Math.min(CONC, todo.length) }, worker));
if (process.stdout.isTTY && todo.length) process.stdout.write('\n');

// sizes.json: totals the app uses for download estimates
const sizes = { generatedAt: new Date().toISOString(), voices: {}, accents: { files: 0, bytes: 0 } };
const tally = (list, into) => { for (const j of list) { try { const s = statSync(fileOf(j)).size; if (s > 0) { into.files++; into.bytes += s; } } catch { /* missing */ } } };
for (const [short, voice] of Object.entries(MAIN_VOICES)) { sizes.voices[short] = { files: 0, bytes: 0 }; tally(jobs.filter((j) => j.voice === voice), sizes.voices[short]); }
tally(jobs.filter((j) => !Object.values(MAIN_VOICES).includes(j.voice)), sizes.accents);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'sizes.json'), JSON.stringify(sizes, null, 1) + '\n');
// remove stale temp files from interrupted runs
for (const d of new Set(jobs.map((j) => join(OUT, j.dir)))) { try { for (const f of readdirSync(d)) if (f.endsWith('.tmp')) unlinkSync(join(d, f)); } catch { /* no dir */ } }

console.log(`\nDone in ${Math.round((Date.now() - t0) / 1000)}s: ${todo.length - failures.length} generated, ${failures.length} failed, ${jobs.length - todo.length} skipped (already existed).`);
console.log(`sizes.json: ${Object.entries(sizes.voices).map(([k, v]) => `${k} ${v.files} files ${(v.bytes / 1e6).toFixed(1)} MB`).join(', ')}, accents ${sizes.accents.files} files ${(sizes.accents.bytes / 1e6).toFixed(1)} MB`);
if (failures.length) {
  console.log('Failures:');
  failures.forEach((f) => console.log(`  ${f.voice} ${f.hash} ${JSON.stringify(f.text)}: ${f.error}`));
  console.log('Re-run the same command to retry just the failed files.');
  process.exit(1);
}
