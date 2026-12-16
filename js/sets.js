// Extra flashcard sets: top-word bands, phrasebook situations, Mexican slang. Loaded on demand.
import * as S from './store.js';
import { allUnits } from './data.js';

const cache = {};
async function get(file) {
  if (!cache[file]) cache[file] = fetch(`data/${file}`).then((r) => { if (!r.ok) throw new Error(`Could not load ${file}`); return r.json(); });
  return cache[file];
}
export const loadDictionary = () => get('dictionary.json');

let setsPromise = null;
/** All extra sets: [{id, group, title, sub, cards:[{id, es, en, notes}]}] */
export function loadSets() {
  if (!setsPromise) setsPromise = Promise.all([get('top-words.json'), get('phrasebook.json'), get('mexican.json'), get('dictionary.json')]).then(([tw, pb, mx, dict]) => {
    const byId = Object.fromEntries(dict.entries.map((e) => [e.id, e]));
    const sets = [];
    for (const b of tw.bands) {
      sets.push({ id: b.id, group: 'top', title: b.title, sub: `${b.items.length} words`, cards: b.items.map((i) => {
        const e = byId[i.dictId];
        const note = [i.lemma ? `from ${i.lemma}` : '', e?.note || '', e?.example ? `e.g. ${e.example.es} (${e.example.en})` : ''].filter(Boolean).join(' · ');
        return { id: `tw-${i.rank}`, es: i.word, en: i.en, notes: note };
      }) });
    }
    for (const s of pb.situations) {
      sets.push({ id: `pb-${s.id}`, group: 'phrase', title: s.titleEn, sub: `${s.phrases.length} phrases`, cards: s.phrases.map((p) => ({ id: p.id, es: p.es, en: p.en, notes: p.note || '' })) });
    }
    sets.push({ id: 'mx-slang', group: 'mex', title: 'Mexican slang', sub: `${mx.slang.length} expressions`, cards: mx.slang.map((m) => ({ id: m.id, es: m.es, en: m.en, notes: [m.example ? `${m.example.es} (${m.example.en})` : '', m.note || ''].filter(Boolean).join(' · ') })) });
    return sets;
  });
  return setsPromise;
}

/** Cards from extra sets that Simon added to his review deck. */
export async function extraDeckCards() {
  const ids = Object.keys(S.get().sets || {});
  if (!ids.length) return [];
  const sets = await loadSets();
  return sets.filter((s) => ids.includes(s.id)).flatMap((s) => s.cards);
}
export const unitDeckCards = () => allUnits.filter((u) => S.get().deck[u.id]).flatMap((u) => u.vocab.map((c) => ({ ...c, unit: u.id })));
