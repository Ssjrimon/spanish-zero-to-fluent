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
    const card = h('div', { class: 'flashcard', role: 'button', tabindex: 0, 'aria-label': 'Flip card', onclick: flip });
    const face = h('div', { class: 'flash-face' });
    const isBO = () => document.documentElement.getAttribute('data-skin') === 'bo';
    // Mockup flashcard labels (BO1 themes show both sides at once).
    const sideLabel = (isEs) => {
      const t = document.documentElement.getAttribute('data-theme');
      if (t === 'bo-a') return isEs ? 'Transmisión · Spanish' : 'Decrypted · English';
      if (t === 'bo-d') return isEs ? 'Transmission · Spanish' : 'Decoded · English';
      return isEs ? 'Spanish' : 'Translation';
    };
    const setTitle = () => (root.closest('.view')?.querySelector('h1')?.textContent || '').replace(/^Flashcards · /, '');
    const paint = () => {
      clear(face);
      const both = isBO();
      face.classList.toggle('flipped', flipped && !both);
      face.classList.toggle('both', both);
      card.classList.toggle('both', both);
      if (both) {
        const topEs = esFirst, botEs = !esFirst;
        face.append(
          h('div', { class: 'flash-hd' }, h('span', {}, 'Intercept // ' + (topEs ? 'phrase' : 'translation')), h('b', {}, setTitle())),
          h('div', { class: 'flash-side top' },
            h('div', { class: 'flash-lbl' }, sideLabel(topEs)),
            h('div', { class: 'flash-text' + (topEs ? ' es' : '') }, front),
            h('div', { class: 'flash-play' }, h('button', { class: 'btn ghost play-btn', type: 'button', 'aria-label': 'Hear it', onclick: (e) => { e.stopPropagation(); speak(vocabText(c)); } }, icon(ICONS.speaker, 20)),
              h('span', {}, document.documentElement.getAttribute('data-theme') === 'bo-a' ? 'Playback' : 'Listen'))),
          h('div', { class: 'flash-side bottom' + (flipped ? ' shown' : '') },
            h('div', { class: 'flash-lbl' }, sideLabel(botEs)),
            flipped ? h('div', { class: 'flash-text' + (botEs ? ' es' : '') }, back) : h('div', { class: 'flash-text flash-cover' }, 'Tap the card to decode'),
            flipped && c.notes ? h('div', { class: 'flash-note' }, c.notes) : null,
            flipped && c.label ? h('div', { class: 'flash-src' }, c.label) : null));
        return;
      }
      face.classList.toggle('flipped', flipped);
      const isEs = (!flipped && esFirst) || (flipped && !esFirst);
      append(face, [
        h('div', { class: 'flash-text' + (isEs ? ' es' : '') }, flipped ? back : front),
        flipped && c.notes ? h('div', { class: 'flash-note' }, c.notes) : null,
        h('div', { class: 'flash-hint' }, flipped ? '' : 'Tap to flip')]);
    };
    card.append(face);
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
    if (isBO() && flipped) buildRate();
    const onTheme = () => { if (!face.isConnected) { document.removeEventListener('themechange', onTheme); return; } paint();  if (!isBO() && !flipped) clear(rate); };
    document.addEventListener('themechange', onTheme);
    append(root, [
      h('div', { class: 'q-head' }, h('span', {}, `${queue.length} left`), h('div', { class: 'progress slim' }, h('div', { class: 'progress-fill', style: `width:${(seen / (seen + queue.length)) * 100}%` }))),
      card,
      h('div', { class: 'flash-tools' }, h('button', { class: 'btn ghost', onclick: () => speak(vocabText(c)) }, icon(ICONS.speaker, 20), ' Hear it'),
        c.label ? h('span', { class: 'muted small' }, c.label) : null),
      rate,
      h('p', { class: 'muted small center flip-help' }, isBO() ? 'Read the prompt, tap the card to decode the other side, then rate how well you knew it.' : 'Flip the card, then rate how well you knew it.')]);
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
