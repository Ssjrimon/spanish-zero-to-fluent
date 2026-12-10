// node tools/byo-parse.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { detectFormat, parseCues, splitSentences, buildIndex, lookup, parse } from './byo-parse.mjs';
const data = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'));
const dictionary = data('dictionary.json'), conjugations = data('conjugations.json');
const idx = buildIndex(dictionary, conjugations);

const SRT = `1
00:00:01,000 --> 00:00:03,500
<i>Hola, ¿cómo estás?</i>

2
00:00:03,600 --> 00:00:06,000
Ayer fui al mercado
con mi hermana.

3
00:00:06,100 --> 00:00:08,000
[MÚSICA] ¡Qué padre! Me gustan los tacos.
`;
const VTT = `WEBVTT

NOTE made by hand

00:00.000 --> 00:02.000
- Buenos días, Sr. López.

00:02.500 --> 00:04.000 align:start
- Cuesta 3.50 pesos.
`;
const LYRICS = `Eres lo que más quiero en este mundo
eres mi pensamiento más profundo

¿Dónde estás?`;

// format detection
assert.equal(detectFormat(SRT), 'srt');
assert.equal(detectFormat(VTT), 'vtt');
assert.equal(detectFormat(LYRICS), 'plain');

// cues
const srt = parseCues(SRT);
assert.equal(srt.length, 3);
assert.deepEqual([srt[0].start, srt[0].end, srt[0].text], [1000, 3500, 'Hola, ¿cómo estás?']);
assert.equal(srt[2].text, '¡Qué padre! Me gustan los tacos.');
const vtt = parseCues(VTT);
assert.equal(vtt.length, 2);
assert.equal(vtt[0].text, 'Buenos días, Sr. López.');

// sentence splitting
assert.deepEqual(splitSentences('Hola. ¿Cómo estás? ¡Muy bien! Cuesta 3.50 pesos, Sr. López.'), ['Hola.', '¿Cómo estás?', '¡Muy bien!', 'Cuesta 3.50 pesos, Sr. López.']);

// lookup
assert.equal(lookup('fui', idx).lemma, 'ser'); // first verb in frequency order owning the form
assert.equal(lookup('gustan', idx).lemma, 'gustar');
assert.equal(lookup('hermanas', idx).lemma, 'hermana');
assert.equal(lookup('altas', idx).lemma, 'alto');
assert.equal(lookup('dímelo', idx).lemma, 'decir');
assert.equal(lookup('ciudades', idx).lemma, 'ciudad');
assert.equal(lookup('xyzzy', idx), null);

// full pipeline: subtitles merge a sentence across cues and keep timing
const r = parse(SRT, { idx });
assert.equal(r.format, 'srt');
assert.deepEqual(r.sentences.map((s) => s.es), ['Hola, ¿cómo estás?', 'Ayer fui al mercado con mi hermana.', '¡Qué padre!', 'Me gustan los tacos.']);
assert.deepEqual([r.sentences[1].start, r.sentences[1].end], [3600, 6000]);
assert.ok(r.cards.length >= 5 && r.cards.every((c) => c.dictId && c.back));
assert.ok(r.cloze.length >= 2 && r.cloze.every((c) => c.sentenceEs.includes('___') && c.choices.includes(c.answer)));

// lyrics: one sentence per line
const l = parse(LYRICS, { idx });
assert.equal(l.sentences.length, 3);
assert.equal(l.sentences[2].es, '¿Dónde estás?');

// known words are excluded from cards
const known = new Set(r.cards.map((c) => c.dictId));
assert.equal(parse(SRT, { idx, known }).cards.length, 0);

console.log('byo-parse: all tests passed');
console.log(JSON.stringify(r.cloze.slice(0, 2)));
