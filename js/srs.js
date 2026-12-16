// SM-2-lite spaced repetition + global review deck.
import * as S from './store.js';
import { allUnits } from './data.js';
import { today, addDays } from './util.js';

const state = () => S.get();

export function deckCards() {
  const deck = state().deck;
  return [...allUnits.filter((u) => deck[u.id]).flatMap((u) => u.vocab.map((c) => ({ ...c, unit: u.id }))), ...extraCards];
}
// Cards from extra sets (top words, phrasebook, Mexican slang) that were added to the deck; filled by loadExtraDeck().
let extraCards = [];
export function setExtraCards(cards) { extraCards = cards; }
export const isDue = (id) => { const c = state().cards[id]; return !!c && c.due <= today(); };
export const isNew = (id) => !state().cards[id];
export const newQuotaLeft = () => Math.max(0, S.settings().newPerDay - (state().newSeen[today()] || 0));

/** Review queue across all unit decks: due cards first (oldest due first), then new cards up to the daily quota. */
export function reviewQueue() {
  const cards = deckCards();
  const due = cards.filter((c) => isDue(c.id)).sort((a, b) => state().cards[a.id].due.localeCompare(state().cards[b.id].due));
  const fresh = cards.filter((c) => isNew(c.id)).slice(0, newQuotaLeft());
  return { due, fresh, all: [...due, ...fresh], deckSize: cards.length };
}
export function unitQueue(unit, cap = 20) {
  const cards = unit.vocab.map((c) => ({ ...c, unit: unit.id }));
  return [...cards.filter((c) => isDue(c.id)), ...cards.filter((c) => isNew(c.id)).slice(0, cap)];
}

function next(card, g) {
  let { ef = 2.5, int = 0, reps = 0, lapses = 0 } = card || {};
  if (g === 'again') { reps = 0; int = 0; lapses++; ef = Math.max(1.3, ef - 0.2); }
  else {
    reps++;
    if (g === 'good') int = reps === 1 ? 1 : reps === 2 ? 3 : Math.max(int + 1, Math.round(int * ef));
    else { int = reps === 1 ? 3 : reps === 2 ? 7 : Math.max(int + 2, Math.round(int * ef * 1.3)); ef += 0.1; }
  }
  return { ef: Math.round(ef * 100) / 100, int, reps, lapses, due: addDays(today(), int) };
}
export function preview(id, g) {
  const n = next(state().cards[id], g).int;
  return n === 0 ? '<1d' : n + 'd';
}
export function grade(id, g) {
  const wasNew = isNew(id);
  S.update((s) => {
    s.cards[id] = next(s.cards[id], g);
    if (wasNew) s.newSeen[today()] = (s.newSeen[today()] || 0) + 1;
  });
  S.touch();
}
