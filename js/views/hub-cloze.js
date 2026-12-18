import { h, append, clear, progressBar, pct } from '../util.js';
import { speak, stopPlayback } from '../speech.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, unitStage, unitLabel, unitsForStage, audioBtn, slowAudioBtn } from '../hub-data.js';

export async function render() {
  const data = await loadHubJson('cloze');
  const all = data.cloze || [];
  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Cloze fill-in', 'Pick the word that completes the sentence, then hear it in full.'));

  const state = { stage: 'all', unit: 'all', idx: 0, correct: 0, missed: [] };
  const stageSlot = h('div');
  const unitSel = h('select', { class: 'select', 'aria-label': 'Filter by unit' });
  const body = h('div');

  function filtered() {
    return all.filter((c) => {
      if (state.stage !== 'all' && String(unitStage(c.unit)) !== String(state.stage)) return false;
      if (state.unit !== 'all' && c.unit !== state.unit) return false;
      return true;
    });
  }

  function rebuildFilters() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, state.stage, (st) => {
      state.stage = st;
      state.unit = 'all';
      reset();
      rebuildFilters();
    }));
    const units = unitsForStage(state.stage);
    clear(unitSel);
    unitSel.append(h('option', { value: 'all' }, `All units (${units.length})`));
    units.forEach((u) => unitSel.append(h('option', { value: u.id, selected: state.unit === u.id }, unitLabel(u.id))));
  }
  unitSel.onchange = () => { state.unit = unitSel.value; reset(); };

  function reset() {
    stopPlayback();
    state.idx = 0;
    state.correct = 0;
    state.missed = [];
    paint();
  }

  function formatBlank(sentence, filled = null) {
    const parts = sentence.split('___');
    if (parts.length < 2) return [sentence];
    const out = [];
    parts.forEach((p, i) => {
      out.push(p);
      if (i < parts.length - 1) {
        out.push(h('span', { class: 'cloze-blank' + (filled ? ' filled' : '') }, filled || '___'));
      }
    });
    return out;
  }

  function paint() {
    clear(body);
    const list = filtered();
    if (!list.length) {
      body.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No cloze items match this filter.')));
      return;
    }
    if (state.idx >= list.length) {
      const scorePct = pct(state.correct, list.length);
      body.append(
        h('section', { class: 'card result' },
          h('div', { class: 'kicker' }, 'SET COMPLETE'),
          h('div', { class: 'score ' + (scorePct >= 70 ? 'pass' : 'fail') }, `${scorePct}%`),
          h('p', {}, `${state.correct} of ${list.length} correct.`),
          state.missed.length ? h('div', { class: 'missed-wrap' },
            h('h3', {}, 'Missed sentences'),
            h('ul', { class: 'missed' }, state.missed.slice(0, 20).map((m) =>
              h('li', {}, h('b', { class: 'es' }, m.sentenceFullEs), ' ', audioBtn(m.sentenceFullEs, ''), h('div', { class: 'muted small' }, m.translationEn))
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
      h('span', {}, `Item ${state.idx + 1} of ${list.length} · ${unitLabel(item.unit)}`),
      h('span', {}, `${state.correct} correct`)
    );
    const prog = progressBar(state.idx, list.length, 'Cloze progress');

    const card = h('section', { class: 'card hub-card-active' });
    const sentenceEl = h('div', { class: 'hub-prompt es' }, formatBlank(item.sentenceEs));
    const hintBox = h('p', { class: 'muted small', hidden: true }, item.hint ? `Hint: ${item.hint}` : '');
    const hintBtn = item.hint ? h('button', { class: 'btn small ghost', type: 'button', onclick: () => { hintBox.hidden = !hintBox.hidden; } }, 'Show hint') : null;
    const choicesWrap = h('div', { class: 'choices' });
    const feedback = h('div', { class: 'feedback' });
    const actions = h('div', { class: 'q-actions' });
    let answered = false;

    item.choices.forEach((choice, ci) => {
      const btn = h('button', {
        class: 'btn choice',
        type: 'button',
        onclick: () => {
          if (answered) return;
          answered = true;
          const ok = ci === item.answerIndex;
          if (ok) state.correct++;
          else state.missed.push(item);
          S.touch(1);

          [...choicesWrap.children].forEach((b, bi) => {
            b.disabled = true;
            if (bi === item.answerIndex) b.classList.add('right');
            else if (bi === ci && !ok) b.classList.add('wrong');
          });

          clear(sentenceEl);
          sentenceEl.append(...formatBlank(item.sentenceEs, item.answer));
          feedback.className = 'feedback ' + (ok ? 'good' : 'bad');
          clear(feedback);
          feedback.append(
            h('strong', {}, ok ? '✓ Correct' : `✗ Answer: ${item.answer}`),
            h('p', { class: 'es' }, item.sentenceFullEs),
            h('p', { class: 'muted small' }, item.translationEn),
            h('div', { class: 'row-actions' }, audioBtn(item.sentenceFullEs, 'Hear again'), slowAudioBtn(item.sentenceFullEs, 'Slow'))
          );
          speak(item.sentenceFullEs);

          clear(actions);
          const nextBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => { state.idx++; paint(); } }, state.idx + 1 >= list.length ? 'See score' : 'Next');
          actions.append(nextBtn);
          nextBtn.focus();
        },
      }, choice);
      choicesWrap.append(btn);
    });

    append(card, [
      h('div', { class: 'kicker' }, 'FILL THE BLANK'),
      sentenceEl,
      hintBtn ? h('div', { class: 'row-actions' }, hintBtn) : null,
      hintBox,
      choicesWrap,
      feedback,
      actions
    ]);
    body.append(meta, prog, card);
  }

  el.append(h('div', { class: 'hub-filters' }, stageSlot, unitSel), body);
  rebuildFilters();
  paint();
  return el;
}
