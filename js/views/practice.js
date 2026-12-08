import { h, clear, shuffle, icon, ICONS, toast } from '../util.js';
import { unitById, course } from '../data.js';
import * as S from '../store.js';
import { isDone, lockReason } from '../progress.js';
import { runQuiz, resultCard } from './quiz.js';

export function render({ id }) {
  const u = unitById[id];
  if (!u || !u.exercises.length) return h('div', { class: 'view' }, h('p', {}, 'No exercises for this unit.'), h('a', { class: 'btn', href: `#/unit/${id}` }, 'Back'));
  const r = lockReason(u);
  if (r) return h('div', { class: 'view' }, h('p', {}, r), h('a', { class: 'btn', href: `#/unit/${id}` }, 'Back'));
  S.openUnit(id);
  const el = h('div', { class: 'view practice' },
    h('a', { class: 'back', href: `#/unit/${id}` }, icon(ICONS.back, 18), ' Lesson'),
    h('h1', {}, `Practice · ${u.code || 'Unit ' + id.replace('-', '.')}`));
  const body = h('div', { class: 'quiz' });
  el.append(body);

  function start() {
    clear(body);
    runQuiz(body, {
      questions: u.exercises,
      pool: u.stage === 'm' ? u.exercises : course.stages[u.stage].units.flatMap((x) => x.exercises),
      onFinish(res) {
        const p = Math.round((res.correct / res.total) * 100);
        S.update((s) => {
          const prev = s.scores[id] || {};
          s.scores[id] = { best: Math.max(prev.best || 0, p), last: p, at: new Date().toISOString() };
          if (p >= 70 && !s.completed[id]) s.completed[id] = new Date().toISOString();
        });
        clear(body);
        const justDone = p >= 70;
        body.append(resultCard(res),
          h('p', { class: 'center' }, justDone ? '✅ Score ≥ 70%: this unit is complete.' : 'You need 70% to complete the unit this way. Try again, or mark it complete manually from the lesson.'),
          h('div', { class: 'row-actions' },
            h('button', { class: 'btn', onclick: start }, 'Try again'),
            h('a', { class: 'btn', href: `#/cards/${id}` }, 'Flashcards'),
            h('a', { class: 'btn primary', href: `#/unit/${id}` }, 'Back to lesson')));
        if (justDone) toast('Unit complete ✓');
      },
    });
  }
  start();
  return el;
}
