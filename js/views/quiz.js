// Shared one-question-at-a-time runner used by unit exercises and stage checks.
import { h, clear, shuffle, icon, ICONS, append } from '../util.js';
import { checkAnswer, variants } from '../match.js';
import { speak } from '../speech.js';
import { exerciseText } from '../text.js';
import * as S from '../store.js';

const CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

/** Build up to 3 distractors from other typed answers (same pool). */
function choicesFor(ex, pool) {
  if (ex.choices?.length > 1) return shuffle([...ex.choices]); // authored options (stage-check questions)
  const right = ex.accepted[0] || ex.answer;
  const others = [...new Set(pool.filter((e) => e.kind === 'typed' && e.id !== ex.id).map((e) => e.accepted[0] || e.answer))]
    .filter((a) => a.toLowerCase() !== right.toLowerCase());
  if (others.length < 2) return null;
  return shuffle([right, ...shuffle(others).slice(0, 3)]);
}

/**
 * @param {HTMLElement} root
 * @param {{questions:Array, pool:Array, onFinish:(r:{correct:number,total:number,missed:Array})=>void}} cfg
 */
export function runQuiz(root, { questions, pool, onFinish }) {
  let i = 0, correct = 0;
  const missed = [];
  const preferChoices = S.settings().exStyle === 'choice';

  function finishQuestion(ok, ex) {
    if (ok) correct++; else missed.push(ex);
    S.touch();
  }

  function show() {
    clear(root);
    const ex = questions[i];
    const head = h('div', { class: 'q-head' },
      h('span', {}, `Question ${i + 1} of ${questions.length}`),
      h('div', { class: 'progress slim' }, h('div', { class: 'progress-fill', style: `width:${(i / questions.length) * 100}%` })));
    const card = h('div', { class: 'card q-card' }, h('p', { class: 'q-prompt' }, ex.prompt));
    const feedback = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const actions = h('div', { class: 'q-actions' });
    root.append(head, card, feedback, actions);

    const done = (ok, extra) => {
      clear(actions);
      feedback.className = 'feedback ' + (ok ? 'good' : 'bad');
      clear(feedback);
      feedback.append(h('strong', {}, ok ? '✓ Correct' : '✗ Not quite'));
      if (extra?.accent) {
        const toks = extra.accentTokens || [];
        feedback.append(h('p', { class: 'note' }, 'Watch the accents: ', toks.length ? toks.map((t) => [t.miss ? h('mark', {}, t.w) : t.w, ' ']) : extra.accent,
          toks.some((t) => t.miss) ? h('span', { class: 'muted small' }, ' (highlighted = needs an accent)') : null));
      }
      if (!ok || ex.kind === 'reveal') {
        feedback.append(h('p', {}, h('span', { class: 'muted' }, 'Answer: '), h('b', {}, ex.answer)));
      }
      if (ok && variants(ex).length > 1 && ex.kind === 'typed') feedback.append(h('p', { class: 'muted small' }, 'Also accepted: ' + variants(ex).slice(0, 4).join(' · ')));
      if (ex.explanation) feedback.append(h('p', { class: 'explain' }, ex.explanation));
      if (ex.kind === 'typed') feedback.append(h('button', { class: 'btn small ghost', onclick: () => speak(exerciseText(ex)) }, icon(ICONS.speaker, 18), ' Hear it'));
      finishQuestion(ok, ex);
      const last = i === questions.length - 1;
      const nextBtn = h('button', { class: 'btn primary', autofocus: true, onclick: () => { if (last) onFinish({ correct, total: questions.length, missed }); else { i++; show(); } } }, last ? 'See score' : 'Next');
      actions.append(nextBtn);
      nextBtn.focus();
    };

    if (ex.kind === 'reveal') {
      actions.append(h('button', {
        class: 'btn primary',
        onclick: () => {
          clear(actions);
          feedback.className = 'feedback neutral';
          feedback.append(h('p', {}, h('span', { class: 'muted' }, 'Answer: '), h('b', {}, ex.answer)));
          actions.append(
            h('button', { class: 'btn good', onclick: () => done(true) }, 'I got it'),
            h('button', { class: 'btn bad', onclick: () => done(false) }, 'Not yet'));
        },
      }, 'Show answer'));
      return;
    }

    if (ex.kind === 'choice') {
      const choiceUI = h('div', { class: 'choices' });
      shuffle([...ex.choices]).forEach((o) => choiceUI.append(h('button', {
        class: 'btn choice',
        onclick: (e) => {
          const ok = o === ex.answer;
          choiceUI.querySelectorAll('button').forEach((b) => (b.disabled = true));
          e.currentTarget.classList.add(ok ? 'right' : 'wrong');
          done(ok);
        },
      }, o)));
      card.append(choiceUI);
      return;
    }

    // typed question (with optional tap choices)
    const opts = choicesFor(ex, pool);
    const input = h('input', { class: 'q-input', type: 'text', autocapitalize: 'none', autocomplete: 'off', autocorrect: 'off', spellcheck: false, lang: 'es', placeholder: 'Type your answer…', 'aria-label': 'Your answer' });
    const chars = h('div', { class: 'chars' }, CHARS.map((c) => h('button', {
      class: 'chip char', type: 'button',
      onmousedown: (e) => e.preventDefault(),
      onclick: () => { const s = input.selectionStart ?? input.value.length; input.setRangeText(c, s, input.selectionEnd ?? s, 'end'); input.focus(); },
    }, c)));
    const check = () => {
      const r = checkAnswer(input.value, ex);
      if (!input.value.trim()) { input.focus(); return; }
      input.disabled = true;
      done(r.ok, r);
    };
    const typedUI = h('div', { class: 'typed' }, input, chars);
    const checkBtn = h('button', { class: 'btn primary', onclick: check }, 'Check');
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

    const choiceUI = h('div', { class: 'choices' });
    const showChoices = () => {
      clear(choiceUI);
      opts.forEach((o) => choiceUI.append(h('button', {
        class: 'btn choice',
        onclick: (e) => {
          const ok = o === (ex.accepted[0] || ex.answer) || checkAnswer(o, ex).ok;
          choiceUI.querySelectorAll('button').forEach((b) => (b.disabled = true));
          e.currentTarget.classList.add(ok ? 'right' : 'wrong');
          done(ok);
        },
      }, o)));
    };
    let choiceMode = !!opts && preferChoices;
    const toggle = opts ? h('button', { class: 'btn ghost small', type: 'button', onclick: () => { choiceMode = !choiceMode; sync(); } }) : null;
    function sync() {
      typedUI.hidden = choiceMode;
      choiceUI.hidden = !choiceMode;
      checkBtn.hidden = choiceMode;
      if (toggle) toggle.textContent = choiceMode ? 'Type it instead' : 'Show choices';
      if (choiceMode) showChoices();
    }
    card.append(typedUI, choiceUI);
    append(actions, [checkBtn, toggle]);
    sync();
    if (!choiceMode) input.focus({ preventScroll: true });
  }
  show();
}

export function resultCard({ correct, total, missed }, passMark = 70) {
  const p = Math.round((correct / total) * 100);
  return h('div', { class: 'card result' },
    h('div', { class: 'score ' + (p >= passMark ? 'pass' : 'fail') }, `${p}%`),
    h('p', {}, `${correct} of ${total} correct`),
    missed.length ? h('details', { open: true }, h('summary', {}, `Review ${missed.length} missed`),
      h('ul', { class: 'missed' }, missed.map((m) => h('li', {}, h('span', { class: 'muted' }, m.prompt), h('br'), h('b', {}, m.answer))))) : h('p', {}, '🎉 Perfect.'));
}
