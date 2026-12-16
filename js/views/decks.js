// Flashcard sets: top words (bands of 100), phrasebook situations, Mexican slang. #/decks and #/decks/:id
import { h, clear, shuffle, icon, ICONS } from '../util.js';
import * as S from '../store.js';
import { loadSets } from '../sets.js';
import { runCards, summary } from './cards.js';

const GROUPS = [['top', 'Top words (by frequency)'], ['phrase', 'Phrasebook situations'], ['mex', 'Mexican slang']];
const CATS = [['all', 'All'], ['top', 'Top 2,000'], ['phrase', 'Phrasebook'], ['mex', 'Slang']];
let cat = 'all';
const CUSTOM_KEY = 'szf.customStudy';

export async function render({ id }) {
  const el = h('div', { class: 'view decks' });
  let sets;
  try { sets = await loadSets(); } catch (e) { el.append(h('p', {}, 'Could not load the flashcard sets. ' + e.message)); return el; }
  if (id === 'custom') {
    let custom = null;
    try { custom = JSON.parse(sessionStorage.getItem(CUSTOM_KEY) || 'null'); } catch { custom = null; }
    el.append(h('a', { class: 'back', href: '#/glossary' }, icon(ICONS.back, 18), ' Glossary'), h('h1', {}, `Study · ${custom?.title || 'Filtered glossary'}`));
    if (!custom?.cards?.length) { el.append(h('p', { class: 'muted' }, 'No filtered cards yet. Pick filters in the Glossary, then tap "Study these as flashcards".'), h('a', { class: 'btn primary', href: '#/glossary' }, 'Open the Glossary')); return el; }
    const body = h('div', { class: 'quiz' });
    el.append(body);
    const start = () => {
      clear(body);
      runCards(body, { cards: shuffle(custom.cards), schedule: false, onDone: (st) => { clear(body); body.append(summary(st, h('div', { class: 'row-actions' }, h('button', { class: 'btn', onclick: start }, 'Study again'), h('a', { class: 'btn primary', href: '#/glossary' }, 'Back to Glossary')))); } });
    };
    body.append(h('p', { class: 'muted' }, `${custom.cards.length} cards from your glossary filters.`));
    start();
    return el;
  }
  if (id) {
    const set = sets.find((s) => s.id === id);
    if (!set) { el.append(h('p', {}, 'Set not found.'), h('a', { class: 'btn', href: '#/decks' }, 'All sets')); return el; }
    el.append(h('a', { class: 'back', href: '#/decks' }, icon(ICONS.back, 18), ' All sets'), h('h1', {}, set.title));
    const body = h('div', { class: 'quiz' });
    el.append(body);
    const start = () => {
      clear(body);
      runCards(body, { cards: shuffle(set.cards), schedule: true, onDone: (st) => { clear(body); body.append(summary(st, h('div', { class: 'row-actions' }, h('button', { class: 'btn', onclick: start }, 'Study again'), h('a', { class: 'btn primary', href: '#/decks' }, 'All sets')))); } });
    };
    const deckBtn = h('button', { class: 'btn' });
    const paintDeck = () => { deckBtn.textContent = S.inSet(set.id) ? '✓ In my deck (remove)' : 'Add to my deck'; };
    deckBtn.onclick = () => { if (S.inSet(set.id)) S.removeSet(set.id); else S.addSet(set.id); paintDeck(); };
    paintDeck();
    body.append(h('div', { class: 'card' }, h('p', { class: 'muted' }, `${set.cards.length} cards. Study them now, or add the set to your review deck so its cards come up in Review.`),
      h('div', { class: 'row-actions' }, h('button', { class: 'btn primary', onclick: start }, 'Study'), deckBtn)));
    const list = h('div', { class: 'card' });
    set.cards.forEach((c) => list.append(h('div', { class: 'vocab-row' }, h('b', { class: 'es' }, c.es), h('span', {}, c.en))));
    body.append(list);
    return el;
  }
  el.append(h('h1', {}, 'Flashcard sets'), h('p', { class: 'muted' }, 'Study any set as flashcards, or add it to your review deck. To drill by type or topic, filter the Glossary and tap "Study these as flashcards".'));
  const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Category' });
  const sections = h('div', {});
  const paintCats = () => {
    clear(chips);
    for (const [g, label] of CATS) chips.append(h('button', { class: 'chip' + (cat === g ? ' on' : ''), type: 'button', 'aria-pressed': cat === g ? 'true' : 'false', onclick: () => { cat = g; paintCats(); paintSections(); } }, label));
  };
  const paintSections = () => {
    clear(sections);
    for (const [g, title] of GROUPS) {
      if (cat !== 'all' && cat !== g) continue;
      const inGroup = sets.filter((x) => x.group === g);
      const sec = h('section', { class: 'card' }, h('h2', {}, title));
      for (const s of inGroup) {
        const add = h('button', { class: 'btn small' });
        const paint = () => { add.textContent = S.inSet(s.id) ? '✓ In deck' : 'Add to my deck'; };
        add.onclick = () => { if (S.inSet(s.id)) S.removeSet(s.id); else S.addSet(s.id); paint(); };
        paint();
        sec.append(h('div', { class: 'row-between set-row' }, h('a', { class: 'link-row', href: `#/decks/${s.id}` }, `${s.title} `, h('small', { class: 'muted' }, s.sub)),
          h('span', { class: 'row-actions' }, h('a', { class: 'btn small primary', href: `#/decks/${s.id}` }, 'Study'), add)));
      }
      sections.append(sec);
    }
  };
  el.append(chips, h('p', { class: 'muted small' }, h('a', { href: '#/glossary' }, 'Filter the glossary by type, topic or source ›')), sections);
  paintCats();
  paintSections();
  return el;
}
