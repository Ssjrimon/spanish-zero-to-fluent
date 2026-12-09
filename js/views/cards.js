// Flashcard runner (unit flashcards + global review) and the unit flashcards route.
import { h, clear, shuffle, icon, ICONS, append } from '../util.js';
import { unitById } from '../data.js';
import * as S from '../store.js';
import * as SRS from '../srs.js';
import { speak } from '../speech.js';
import { vocabText } from '../text.js';
import { lockReason } from '../progress.js';

/**
 * @param {HTMLElement} root
 * @param {{cards:Array, schedule:boolean, onDone:(stats)=>void}} cfg
 */
export function runCards(root, { cards, schedule = true, onDone }) {
  const queue = cards.slice();
  const total = queue.length;
  const stats = { again: 0, good: 0, easy: 0, total };
  const esFirst = S.settings().direction !== 'en-es';
  let seen = 0;

  function show() {
    clear(root);
    if (!queue.length) { onDone(stats); return; }
    const c = queue[0];
    let flipped = false;
    const front = esFirst ? c.es : c.en;
    const back = esFirst ? c.en : c.es;
    const face = h('div', { class: 'flash-face' });
    const paint = () => {
      clear(face);
      face.classList.toggle('flipped', flipped);
      const isEs = (!flipped && esFirst) || (flipped && !esFirst);
      append(face, [
        h('div', { class: 'flash-text' + (isEs ? ' es' : '') }, flipped ? back : front),
        flipped && c.notes ? h('div', { class: 'flash-note' }, c.notes) : null,
        h('div', { class: 'flash-hint' }, flipped ? '' : 'Tap to flip')]);
    };
    const card = h('div', { class: 'flashcard', role: 'button', tabindex: 0, 'aria-label': 'Flip card', onclick: flip }, face);
    function flip() {
      if (flipped) return;
      flipped = true; paint(); buildRate();
      root.querySelector('.flip-help')?.remove();
      speak(vocabText(c));
    }
    card.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
    const rate = h('div', { class: 'rate' });
    function buildRate() {
      clear(rate);
      const mk = (g, label, cls) => h('button', { class: 'btn ' + cls, onclick: () => answer(g) }, label, h('small', {}, schedule ? SRS.preview(c.id, g) : ''));
      rate.append(mk('again', 'Again', 'bad'), mk('good', 'Good', 'good'), mk('easy', 'Easy', 'primary'));
    }
    function answer(g) {
      stats[g]++;
      seen++;
      if (schedule) SRS.grade(c.id, g); else S.touch();
      queue.shift();
      if (g === 'again') queue.splice(Math.min(queue.length, 3), 0, c); // see it again soon this session
      show();
    }
    paint();
    append(root, [
      h('div', { class: 'q-head' }, h('span', {}, `${queue.length} left`), h('div', { class: 'progress slim' }, h('div', { class: 'progress-fill', style: `width:${(seen / (seen + queue.length)) * 100}%` }))),
      card,
      h('div', { class: 'flash-tools' }, h('button', { class: 'btn ghost', onclick: () => speak(vocabText(c)) }, icon(ICONS.speaker, 20), ' Hear it'),
        c.label ? h('span', { class: 'muted small' }, c.label) : null),
      rate,
      h('p', { class: 'muted small center flip-help' }, 'Flip the card, then rate how well you knew it.')]);
  }
  show();
}

export function summary(stats, extra) {
  return h('div', { class: 'card result' },
    h('h2', {}, 'Session complete 🎉'),
    h('p', {}, `${stats.total} cards · `, h('span', { class: 'bad-t' }, `${stats.again} again`), ' · ', h('span', { class: 'good-t' }, `${stats.good} good`), ' · ', `${stats.easy} easy`),
    extra);
}

export function render({ id }) {
  const u = unitById[id];
  if (!u) return h('p', {}, 'Unit not found.');
  const r = lockReason(u);
  const el = h('div', { class: 'view cards' }, h('a', { class: 'back', href: `#/unit/${id}` }, icon(ICONS.back, 18), ' Lesson'),
    h('h1', {}, `Flashcards · ${u.code || 'Unit ' + id.replace('-', '.')}`));
  if (r) { el.append(h('p', {}, r)); return el; }
  S.openUnit(id);
  const body = h('div', { class: 'quiz' });
  el.append(body);
  function start(cram) {
    clear(body);
    const q = cram ? shuffle(u.vocab.map((c) => ({ ...c, unit: id }))) : SRS.unitQueue(u);
    if (!q.length) {
      body.append(h('div', { class: 'card' }, h('h2', {}, 'All caught up ✓'), h('p', { class: 'muted' }, 'Nothing in this unit is due right now. Your next reviews will show up on the Review tab.'),
        h('button', { class: 'btn primary', onclick: () => start(true) }, 'Practice all cards anyway'), ' ', h('a', { class: 'btn', href: `#/unit/${id}` }, 'Back to lesson')));
      return;
    }
    runCards(body, { cards: q, schedule: !cram, onDone: (st) => { clear(body); body.append(summary(st, h('div', { class: 'row-actions' }, h('button', { class: 'btn', onclick: () => start(true) }, 'Practice again'), h('a', { class: 'btn primary', href: `#/unit/${id}` }, 'Back to lesson')))); } });
  }
  start(false);
  return el;
}
