// Searchable glossary over data/dictionary.json, with Type / Topic / Source filters. #/glossary
import { h, clear, icon, ICONS } from '../util.js';
import { speak } from '../speech.js';
import { loadDictionary, loadSets } from '../sets.js';

const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const state = { q: '', type: 'all', topic: 'all', source: 'all', situation: 'all' };
const PAGE = 60;
export const CUSTOM_KEY = 'szf.customStudy';

const TYPES = [
  ['all', 'All'], ['n', 'Nouns'], ['v', 'Verbs'], ['adj', 'Adjectives'], ['adv', 'Adverbs'], ['pron', 'Pronouns'],
  ['prep', 'Prepositions'], ['conj', 'Conjunctions'], ['num', 'Numbers'], ['interj', 'Interjections'], ['other', 'Other'],
];
const POS_SHORT = { n: 'noun', v: 'verb', adj: 'adj', adv: 'adv', pron: 'pron', prep: 'prep', conj: 'conj', num: 'num', interj: 'interj', phrase: 'phrase' };
const MAIN_POS = new Set(['n', 'v', 'adj', 'adv', 'pron', 'prep', 'conj', 'num', 'interj']);
const SOURCES = [['all', 'All'], ['top', 'Top 2,000'], ['phrase', 'Phrasebook'], ['mex', 'Mexican slang']];

const clean = (s) => String(s ?? '').toLowerCase().replace(/[¿?¡!.,]/g, '').trim();
const topicIds = (x) => (Array.isArray(x?.topic) ? x.topic.map(String) : typeof x?.topic === 'string' && x.topic ? [x.topic] : []);

/** data/categories.json may not exist yet. Accepts a list, {categories|topics: [...]}, or an id -> label map. */
async function loadCategories() {
  try {
    const r = await fetch('data/categories.json');
    if (!r.ok) return null;
    const raw = await r.json();
    const lists = Array.isArray(raw) ? [raw] : [raw?.categories, raw?.topics, raw?.phrasebookSituations].filter(Array.isArray);
    const map = new Map();
    if (lists.length) {
      for (const list of lists) for (const c of list) {
        if (typeof c === 'string') { if (!map.has(c)) map.set(c, { label: c }); }
        else if (c && (c.id ?? c.key) != null && !map.has(String(c.id ?? c.key))) map.set(String(c.id ?? c.key), { label: String(c.en ?? c.label ?? c.labelEn ?? c.name ?? c.title ?? c.id ?? c.key), count: typeof c.count === 'number' ? c.count : undefined });
      }
    } else if (raw && typeof raw === 'object') {
      for (const [k, v] of Object.entries(raw)) map.set(k, { label: typeof v === 'string' ? v : String(v?.en ?? v?.label ?? v?.name ?? k), count: typeof v?.count === 'number' ? v.count : undefined });
    }
    return map;
  } catch { return null; }
}

async function loadJson(file) {
  try { const r = await fetch(`data/${file}`); return r.ok ? await r.json() : null; } catch { return null; }
}

function chipRow(label, items, current, onPick) {
  return h('div', { class: 'filter-row' }, h('div', { class: 'chip-label' }, label),
    h('div', { class: 'chips', role: 'group', 'aria-label': label },
      items.map(([id, text]) => h('button', { class: 'chip' + (current === id ? ' on' : ''), type: 'button', 'aria-pressed': current === id ? 'true' : 'false', onclick: () => onPick(id) }, text))));
}

export async function render() {
  const el = h('div', { class: 'view glossary' }, h('h1', {}, 'Glossary'));
  let dict;
  try { dict = await loadDictionary(); } catch (e) { el.append(h('p', {}, 'Could not load the glossary. ' + e.message)); return el; }

  // Topic tags may also live on top-words items; map them onto dictionary entries by dictId.
  const tw = await loadJson('top-words.json');
  const twTopics = new Map();
  for (const b of tw?.bands || []) for (const i of b.items || []) if (i.dictId && topicIds(i).length) twTopics.set(i.dictId, topicIds(i));

  let entries = dict.entries.map((e) => ({
    ...e,
    topic: [...new Set([...topicIds(e), ...(twTopics.get(e.id) || [])])],
    _src: new Set([e.freqSrc === 'freq2000' || (e.freqRank && e.freqRank <= 2000) ? 'top' : 'dict']),
  }));

  // Mexican slang: tag matching dictionary words, add the rest as their own rows
  try {
    const sets = await loadSets();
    const mx = sets.find((x) => x.id === 'mx-slang');
    const mxRaw = (await loadJson('mexican.json'))?.slang || [];
    const rawById = new Map(mxRaw.map((m) => [m.id, m]));
    const byWord = new Map(entries.map((e) => [clean(e.word), e]));
    for (const c of mx ? mx.cards : []) {
      const raw = rawById.get(c.id) || {};
      const hit = byWord.get(clean(c.es));
      if (hit) { hit._src.add('mex'); hit.topic = [...new Set([...topicIds(hit), ...topicIds(raw)])]; }
      else entries.push({ word: c.es, en: c.en, note: c.notes, pos: raw.pos, topic: topicIds(raw), _src: new Set(['mex']) });
    }
  } catch { /* dictionary alone is fine */ }

  // Phrasebook phrases, tagged with their situation
  const situations = [];
  const pb = await loadJson('phrasebook.json');
  for (const s of pb?.situations || []) {
    situations.push([s.id, s.titleEn]);
    for (const p of s.phrases || []) entries.push({ word: p.es, en: p.en, note: p.note, topic: topicIds(p), _src: new Set(['phrase']), _situation: s.id, id: p.id });
  }

  const categories = await loadCategories();
  const usedTopics = new Set(entries.flatMap((e) => topicIds(e)));
  const topicItems = usedTopics.size
    ? [['all', 'All'], ...[...usedTopics].map((id) => { const c = categories?.get(id); const label = c?.label ?? id.replace(/[-_]/g, ' '); return [id, c?.count != null ? `${label} (${c.count})` : label]; }).sort((a, b) => a[1].localeCompare(b[1]))]
    : [];
  if (state.topic !== 'all' && !usedTopics.has(state.topic)) state.topic = 'all';

  el.append(h('p', { class: 'muted' }, 'The dictionary in frequency order, plus Mexican slang and phrasebook phrases, with example sentences and audio. Filter by type, topic or source, then study the results as flashcards.'));
  const search = h('input', { class: 'search', type: 'search', placeholder: 'Search Spanish or English…', value: state.q, 'aria-label': 'Search the glossary', oninput: (e) => { state.q = e.target.value; shown = PAGE; paint(); } });
  const filters = h('div', { class: 'gloss-filters' });
  const count = h('p', { class: 'muted small gloss-count', 'aria-live': 'polite' });
  const actions = h('div', { class: 'row-actions gloss-actions' });
  const list = h('div', { class: 'gloss-list' });
  const more = h('button', { class: 'btn wide', onclick: () => { shown += PAGE; paint(); } }, 'Show more');
  el.append(search, filters, count, actions, list, more);
  let shown = PAGE;
  let rows = [];

  function filtered() {
    const q = norm(state.q.trim());
    let out = entries;
    if (state.type !== 'all') out = out.filter((e) => (state.type === 'other' ? !MAIN_POS.has(e.pos) : e.pos === state.type));
    if (state.topic !== 'all') out = out.filter((e) => topicIds(e).includes(state.topic));
    if (state.source !== 'all') out = out.filter((e) => e._src.has(state.source));
    if (state.source === 'phrase' && state.situation !== 'all') out = out.filter((e) => e._situation === state.situation);
    if (!q) return out;
    const starts = [], rest = [];
    for (const e of out) {
      const w = norm(e.word), en = norm(e.en);
      if (w === q || w.startsWith(q)) starts.push(e);
      else if (w.includes(q) || en.includes(q)) rest.push(e);
    }
    return [...starts, ...rest];
  }

  function paintFilters() {
    clear(filters);
    filters.append(chipRow('Type', TYPES, state.type, (id) => { state.type = id; shown = PAGE; paintFilters(); paint(); }));
    if (topicItems.length) filters.append(chipRow('Topic', topicItems, state.topic, (id) => { state.topic = id; shown = PAGE; paintFilters(); paint(); }));
    filters.append(chipRow('Source', SOURCES, state.source, (id) => { state.source = id; state.situation = 'all'; shown = PAGE; paintFilters(); paint(); }));
    if (state.source === 'phrase' && situations.length) filters.append(chipRow('Situation', [['all', 'All situations'], ...situations], state.situation, (id) => { state.situation = id; shown = PAGE; paintFilters(); paint(); }));
    // Keep each row's picked chip in view (the rows scroll sideways).
    requestAnimationFrame(() => filters.querySelectorAll('.chips').forEach((row) => { const on = row.querySelector('.chip.on'); if (on) row.scrollLeft = Math.max(0, on.offsetLeft - row.offsetLeft); }));
  }

  function filterTitle() {
    const parts = [];
    if (state.type !== 'all') parts.push(TYPES.find(([id]) => id === state.type)?.[1]);
    if (state.topic !== 'all') parts.push(topicItems.find(([id]) => id === state.topic)?.[1]);
    if (state.source !== 'all') parts.push(SOURCES.find(([id]) => id === state.source)?.[1]);
    if (state.source === 'phrase' && state.situation !== 'all') parts.push(situations.find(([id]) => id === state.situation)?.[1]);
    if (state.q.trim()) parts.push(`“${state.q.trim()}”`);
    return parts.length ? parts.join(' · ') : 'Glossary';
  }

  function studyThese() {
    const seen = new Set();
    const cards = [];
    rows.forEach((e, i) => {
      const key = clean(e.word) + '|' + clean(e.en);
      if (seen.has(key)) return;
      seen.add(key);
      const notes = [e.lemma ? `from ${e.lemma}` : '', e.example ? `e.g. ${e.example.es} (${e.example.en})` : '', e.note || ''].filter(Boolean).join(' · ');
      cards.push({ id: `custom-${e.id ?? i}-${i}`, es: e.word, en: e.en, notes });
    });
    try { sessionStorage.setItem(CUSTOM_KEY, JSON.stringify({ title: filterTitle(), cards })); } catch { /* ignore */ }
    location.hash = '#/decks/custom';
  }

  function paint() {
    rows = filtered();
    const active = !!(state.type !== 'all' || state.topic !== 'all' || state.source !== 'all' || state.q.trim());
    count.textContent = `${rows.length.toLocaleString('en-US')} of ${entries.length.toLocaleString('en-US')} entries${active ? ' match' : ''}`;
    clear(actions);
    if (rows.length) actions.append(h('button', { class: 'btn primary', type: 'button', onclick: studyThese }, `Study these as flashcards (${rows.length.toLocaleString('en-US')})`));
    if (active) actions.append(h('button', { class: 'btn', type: 'button', onclick: () => { state.q = ''; state.type = 'all'; state.topic = 'all'; state.source = 'all'; state.situation = 'all'; search.value = ''; shown = PAGE; paintFilters(); paint(); } }, 'Clear filters'));
    clear(list);
    if (!rows.length) list.append(h('p', { class: 'muted center' }, 'Nothing matches.'));
    rows.slice(0, shown).forEach((e) => list.append(h('div', { class: 'card gloss-row' },
      h('div', { class: 'row-between' },
        h('div', {}, e.freqRank ? h('span', { class: 'gloss-rank' }, '#' + String(e.freqRank).padStart(4, '0')) : null, h('b', { class: 'es gloss-word' }, e.word), e.pos && POS_SHORT[e.pos] ? h('em', { class: 'gloss-pos' }, POS_SHORT[e.pos] + (e.gender ? ' · ' + e.gender : '')) : null, e.lemma ? h('small', { class: 'muted' }, ` · from ${e.lemma}`) : null, h('div', {}, e.en)),
        h('button', { class: 'btn ghost', 'aria-label': `Hear ${e.word}`, onclick: () => speak(e.word) }, icon(ICONS.speaker, 20))),
      e.example ? h('div', { class: 'gloss-ex' }, h('span', { class: 'es' }, e.example.es), ' ', h('button', { class: 'btn ghost small', 'aria-label': 'Hear the example', onclick: () => speak(e.example.es) }, icon(ICONS.speaker, 16)), h('div', { class: 'muted small' }, e.example.en)) : null,
      e.note ? h('div', { class: 'muted small' }, e.note) : null)));
    more.hidden = rows.length <= shown;
  }
  paintFilters();
  paint();
  return el;
}
