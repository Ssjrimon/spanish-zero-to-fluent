import { h, progressBar, pct, today, addDays, icon, ICONS } from '../util.js';
import { course } from '../data.js';
import * as S from '../store.js';
import { nextTask, nextMexican, overall, isDone, checkPassed } from '../progress.js';
import { reviewQueue } from '../srs.js';
import { installPrompt } from '../install.js';

export function render() {
  const el = h('div', { class: 'view home' });
  const o = overall();
  const q = reviewQueue();
  const st = S.streak();
  const task = nextTask();

  el.append(h('h1', {}, 'Hola, Simon 👋'), h('p', { class: 'muted' }, course.title));

  /* today's lesson */
  const today_ = h('section', { class: 'card hero' }, h('div', { class: 'kicker' }, "Today's lesson"));
  if (task.type === 'unit') {
    const u = task.unit;
    today_.append(h('h2', {}, `Unit ${u.id.replace('-', '.')} · ${u.title}`),
      h('p', { class: 'muted' }, `${task.stage.title} · ${u.vocab.length} cards · ${u.exercises.length} exercises`),
      h('a', { class: 'btn primary wide', href: `#/unit/${u.id}` }, S.get().deck[u.id] ? 'Continue lesson' : 'Start lesson'));
  } else if (task.type === 'check') {
    today_.append(h('h2', {}, `${task.stage.title} check`), h('p', { class: 'muted' }, 'All units done. Take the check to unlock the next stage.'),
      h('a', { class: 'btn primary wide', href: `#/check/${task.stage.id}` }, 'Take the check'));
  } else {
    today_.append(h('h2', {}, '🎉 Course complete'), h('p', { class: 'muted' }, 'Keep going with reviews, the Mexican track and the resource library.'));
  }
  const mx = nextMexican();
  if (mx) today_.append(h('a', { class: 'link-row', href: `#/unit/${mx.id}` }, `🇲🇽 Mexican track next: ${mx.code} · ${mx.title}`));
  el.append(today_);

  /* stats */
  const stats = h('div', { class: 'stats' },
    h('a', { class: 'card stat', href: '#/review' }, h('div', { class: 'big' }, q.all.length), h('div', { class: 'muted' }, 'reviews due'),
      h('small', {}, q.deckSize ? `${q.due.length} due · ${q.fresh.length} new` : 'open a lesson to start your deck')),
    h('div', { class: 'card stat' }, h('div', { class: 'big' }, '🔥 ' + st), h('div', { class: 'muted' }, st === 1 ? 'day streak' : 'day streak'),
      h('small', {}, S.activeToday() ? 'done for today ✓' : 'study today to keep it')));
  el.append(stats);

  /* week dots */
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(today(), -i);
    const on = (S.get().activity[d] || 0) > 0;
    const dt = new Date(d + 'T00:00:00');
    days.push(h('div', { class: 'dot-day' + (on ? ' on' : '') }, h('span', { class: 'dot' }, on ? '✓' : ''), h('small', {}, dt.toLocaleDateString(undefined, { weekday: 'narrow' }))));
  }
  el.append(h('div', { class: 'week' }, days));

  /* overall progress */
  el.append(h('section', { class: 'card' },
    h('div', { class: 'row-between' }, h('h2', {}, 'Overall progress'), h('b', {}, `${pct(o.done, o.total)}%`)),
    progressBar(o.done, o.total, 'Overall progress'),
    h('p', { class: 'muted small' }, `${o.done} of ${o.total} units complete across Stages 0–5`),
    h('a', { class: 'link-row', href: '#/course' }, 'Open the course map →')));

  const s1 = checkPassed(1);
  el.append(h('a', { class: 'card link-card', href: '#/accents' }, h('div', { class: 'row-between' }, h('h2', {}, '🌎 Accents'), h('span', { class: 'chip static' }, s1 ? 'Ready for you' : 'Best after Stage 1')),
    h('p', { class: 'muted small' }, 'Hear the same phrase from Mexico, Spain, Argentina, Colombia and more, then test your ear.')));

  el.append(h('section', { class: 'card' }, h('h2', {}, '📖 Glossary and flashcard sets'),
    h('p', { class: 'muted small' }, 'Search the dictionary with audio, or study top words, phrasebook situations and Mexican slang as flashcards.'),
    h('div', { class: 'row-actions' }, h('a', { class: 'btn', href: '#/glossary' }, 'Glossary'), h('a', { class: 'btn', href: '#/decks' }, 'Flashcard sets'))));

  el.append(h('section', { class: 'card' }, h('h2', {}, 'Daily routine (35 min)'),
    h('ol', { class: 'steps' }, course.routine.steps.map((s) => h('li', {}, h('b', {}, s.title), h('span', {}, s.detail)))),
    h('a', { class: 'link-row', href: '#/about' }, 'Weekly rhythm, labels and video guide →')));

  const ip = installPrompt();
  if (ip) el.append(h('div', { class: 'card install' }, h('b', {}, 'Install this app'), h('p', { class: 'muted small' }, 'Add it to your home screen for offline use.'), h('button', { class: 'btn primary', onclick: ip }, 'Install')));
  return el;
}
