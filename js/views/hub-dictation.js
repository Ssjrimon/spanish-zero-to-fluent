import { h, clear, progressBar, pct } from '../util.js';
import { speak, stopPlayback, SLOW_RATE } from '../speech.js';
import { checkAnswer } from '../match.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, stageLabel, audioBtn, slowAudioBtn, accentBar } from '../hub-data.js';

export async function render() {
  const data = await loadHubJson('dictation');
  const all = data.items || [];
  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Dictation', 'Listen to the Spanish sentence and type what you hear. Missing accents are flagged automatically.'));

  const state = { stage: 'all', idx: 0, correct: 0, missed: [] };
  const stageSlot = h('div');
  const body = h('div');
  el.append(stageSlot, body);

  function filtered() {
    return all.filter((it) => state.stage === 'all' || String(it.stage) === String(state.stage));
  }

  function reset() {
    stopPlayback();
    state.idx = 0;
    state.correct = 0;
    state.missed = [];
    paint();
  }

  function paintFilters() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, state.stage, (st) => {
      state.stage = st;
      paintFilters();
      reset();
    }));
  }

  function paint() {
    clear(body);
    const list = filtered();
    if (!list.length) {
      body.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No dictation items in this stage.')));
      return;
    }
    if (state.idx >= list.length) {
      const scorePct = pct(state.correct, list.length);
      body.append(
        h('section', { class: 'card result' },
          h('div', { class: 'kicker' }, 'DICTATION COMPLETE'),
          h('div', { class: 'score ' + (scorePct >= 70 ? 'pass' : 'fail') }, `${scorePct}%`),
          h('p', {}, `${state.correct} of ${list.length} matched.`),
          state.missed.length ? h('div', { class: 'missed-wrap' },
            h('h3', {}, 'Missed items'),
            h('ul', { class: 'missed' }, state.missed.map((m) =>
              h('li', {}, h('b', { class: 'es' }, m.es), ' ', audioBtn(m.es, ''), h('div', { class: 'muted small' }, m.en))
            ))
          ) : null,
          h('div', { class: 'row-actions center-actions' },
            h('button', { class: 'btn primary', type: 'button', onclick: reset }, 'Try again')
          )
        )
      );
      return;
    }

    const item = list[state.idx];
    const meta = h('div', { class: 'row-between small muted hub-meta' },
      h('span', {}, `Item ${state.idx + 1} of ${list.length} · ${stageLabel(item.stage)}`),
      h('span', {}, `${state.correct} correct`)
    );
    const prog = progressBar(state.idx, list.length, 'Dictation progress');

    const card = h('section', { class: 'card hub-card-active' });
    const input = h('input', {
      class: 'input',
      type: 'text',
      placeholder: 'Type the Spanish you hear…',
      autocomplete: 'off',
      autocorrect: 'off',
      autocapitalize: 'none',
      spellcheck: false,
    });
    const feedback = h('div', { class: 'feedback' });
    const actions = h('div', { class: 'q-actions' });
    let checked = false;

    const doCheck = () => {
      if (checked) return;
      checked = true;
      const res = checkAnswer(input.value, { answer: item.es, accepted: item.accepted });
      if (res.ok) state.correct++;
      else state.missed.push(item);
      S.touch(1);

      feedback.className = 'feedback ' + (res.ok ? 'good' : 'bad');
      clear(feedback);
      feedback.append(h('strong', {}, res.ok ? '✓ Correct' : '✗ Not quite'));
      if (res.accent) {
        const toks = res.accentTokens || [];
        feedback.append(h('p', { class: 'note' }, 'Watch the accents: ',
          toks.length ? toks.map((t) => [t.miss ? h('mark', {}, t.w) : t.w, ' ']) : res.accent));
      }
      feedback.append(
        h('p', { class: 'es' }, item.es),
        h('p', { class: 'muted small' }, item.en)
      );

      clear(actions);
      const nextBtn = h('button', {
        class: 'btn primary',
        type: 'button',
        onclick: () => { state.idx++; paint(); },
      }, state.idx + 1 >= list.length ? 'See score' : 'Next →');
      actions.append(nextBtn);
      nextBtn.focus();
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); if (!checked) doCheck(); }
    });

    actions.append(
      h('button', { class: 'btn primary', type: 'button', onclick: doCheck }, 'Check'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => { state.idx++; paint(); } }, 'Skip')
    );

    card.append(
      h('div', { class: 'kicker' }, 'LISTEN AND TYPE'),
      h('div', { class: 'row-actions' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => speak(item.es) }, 'Play normal'),
        h('button', { class: 'btn', type: 'button', onclick: () => speak(item.es, { rate: SLOW_RATE }) }, 'Play slow (0.75×)')
      ),
      h('div', { class: 'hub-type-wrap' }, input, accentBar(input)),
      feedback,
      actions
    );

    body.append(meta, prog, card);
    input.focus();
  }

  paintFilters();
  paint();
  return el;
}
