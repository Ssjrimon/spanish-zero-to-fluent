// Reference parser for "Bring your own" content (pasted lyrics, .srt / .vtt subtitles, plain text).
// Pure functions, no DOM: usable from the browser, Convex actions, or Node. See docs/bring-your-own.md.
//   parse(text, { dictionary, conjugations, known }) -> { format, sentences[], cards[], cloze[] }

const ABBR = /\b(sr|sra|srta|dr|dra|ud|uds|lic|ing|prof|etc|av|núm|no|pág|aprox)\.$/i;

/** 'srt' | 'vtt' | 'plain' */
export function detectFormat(text) {
  const t = text.replace(/^\uFEFF/, '').trimStart();
  if (/^WEBVTT/.test(t)) return 'vtt';
  if (/^\d+\s*\r?\n\d{2}:\d{2}:\d{2}[,.]\d{3}\s*-->/.test(t)) return 'srt';
  if (/\d{2}:\d{2}[:.]\d{2}[,.]\d{3}\s*-->\s*\d{2}:\d{2}/.test(t)) return 'vtt';
  return 'plain';
}

const toMs = (s) => { const m = s.trim().match(/(?:(\d+):)?(\d{2}):(\d{2})[,.](\d{3})/); return m ? ((+(m[1] || 0) * 60 + +m[2]) * 60 + +m[3]) * 1000 + +m[4] : null; };
const cleanCue = (s) => s.replace(/<[^>]+>/g, '').replace(/\{\\[^}]*\}/g, '').replace(/^\s*-\s*/gm, '').replace(/\[[^\]]*\]|\([A-ZÁÉÍÓÚ\s]+\)/g, '').replace(/[♪♫]/g, '').replace(/\s+/g, ' ').trim();

/** Subtitle cues -> [{start, end, text}] (ms). Plain text -> one cue per non-empty line. */
export function parseCues(text, format = detectFormat(text)) {
  const src = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (format === 'plain') return src.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => ({ start: null, end: null, text: l }));
  const cues = [];
  for (const block of src.split(/\n{2,}/)) {
    const lines = block.split('\n').filter((l) => l.trim() !== '');
    const i = lines.findIndex((l) => l.includes('-->'));
    if (i < 0) continue; // WEBVTT header, NOTE, STYLE, cue numbers without timing
    const [a, b] = lines[i].split('-->');
    const t = cleanCue(lines.slice(i + 1).join(' '));
    if (t) cues.push({ start: toMs(a), end: toMs(b.split(/\s/).filter(Boolean)[0] || b), text: t });
  }
  return cues;
}

/** Split running text into sentences. Keeps ¿...? and ¡...! together, respects abbreviations and decimals. */
export function splitSentences(text) {
  const out = []; let buf = '';
  const s = text.replace(/\s+/g, ' ').trim();
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]; buf += ch;
    if (/[.?!…]/.test(ch)) {
      while (i + 1 < s.length && /[.?!…"”»)]/.test(s[i + 1])) buf += s[++i];
      const next = s.slice(i + 1).trimStart();
      if (ch === '.' && (ABBR.test(buf.trim()) || /\d\.$/.test(buf) && /^\d/.test(next))) continue;
      if (!next || /^[¿¡"“«A-ZÁÉÍÓÚÑ0-9]/.test(next)) { out.push(buf.trim()); buf = ''; }
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out.filter((x) => /\p{L}/u.test(x));
}

/** Cues -> sentences with timing. Subtitles: sentences can span cues (merged) or a cue can hold several.
 *  Lyrics / plain text without end punctuation: each line is its own sentence. */
export function cuesToSentences(cues, format) {
  const res = [];
  if (format === 'plain') {
    for (const c of cues) for (const s of (/[.?!…]/.test(c.text) ? splitSentences(c.text) : [c.text])) res.push({ es: s, start: null, end: null });
    return res;
  }
  let cur = null;
  for (const c of cues) {
    const parts = splitSentences(c.text);
    parts.forEach((p, k) => {
      if (!cur) cur = { es: p, start: c.start, end: c.end }; else { cur.es += ' ' + p; cur.end = c.end; }
      const closed = /[.?!…]["”»)]?$/.test(p) || (k < parts.length - 1);
      if (closed) { res.push(cur); cur = null; }
    });
  }
  if (cur) res.push(cur);
  return res;
}

export const norm = (w) => w.toLowerCase().normalize('NFC');
const stripAccents = (w) => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const tokenize = (s) => s.match(/[\p{L}\p{N}]+/gu) || [];

/** Build lookup indexes once: headwords and every conjugated form -> infinitive. */
export function buildIndex(dictionary, conjugations = []) {
  const byWord = new Map();
  const byId = new Map();
  for (const e of dictionary.entries || dictionary) { if (!byWord.has(norm(e.word))) byWord.set(norm(e.word), e); if (e.id && !byId.has(e.id)) byId.set(e.id, e); }
  const formToInf = new Map();
  for (const v of conjugations.verbs || conjugations) {
    const forms = [...Object.values(v.indicative).flat(), ...v.subjunctive.present, v.gerund, v.participle, ...(v.imperative ? Object.values(v.imperative).map((f) => f.replace(/^no /, '')) : [])];
    for (const f of forms) if (!formToInf.has(norm(f))) formToInf.set(norm(f), v.infinitive);
  }
  return { byWord, byId, formToInf };
}

const CLITIC = /(me|te|se|nos|lo|la|los|las|le|les)+$/;
/** Look a surface word up: exact, verb form, enclitic pronouns, plural, feminine. Returns {entry, lemma, how} or null. */
export function lookup(word, idx) {
  const w = norm(word);
  // Inflected forms that are dictionary entries of their own (e.g. "fui", lemma "ser") resolve to their lemma,
  // the same way conjugated forms from conjugations.json do.
  const tryWord = (x, how) => {
    const e = idx.byWord.get(x);
    if (!e) return null;
    if (e.lemma && norm(e.lemma) !== norm(e.word)) {
      const base = (e.lemmaId && idx.byId.get(e.lemmaId)) || idx.byWord.get(norm(e.lemma)) || null;
      return { entry: base || e, lemma: base ? base.word : e.lemma, how: how === 'exact' ? 'inflected form' : how };
    }
    return { entry: e, lemma: e.word, how };
  };
  const tryVerb = (x, how) => { const inf = idx.formToInf.get(x); if (!inf) return null; const e = idx.byWord.get(inf); return { entry: e || null, lemma: inf, how }; };
  let r = tryWord(w, 'exact') || tryVerb(w, 'verb form');
  if (r) return r;
  const noClitic = w.replace(CLITIC, '');
  if (noClitic !== w && noClitic.length >= 2) {
    const plain = stripAccents(noClitic);
    r = tryVerb(noClitic, 'verb + pronoun') || tryVerb(plain, 'verb + pronoun') || tryWord(plain, 'verb + pronoun');
    if (!r && /(ar|er|ir)$/.test(plain)) r = tryWord(plain, 'infinitive + pronoun') || { entry: null, lemma: plain, how: 'infinitive + pronoun' };
    if (r) return r;
  }
  if (/es$/.test(w)) r = tryWord(w.slice(0, -2), 'plural') || tryWord(w.slice(0, -2).replace(/c$/, 'z'), 'plural');
  if (!r && /s$/.test(w)) r = tryWord(w.slice(0, -1), 'plural');
  if (!r && /as?$/.test(w)) r = tryWord(w.replace(/as?$/, 'o'), 'feminine');
  if (!r && /os$/.test(w)) r = tryWord(w.slice(0, -1), 'plural');
  return r || tryWord(stripAccents(w), 'accentless') || null;
}

/** Auto-generate flashcards: unique looked-up words not in `known`, most frequent first. */
export function makeCards(sentences, idx, known = new Set(), max = 20) {
  const seen = new Map();
  for (const s of sentences) for (const tok of s.tokens) {
    if (!tok.dictId || known.has(tok.dictId) || seen.has(tok.dictId)) continue;
    seen.set(tok.dictId, { dictId: tok.dictId, front: tok.lemma, back: tok.en, exampleEs: s.es, sentenceId: s.id, freqRank: tok.freqRank });
  }
  return [...seen.values()].sort((a, b) => a.freqRank - b.freqRank).slice(0, max);
}

/** Auto-generate cloze: per sentence blank the most common content word (rank > skipTop); distractors share its pos. */
export function makeCloze(sentences, idx, { skipTop = 25, max = 20 } = {}) {
  const all = [...idx.byWord.values()];
  const out = [];
  for (const s of sentences) {
    const cands = s.tokens.filter((t) => t.dictId && t.freqRank > skipTop && t.surface.length > 2);
    if (!cands.length || s.tokens.length < 3) continue;
    const pick = cands.sort((a, b) => a.freqRank - b.freqRank)[0];
    const pool = all.filter((e) => e.pos === pick.pos && norm(e.word) !== norm(pick.surface) && e.id !== pick.dictId)
      .sort((a, b) => Math.abs(a.freqRank - pick.freqRank) - Math.abs(b.freqRank - pick.freqRank)).slice(0, 3).map((e) => (/^\p{Lu}/u.test(pick.surface) ? e.word[0].toUpperCase() + e.word.slice(1) : e.word));
    if (pool.length < 2) continue;
    const re = new RegExp(`(^|[^\\p{L}])${pick.surface}(?=[^\\p{L}]|$)`, 'u');
    out.push({ sentenceId: s.id, sentenceEs: s.es.replace(re, '$1___'), answer: pick.surface, choices: [pick.surface, ...pool].sort((a, b) => a.localeCompare(b, 'es')), dictId: pick.dictId });
    if (out.length >= max) break;
  }
  return out;
}

/** One-call pipeline. */
export function parse(text, { dictionary, conjugations = [], known = new Set(), idx } = {}) {
  const format = detectFormat(text);
  idx = idx || buildIndex(dictionary, conjugations);
  const sentences = cuesToSentences(parseCues(text, format), format).map((s, i) => ({
    id: `byo-${String(i + 1).padStart(3, '0')}`, ...s,
    tokens: tokenize(s.es).map((surface) => {
      const r = lookup(surface, idx);
      return { surface, ...(r ? { lemma: r.lemma, how: r.how, ...(r.entry ? { dictId: r.entry.id, en: r.entry.en, pos: r.entry.pos, freqRank: r.entry.freqRank } : {}) } : {}) };
    }),
  }));
  return { format, sentences, cards: makeCards(sentences, idx, known), cloze: makeCloze(sentences, idx) };
}
