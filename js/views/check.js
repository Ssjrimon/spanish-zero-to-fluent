import { h, clear, shuffle, icon, ICONS, toast } from '../util.js';
import { stageById } from '../data.js';
import * as S from '../store.js';
import { checkReason } from '../progress.js';
import { runQuiz, resultCard } from './quiz.js';

const QUESTIONS = 10; // fallback only: stages without authored check.questions draw from unit exercises

export function render({ n }) {
  const st = stageById(n);
  if (!st) return h('p', {}, 'Unknown stage.');
  const reason = checkReason(st.id);
  const el = h('div', { class: 'view check' }, h('a', { class: 'back', href: '#/course' }, icon(ICONS.back, 18), ' Course'), h('h1', {}, st.check.title));
  if (reason) { el.append(h('div', { class: 'callout warn' }, '🔒 ' + reason)); return el; }
  const body = h('div', { class: 'quiz' });
  el.append(body);
  const authored = st.check.questions || [];
  const pool = st.units.flatMap((u) => u.exercises);
  const isM = st.id === 'm';

  function intro() {
    clear(body);
    body.append(h('section', { class: 'card' }, h('h2', {}, 'Can you do these?'),
      h('p', { class: 'muted small' }, 'Tick what you can do comfortably. This is a self-check; the quiz decides whether you pass.'),
      h('ul', { class: 'checklist' }, st.check.items.map((t) => h('li', {}, h('label', {}, h('input', { type: 'checkbox' }), h('span', {}, t)))))),
    h('section', { class: 'card' }, h('h2', {}, 'Quiz'),
      h('p', {}, authored.length
        ? `${authored.length} questions covering the whole ${isM ? 'track' : 'stage'}. Score 70% or more to pass${!isM && st.id < 5 ? ` and unlock Stage ${st.id + 1}` : ''}.`
        : `${Math.min(QUESTIONS, pool.length)} questions drawn from this stage's practice exercises. Score 70% or more to pass${!isM && st.id < 5 ? ` and unlock Stage ${st.id + 1}` : ''}.`),
      h('button', { class: 'btn primary wide', onclick: start }, 'Start the quiz')));
  }
  function start() {
    clear(body);
    let qs;
    if (authored.length) qs = shuffle([...authored]);
    else {
      const typed = shuffle(pool.filter((e) => e.kind === 'typed'));
      const reveal = shuffle(pool.filter((e) => e.kind === 'reveal'));
      qs = shuffle([...typed.slice(0, QUESTIONS - Math.min(reveal.length, 3)), ...reveal.slice(0, 3)]).slice(0, QUESTIONS);
    }
    runQuiz(body, {
      questions: qs, pool,
      onFinish(res) {
        const p = Math.round((res.correct / res.total) * 100);
        const pass = p >= 70;
        S.update((s) => {
          const prev = s.checks[st.id] || {};
          s.checks[st.id] = { passed: prev.passed || pass, best: Math.max(prev.best || 0, p), last: p, at: new Date().toISOString() };
        });
        clear(body);
        body.append(resultCard(res),
          h('p', { class: 'center' }, pass ? (isM ? '🎉 Passed! Your Mexican Spanish track is complete.' : st.id < 5 ? `🎉 Passed! Stage ${st.id + 1} is unlocked.` : '🎉 Passed! You have finished the course.') : 'Not yet: review the missed items and try again.'),
          h('div', { class: 'row-actions' },
            h('button', { class: 'btn', onclick: intro }, pass ? 'Retake' : 'Try again'),
            h('a', { class: 'btn primary', href: pass ? '#/course' : '#/course' }, 'Course map')));
      },
    });
  }
  intro();
  return el;
}
