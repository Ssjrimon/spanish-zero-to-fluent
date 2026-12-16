// Flashcard sets: top words (bands of 100), phrasebook situations, Mexican slang. #/decks and #/decks/:id
import { h, clear, shuffle, icon, ICONS } from '../util.js';
import * as S from '../store.js';
import { loadSets } from '../sets.js';
import { runCards, summary } from './cards.js';

const GROUPS = [['top', 'Top words (by frequency)'], ['phrase', 'Phrasebook situations'], ['mex', 'Mexican slang']];

export async function render({ id }) {
  const el = h('div', { class: 'view decks' });
  let sets;
  try { sets = await loadSets(); } catch (e) { el.append(h('p', {}, 'Could not load the flashcard sets. ' + e.message)); return el; }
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
  el.append(h('h1', {}, 'Flashcard sets'), h('p', { class: 'muted' }, 'Study any set as flashcards, or add it to your review deck.'));
  for (const [g, title] of GROUPS) {
    const sec = h('section', { class: 'card' }, h('h2', {}, title));
    for (const s of sets.filter((x) => x.group === g)) {
      const add = h('button', { class: 'btn small' });
      const paint = () => { add.textContent = S.inSet(s.id) ? '✓ In deck' : 'Add to my deck'; };
      add.onclick = () => { if (S.inSet(s.id)) S.removeSet(s.id); else S.addSet(s.id); paint(); };
      paint();
      sec.append(h('div', { class: 'row-between set-row' }, h('a', { class: 'link-row', href: `#/decks/${s.id}` }, `${s.title} `, h('small', { class: 'muted' }, s.sub)),
        h('span', { class: 'row-actions' }, h('a', { class: 'btn small primary', href: `#/decks/${s.id}` }, 'Study'), add)));
    }
    el.append(sec);
  }
  return el;
}
