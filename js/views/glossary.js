// Searchable glossary over data/dictionary.json. #/glossary
import { h, clear, icon, ICONS } from '../util.js';
import { speak } from '../speech.js';
import { loadDictionary, loadSets } from '../sets.js';

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const state = { q: '' };
const PAGE = 60;

export async function render() {
  const el = h('div', { class: 'view glossary' }, h('h1', {}, 'Glossary'));
  let dict;
  try { dict = await loadDictionary(); } catch (e) { el.append(h('p', {}, 'Could not load the glossary. ' + e.message)); return el; }
  let entries = dict.entries;
  // also include the Mexican slang list, so every expression can be found here
  try {
    const sets = await loadSets();
    const mx = sets.find((x) => x.id === 'mx-slang');
    const have = new Set(entries.map((e) => e.word.toLowerCase().replace(/[¿?¡!]/g, '')));
    const extra = (mx ? mx.cards : []).filter((c) => !have.has(c.es.toLowerCase().replace(/[¿?¡!]/g, ''))).map((c) => ({ word: c.es, en: c.en, note: c.notes }));
    entries = [...entries, ...extra];
  } catch { /* dictionary alone is fine */ }
  el.append(h('p', { class: 'muted' }, `The dictionary in frequency order, plus Mexican slang, with example sentences and audio.`));
  const search = h('input', { class: 'search', type: 'search', placeholder: 'Search Spanish or English…', value: state.q, 'aria-label': 'Search the glossary', oninput: (e) => { state.q = e.target.value; shown = PAGE; paint(); } });
  const count = h('p', { class: 'muted small' });
  const list = h('div', { class: 'gloss-list' });
  const more = h('button', { class: 'btn wide', onclick: () => { shown += PAGE; paint(); } }, 'Show more');
  el.append(search, count, list, more);
  let shown = PAGE;
  function paint() {
    const q = norm(state.q.trim());
    let rows = entries;
    if (q) {
      const starts = [], rest = [];
      for (const e of entries) {
        const w = norm(e.word), en = norm(e.en);
        if (w === q || w.startsWith(q)) starts.push(e);
        else if (w.includes(q) || en.includes(q)) rest.push(e);
      }
      rows = [...starts, ...rest];
    }
    count.textContent = `${rows.length} of ${entries.length} entries`;
    clear(list);
    if (!rows.length) list.append(h('p', { class: 'muted center' }, 'Nothing matches.'));
    rows.slice(0, shown).forEach((e) => list.append(h('div', { class: 'card gloss-row' },
      h('div', { class: 'row-between' },
        h('div', {}, h('b', { class: 'es gloss-word' }, e.word), e.lemma ? h('small', { class: 'muted' }, ` · from ${e.lemma}`) : null, h('div', {}, e.en)),
        h('button', { class: 'btn ghost', 'aria-label': `Hear ${e.word}`, onclick: () => speak(e.word) }, icon(ICONS.speaker, 20))),
      e.example ? h('div', { class: 'gloss-ex' }, h('span', { class: 'es' }, e.example.es), ' ', h('button', { class: 'btn ghost small', 'aria-label': 'Hear the example', onclick: () => speak(e.example.es) }, icon(ICONS.speaker, 16)), h('div', { class: 'muted small' }, e.example.en)) : null,
      e.note ? h('div', { class: 'muted small' }, e.note) : null)));
    more.hidden = rows.length <= shown;
  }
  paint();
  return el;
}
