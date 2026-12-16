import { h, clear, icon } from '../util.js';
import * as S from '../store.js';
import * as SRS from '../srs.js';
import { runCards, summary } from './cards.js';
import { extraDeckCards } from '../sets.js';

export async function render() {
  SRS.setExtraCards(await extraDeckCards().catch(() => []));
  const el = h('div', { class: 'view review' }, h('h1', {}, 'Review'));
  const body = h('div', { class: 'quiz' });
  el.append(body);

  function home() {
    clear(body);
    const q = SRS.reviewQueue();
    if (!q.deckSize) {
      body.append(h('div', { class: 'card' }, h('h2', {}, 'Your deck is empty'), h('p', { class: 'muted' }, 'Open a lesson and its vocabulary joins your review deck automatically. You can also add flashcard sets (top words, phrasebook, Mexican slang).'), h('a', { class: 'btn primary', href: '#/course' }, 'Go to the course'), ' ', h('a', { class: 'btn', href: '#/decks' }, 'Flashcard sets')));
      return;
    }
    const cards = Object.values(S.get().cards);
    const learned = cards.filter((c) => c.reps > 0).length;
    body.append(h('div', { class: 'card hero' },
      h('div', { class: 'big' }, q.all.length), h('p', { class: 'muted' }, 'cards to review today'),
      h('p', { class: 'small muted' }, `${q.due.length} due · ${q.fresh.length} new (limit ${S.settings().newPerDay}/day)`),
      q.all.length ? h('button', { class: 'btn primary wide', onclick: start }, 'Start review') : h('p', {}, '🎉 You are all caught up for today.')),
    h('div', { class: 'card' }, h('h2', {}, 'Your deck'), h('p', { class: 'muted' }, `${q.deckSize} cards from ${Object.keys(S.get().deck).length} opened units · ${learned} learned so far`),
      h('p', { class: 'small muted' }, 'Tip: Good moves a card out by 1, 3, then longer days; Again brings it back today.')));
  }
  function start() {
    clear(body);
    const q = SRS.reviewQueue();
    runCards(body, { cards: q.all, schedule: true, onDone: (st) => { clear(body); body.append(summary(st, h('button', { class: 'btn primary', onclick: home }, 'Done'))); } });
  }
  home();
  return el;
}
