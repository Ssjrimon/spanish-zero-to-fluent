#!/usr/bin/env node
// Extracts data/course.json and data/resources.json from tools/course-source.txt.
// Usage: node tools/extract.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseTree, decode } from './parse-tree.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const src = readFileSync(join(here, 'course-source.txt'), 'utf8');
mkdirSync(join(root, 'data'), { recursive: true });

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */
function extractResources(text) {
  const start = text.indexOf('const RESOURCES: Res[] = [');
  const end = text.indexOf('\n];', start);
  if (start < 0 || end < 0) throw new Error('RESOURCES array not found');
  const out = [];
  for (const line of text.slice(start, end).split('\n')) {
    if (!/^\{ type:/.test(line)) continue;
    const o = {};
    for (const m of line.matchAll(/(\w+):\s*("(?:[^"\\]|\\.)*")/g)) o[m[1]] = decode(JSON.parse(m[2]));
    out.push(o);
  }
  return out.map((r, i) => ({ id: 'r' + (i + 1), type: r.type, name: r.name, by: r.by, level: r.level, region: r.region, href: r.href, use: r.use }));
}
const resources = extractResources(src);

/* ------------------------------------------------------------------ */
/* Course tree                                                         */
/* ------------------------------------------------------------------ */
const tree = parseTree(src);
const top = (h) => tree.children.find((s) => s.heading === h);
const LABELS = ['From the video', 'Added', 'Correction'];
const labelsIn = (t) => LABELS.filter((l) => (l === 'Added' ? /\bAdded\b/.test(t) : t.includes(l)));
const clean = (s) => s.replace(/\s+/g, ' ').trim();

/* ---- meta / intro ---- */
const startHere = top('Start here');
const sourceVideo = top('The source video');
const courseMapSec = top('Course map');
const studyPlan = top('Study plan');

const corrections = sourceVideo.children.find((c) => c.heading.startsWith('Corrections')).blocks[0].items;
const videoChapters = sourceVideo.children.find((c) => c.heading.startsWith('Video chapters')).blocks[0].rows
  .map(([time, chapter, unit]) => ({ time, chapter, unit }));
const courseMapRows = courseMapSec.blocks[0].rows;

/* ---- exercises ---- */
const ENGLISH_HINT = new Set(['the', 'is', 'it', 'use', 'uses', 'because', 'are', 'with', 'for', 'to', 'when', 'you', 'your', 'means',
  'not', 'from', 'add', 'drop', 'before', 'after', 'form', 'example', 'both', 'avoid', 'one', 'two', 'three', 'always', 'only', 'but',
  'verb', 'stem', 'that', 'this', 'which', 'can', 'be', 'than', 'by', 'sounds', 'sound', 'stressed', 'silent', 'ending', 'becomes', 'also',
  'in', 'if', 'what', 'has', 'have', 'an', 'any', 'then', 'put', 'or', 'last', 'first', 'syllable', 'noun', 'nouns', 'ser', 'estar']);
// "ser"/"estar"/"in"/"or" can legitimately appear in short Spanish answers; keep them out of the decisive set
['ser', 'estar', 'in', 'or', 'has', 'verb', 'first', 'last', 'one', 'two', 'three', 'put', 'no', 'a', 'an'].forEach((w) => ENGLISH_HINT.delete(w));
ENGLISH_HINT.add('is'); ENGLISH_HINT.add('are');

function wordsOf(s) {
  return s.toLowerCase().replace(/[^\p{L}\s'’-]/gu, ' ').split(/\s+/).filter(Boolean);
}

function parseExercise(unitId, idx, prompt, answerRaw) {
  const p = clean(prompt.replace(/^\d+\.\s*/, ''));
  const raw = clean(answerRaw);
  let main = raw;
  let note = '';
  const alsos = [];
  // Parenthetical remarks: "(also chao, hasta pronto)" -> alternatives, others -> explanation
  main = main.replace(/\(([^()]*)\)/g, (m, inner) => {
    if (/^also\b/i.test(inner)) {
      alsos.push(...inner.replace(/^also\s+/i, '').split(/,\s*/));
    } else {
      note = note ? note + '; ' + inner : inner;
    }
    return '';
  });
  main = clean(main);
  const ws = wordsOf(main);
  const englishy = ws.filter((w) => ENGLISH_HINT.has(w)).length;
  const prose = englishy >= 1 || /^example:/i.test(main) || ws.length > 14;
  const kind = prose ? 'reveal' : 'typed';
  let accepted = [];
  if (kind === 'typed') {
    // alternatives separated by "/" or " or "
    const parts = main.split(/\s+\/\s+|\s+or\s+/i).map(clean).filter(Boolean);
    accepted = [...parts, ...alsos.map(clean)];
    if (parts.length > 1) accepted.push(parts.join(' '));
    accepted = [...new Set(accepted)];
  }
  return {
    id: `${unitId}-e${idx}`,
    prompt: p,
    answer: kind === 'reveal' ? raw : main || raw,
    explanation: kind === 'reveal' ? '' : note,
    kind,
    accepted,
  };
}

/* ---- vocab mapping ---- */
const splitEq = (cell) => {
  const m = cell.match(/^(.+?)\s=\s(.+)$/);
  return m ? [clean(m[1]), clean(m[2])] : null;
};
const stripLabel = (notes, base) => {
  let label = base || '';
  let n = notes || '';
  const m = n.match(/^(Added|From the video)\b[;:,.]?\s*/);
  if (m) {
    label = m[1];
    n = n.slice(m[0].length);
  }
  return [clean(n), label];
};
const headerLabel = (h) => (/\(Added\)/.test(h) ? 'Added' : /\(From the video\)/.test(h) ? 'From the video' : '');
const card = (es, en, notes = '', label = '', say = '') => {
  const o = { es: clean(es), en: clean(en), notes: clean(notes) };
  if (label) o.label = label;
  if (say) o.say = clean(say); // text to pronounce when it differs from the card face
  return o;
};
const ES_WORDS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'es', 'son', 'de', 'y', 'que', 'qué', 'no', 'me', 'te', 'se', 'por', 'en', 'con', 'estoy', 'voy', 'está', 'yo', 'tú']);
const EN_WORDS = new Set(['the', 'a', 'an', 'is', 'are', 'to', 'of', 'and', 'you', 'i', 'it', 'in', 'for', 'with', 'my', 'we', 'they', 'he', 'she', 'what', 'how']);
const looksSpanish = (t) => {
  const w = t.toLowerCase().replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  return w.filter((x) => ES_WORDS.has(x)).length + (/[áéíóúñ¿¡]/i.test(t) ? 1 : 0) > 0 && !w.some((x) => EN_WORDS.has(x));
};

function tableToVocab(t, unitId) {
  const [c0, c1, c2] = t.columns;
  const rows = t.rows;
  const out = [];
  const base = headerLabel(c0);
  const key = t.columns.join('|');

  if (c0 === 'Practice') return null;

  // Hand-fixed shapes ---------------------------------------------------
  if (key === 'Letter|Sound (approximate)|Example') {
    // Pronunciation table: front = the letter(s), back = the sound; example words are pronounced and shown as a note.
    for (const [l, snd, ex] of rows) {
      const words = ex.replace(/\s=\s.*$/, '');
      out.push(card(l, snd, 'Examples: ' + ex, 'Added', words));
    }
    return out;
  }
  if (key === 'Number|Spanish|Number|Spanish') {
    for (const r of rows) {
      out.push(card(r[1], r[0]));
      if (r[3]) out.push(card(r[3], r[2]));
    }
    return out;
  }
  if (key === 'Verb|yo form|Rest is regular?') {
    for (const [v, yo, reg] of rows) out.push(card(yo, 'yo form of ' + v, 'Rest is regular: ' + reg));
    return out;
  }
  if (key === 'Irregular|Comparative|Superlative') {
    for (const [a, b, c] of rows) out.push(card(`${b} / ${c}`, a));
    return out;
  }
  if (key === 'Irregular future stem|yo form') {
    for (const [stem, yo] of rows) out.push(card(yo, 'future of ' + stem));
    return out;
  }
  if (key === 'Word|Diminutive|Meaning / use') {
    for (const [w, d, m] of rows) out.push(card(d, m, 'from ' + w));
    return out;
  }
  if (key === 'English|Mexico|Spain / other') {
    for (const [en, mx, sp] of rows) out.push(card(mx, en, 'Spain / other: ' + sp));
    return out;
  }
  if (key === 'Function|Phrases') {
    for (const [fn, ph] of rows) {
      const pieces = ph.split(/(?<=…),\s*|(?<=[.!?])\s+/).map((x) => clean(x.replace(/,$/, ''))).filter(Boolean);
      for (const p of pieces) out.push(card(p, fn, '', 'Added'));
    }
    return out;
  }
  if (key === 'Level|Podcasts|Music|TV, film & YouTube|News & politics') return null;

  // Generic: Spanish | English | note
  if (['Spanish', 'Expression'].includes(c0) || /^English/.test(c1 || '')) {
    for (const r of rows) {
      const [notes, label] = stripLabel(r[2], base);
      out.push(card(r[0], r[1], notes, label));
    }
    return out;
  }
  if (c0 === 'Pronoun' && c1 === 'English') {
    for (const r of rows) out.push(card(r[0], r[1], r[2]));
    return out;
  }

  // Generic: cells of the form "spanish = english"
  const cells = rows.flat();
  const eqCells = cells.filter((c) => splitEq(c));
  if (eqCells.length >= Math.max(3, cells.filter(Boolean).length * 0.5)) {
    for (const r of rows) {
      r.forEach((c, i) => {
        const pair = splitEq(c);
        if (pair) out.push(card(pair[0], pair[1], '', headerLabel(t.columns[i]) || base));
      });
    }
    return out;
  }
  return null;
}

// Fallback: example sentence pairs "Spanish. = English." inside lists, text and example columns
function pairsFromBlocks(blocks) {
  const out = [];
  const grab = (s) => {
    for (const m of s.matchAll(/([¿¡A-ZÁÉÍÓÚÑa-záéíóúñ][^.?!:;=]*[.?!])\s=\s([^.?!;]+[.?!]?)/g)) {
      const es = clean(m[1]);
      if (es.split(' ').length < 2) continue;
      const right = m[2].replace(/[.]$/, '');
      // a Spanish = Spanish pair (e.g. attached-pronoun variants) is not a translation: label it as such
      out.push(card(es, looksSpanish(right) ? 'Same meaning as: ' + right : right, '', ''));
    }
  };
  for (const b of blocks) {
    if (b.type === 'list') b.items.forEach(grab);
    if (b.type === 'text') grab(b.text);
    if (b.type === 'table' && b.columns[0] !== 'Practice') b.rows.forEach((r) => r.forEach(grab));
  }
  return out;
}

/* ---- units ---- */
function buildUnit(sec, id, titleRaw, stageIdx) {
  const title = titleRaw;
  const blocks = sec.blocks;
  const goals = [];
  const grammar = [];
  const vocab = [];
  const exercises = [];
  const speakingParts = [];
  let sourceNote = '';
  const sources = new Set();

  blocks.forEach((b, bi) => {
    if (b.type === 'text') {
      labelsIn(b.text).forEach((l) => sources.add(l));
      const sp = b.text.match(/(Speaking and listening task|Speaking task|Listening|Practice):\s*(.*)$/);
      if (sp && !/^(From the video|Added)/.test(b.text)) {
        // The task can be preceded by other prose; keep prose before it as grammar text
        const before = clean(b.text.slice(0, sp.index));
        if (before) grammar.push({ type: 'text', text: before });
        speakingParts.push(clean(b.text.slice(sp.index)));
        return;
      }
      if (!sourceNote && bi === 0 && /^(From the video|Added|Correction)/.test(b.text)) {
        sourceNote = b.text;
        return;
      }
      grammar.push({ type: 'text', text: b.text });
    } else if (b.type === 'list') {
      const g = b.items.filter((i) => /^Goal:/.test(i));
      if (g.length) {
        goals.push(...g.map((x) => x.replace(/^Goal:\s*/, '')));
        const rest = b.items.filter((i) => !/^Goal:/.test(i));
        if (rest.length) grammar.push({ type: 'list', items: rest });
      } else {
        b.items.forEach((i) => labelsIn(i).forEach((l) => sources.add(l)));
        grammar.push(b);
      }
    } else if (b.type === 'steps') {
      grammar.push(b);
    } else if (b.type === 'table') {
      b.columns.forEach((c) => labelsIn(c).forEach((l) => sources.add(l)));
      if (b.columns[0] === 'Practice') {
        b.rows.forEach(([p, a], i) => exercises.push(parseExercise(id, i + 1, p, a)));
        return;
      }
      const v = tableToVocab(b, id);
      if (v) {
        vocab.push(...v);
        // Keep grammar-style tables visible in the grammar section too (conjugations etc.),
        // but pure vocabulary lists are shown in the vocab section only.
        const pureVocab = ['Spanish', 'Expression'].includes(b.columns[0]) || /^English/.test(b.columns[1] || '') ||
          /\((Added|From the video)\)/.test(b.columns[0]);
        if (!pureVocab) grammar.push({ type: 'table', columns: b.columns, rows: b.rows });
      } else {
        grammar.push({ type: 'table', columns: b.columns, rows: b.rows });
      }
    }
  });

  let vocabSource = 'tables';
  let vocabFinal = vocab;
  if (!vocab.length) {
    const pairs = pairsFromBlocks(blocks);
    if (pairs.length) {
      vocabFinal = pairs;
      vocabSource = 'examples';
    } else vocabSource = 'none';
  }
  // Fallback tiers when the source gives (almost) no vocabulary for the unit.
  if (vocabFinal.length < 4) {
    const extra = [];
    // tier 3: conjugation drill cards straight from the unit's own conjugation tables
    for (const b of blocks) {
      if (b.type !== 'table' || b.columns[0] !== 'Pronoun' || b.columns.length < 3) continue;
      if (/^(English|Example|Note)$/.test(b.columns[1])) continue;
      if (b.columns.slice(1).some((c) => /^(Example|Note|English)$/.test(c))) continue;
      for (const r of b.rows) {
        b.columns.slice(1).forEach((h, i) => {
          if (r[i + 1]) extra.push(card(`${r[0]} ${r[i + 1]}`, `${h} · ${r[0]}`, 'conjugation drill'));
        });
      }
    }
    // tier 4: translation / "say it" exercises (answer -> prompt)
    for (const e of exercises) {
      if (e.kind !== 'typed' || /___/.test(e.prompt) || /\p{L}\s\(/u.test(e.prompt)) continue;
      extra.push(card(e.accepted[0] || e.answer, e.prompt.replace(/^Translate:\s*/, ''), 'from the practice exercises'));
    }
    if (extra.length) {
      vocabFinal = [...vocabFinal, ...extra];
      vocabSource = vocabSource === 'none' ? 'practice' : vocabSource + '+practice';
    }
  }
  // de-duplicate cards (same es+en)
  const seen = new Set();
  vocabFinal = vocabFinal.filter((c) => {
    if (!c.es || !c.en) return false;
    const k = c.es + '|' + c.en;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  vocabFinal.forEach((c, i) => (c.id = `${id}-v${i + 1}`));

  const unit = {
    id,
    stage: stageIdx,
    title,
    sources: LABELS.filter((l) => sources.has(l)),
    sourceNote,
    goals,
    grammar,
    vocab: vocabFinal,
    vocabSource,
    exercises,
    speaking: speakingParts.length ? { task: speakingParts.join(' ') } : null,
  };
  return unit;
}

/* ---- stages ---- */
const stages = [];
const stageNameRe = /^Stage (\d) · (.+)$/;
for (const sec of tree.children) {
  const m = sec.heading.match(stageNameRe);
  if (!m) continue;
  const n = +m[1];
  const mapRow = courseMapRows[n];
  const stage = {
    id: n,
    title: sec.heading,
    name: m[2],
    level: mapRow[1],
    canDo: mapRow[2],
    pace: mapRow[3],
    intro: sec.blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n\n'),
    units: [],
    check: null,
  };
  for (const u of sec.children) {
    const um = u.heading.match(/^Unit (\d)\.(\d) · (.+)$/);
    if (um) {
      stage.units.push(buildUnit(u, `${um[1]}-${um[2]}`, um[3], n));
    } else if (/check/.test(u.heading)) {
      stage.check = { title: u.heading, items: u.blocks.find((b) => b.type === 'list').items };
    }
  }
  stages.push(stage);
}

/* ---- Mexican track ---- */
const mex = tree.children.find((s) => s.heading === 'Mexican Spanish track');
const mexicanTrack = {
  id: 'm',
  title: 'Mexican Spanish track',
  intro: mex.blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n\n'),
  units: mex.children.map((u) => {
    const m = u.heading.match(/^M(\d) · (.+)$/);
    const unit = buildUnit(u, `m-${m[1]}`, m[2], 'm');
    unit.code = 'M' + m[1];
    // The source's label table lists "the Mexican track" under "Added".
    unit.sources = ['Added'];
    return unit;
  }),
};

/* ---- attach corrections to units ---- */
const allUnits = [...stages.flatMap((s) => s.units), ...mexicanTrack.units];
const byId = Object.fromEntries(allUnits.map((u) => [u.id, u]));
const corrMap = { Gender: '1-1' }; // hand-fix: the carne/gender note has no unit reference
const unmatchedCorr = [];
for (const c of corrections) {
  const m = c.match(/Unit (\d)\.(\d)/);
  const id = m ? `${m[1]}-${m[2]}` : corrMap[c.split(':')[0]];
  const u = byId[id];
  if (!u) { unmatchedCorr.push(c); continue; }
  (u.corrections ||= []).push(c);
  if (!u.sources.includes('Correction')) u.sources.push('Correction');
}

/* ---- video chapter refs per unit ---- */
for (const ch of videoChapters) {
  for (const id of (ch.unit.match(/\d\.\d/g) || [])) {
    const u = byId[id.replace('.', '-')];
    if (u) (u.videoChapters ||= []).push({ time: ch.time, chapter: ch.chapter });
  }
}

/* ---- routine ---- */
const routine = {
  title: 'Daily routine (35 minutes)',
  steps: studyPlan.children[0].blocks[0].steps,
  weekly: studyPlan.children[1].blocks[0].rows.map(([day, focus]) => ({ day, focus })),
  reviewRule: studyPlan.children[2].blocks[0].text,
  paceNote: courseMapSec.blocks[1].text,
};

const course = {
  title: 'Spanish from Zero to Fluent',
  summary: 'A step-by-step Spanish course starting from absolute zero, built around TheLanguageBro\'s 4-hour grammar guide, with songs, podcasts, books, news and Mexican Spanish sources placed at the level where each one helps.',
  intro: {
    start: startHere.blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n\n'),
    labels: startHere.blocks.find((b) => b.type === 'table').rows.map(([label, meaning]) => ({ label, meaning })),
    sourceVideo: sourceVideo.blocks.filter((b) => b.type === 'text').map((b) => b.text),
    videos: [
      { title: 'A Full Grammar Guide to Every Concept in Spanish (source video)', href: 'https://www.youtube.com/watch?v=YHDZSHCt1DE' },
      { title: "A Complete and Accurate Grammar Guide to Every Concept in Spanish (creator's 2026 update)", href: 'https://www.youtube.com/watch?v=nno64dfSI5g' },
    ],
    corrections,
    videoChapters,
  },
  stages,
  mexicanTrack,
  routine,
};

writeFileSync(join(root, 'data', 'course.json'), JSON.stringify(course, null, 1));
writeFileSync(join(root, 'data', 'resources.json'), JSON.stringify(resources, null, 1));
// Added content (goals, missing vocab/exercises, stage-check questions) is merged in afterwards.
execFileSync(process.execPath, [join(root, 'tools', 'apply-additions.mjs')], { stdio: 'inherit' });

/* ------------------------------------------------------------------ */
/* Verification report                                                 */
/* ------------------------------------------------------------------ */
let problems = 0;
const warn = (m) => { problems++; console.log('  ! ' + m); };
console.log(`resources: ${resources.length}`);
if (resources.length !== 94) warn(`expected 94 resources, got ${resources.length}`);
if (resources.some((r) => !r.href || !r.name || !r.type)) warn('resource with missing fields');
const types = {};
resources.forEach((r) => (types[r.type] = (types[r.type] || 0) + 1));
console.log('  by type:', JSON.stringify(types));
console.log(`stages: ${stages.length}, stage units: ${stages.map((s) => s.units.length).join('/')}, mexican units: ${mexicanTrack.units.length}`);
if (stages.length !== 6) warn('expected 6 stages');
stages.forEach((s) => { if (!s.check) warn(`stage ${s.id} has no check`); });
if (unmatchedCorr.length) warn('unmatched corrections: ' + unmatchedCorr.join(' | '));
console.log('\nunit                                       vocab(src)   ex(typed/reveal)  speaking  sources');
let nExercises = 0, nVocab = 0;
for (const u of allUnits) {
  const typed = u.exercises.filter((e) => e.kind === 'typed').length;
  nExercises += u.exercises.length;
  nVocab += u.vocab.length;
  console.log(
    `${u.id.padEnd(5)} ${u.title.slice(0, 34).padEnd(36)} ${String(u.vocab.length).padStart(3)} (${u.vocabSource})`.padEnd(66) +
      ` ${String(u.exercises.length).padStart(2)} (${typed}/${u.exercises.length - typed})`.padEnd(14) +
      `  ${u.speaking ? 'yes' : 'no '}   ${u.sources.join(', ')}`,
  );
  if (!u.vocab.length) warn(`unit ${u.id} has NO vocab/phrases in the source`);
  if (!u.exercises.length) warn(`unit ${u.id} has NO practice exercises in the source`);
}
const suspicious = allUnits.flatMap((u) => u.vocab.filter((c) => !c.es || !c.en || (/[áéíóúñ¿¡]/i.test(c.en) && !/Same meaning|·|yo form/.test(c.en) && !/practice/.test(c.notes))).map((c) => `${u.id}: ${c.es} | ${c.en}`));
suspicious.forEach((x) => warn('check card face: ' + x));
console.log("(report above is of the source before tools/additions.mjs is merged in)");
console.log(`\ntotals: ${allUnits.length} units, ${nVocab} vocab/phrase cards, ${nExercises} exercises`);
console.log(problems ? `\n${problems} note(s) above (content absent from the source is reported, not invented).` : '\nAll checks passed.');
