import { h, clear, progressBar, pct } from '../util.js';
import { speak, stopPlayback } from '../speech.js';
import { checkAnswer } from '../match.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, unitStage, unitLabel, unitsForStage, audioBtn, slowAudioBtn, accentBar } from '../hub-data.js';

export async function render() {
  const data = await loadHubJson('drills');
  const all = data.drills || [];
  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Hands-free drills', 'Read the English cue, say the Spanish aloud (or type it), then hear the answer.'));

  const state = { stage: 'all', unit: 'all', autoTimer: true, idx: 0, revealed: false, got: 0, done: 0, missed: [] };
  let timerId = null;
  let remaining = 0;

  const stopTimer = () => { if (timerId) { clearInterval(timerId); timerId = null; } };

  const filterWrap = h('div', { class: 'hub-filters' });
  const stageSlot = h('div');
  const unitSel = h('select', { class: 'select', 'aria-label': 'Filter by unit' });
  const timerToggle = h('button', { class: 'chip on', type: 'button', 'aria-pressed': true }, 'Auto timer: On');
  const body = h('div');

  timerToggle.onclick = () => {
    state.autoTimer = !state.autoTimer;
    timerToggle.classList.toggle('on', state.autoTimer);
    timerToggle.setAttribute('aria-pressed', state.autoTimer);
    timerToggle.textContent = state.autoTimer ? 'Auto timer: On' : 'Auto timer: Off';
    if (!state.autoTimer) stopTimer();
  };

  function filtered() {
    return all.filter((d) => {
      if (state.stage !== 'all' && String(unitStage(d.unit)) !== String(state.stage)) return false;
      if (state.unit !== 'all' && d.unit !== state.unit) return false;
      return true;
    });
  }

  function rebuildFilters() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, state.stage, (st) => {
      state.stage = st;
      state.unit = 'all';
      resetSession();
      rebuildFilters();
    }));
    const units = unitsForStage(state.stage);
    clear(unitSel);
    unitSel.append(h('option', { value: 'all' }, `All units (${units.length})`));
    units.forEach((u) => unitSel.append(h('option', { value: u.id, selected: state.unit === u.id }, unitLabel(u.id))));
  }
  unitSel.onchange = () => { state.unit = unitSel.value; resetSession(); };

  function resetSession() {
    stopTimer();
    stopPlayback();
    state.idx = 0;
    state.revealed = false;
    state.got = 0;
    state.done = 0;
    state.missed = [];
    paint();
  }

  function paint() {
    stopTimer();
    clear(body);
    const list = filtered();
    if (!list.length) {
      body.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No drills match this filter.')));
      return;
    }
    if (state.idx >= list.length) {
      const scorePct = pct(state.got, state.done || list.length);
      body.append(
        h('section', { class: 'card result' },
          h('div', { class: 'kicker' }, 'SESSION COMPLETE'),
          h('div', { class: 'score ' + (scorePct >= 70 ? 'pass' : 'fail') }, `${scorePct}%`),
          h('p', {}, `${state.got} of ${state.done} marked got it.`),
          state.missed.length ? h('div', { class: 'missed-wrap' },
            h('h3', {}, 'Review again'),
            h('ul', { class: 'missed' }, state.missed.slice(0, 20).map((m) =>
              h('li', {}, h('span', { class: 'muted' }, m.cueEn + ' → '), h('b', { class: 'es' }, m.answerEs), ' ', audioBtn(m.answerEs, ''))
            ))
          ) : null,
          h('div', { class: 'row-actions center-actions' },
            h('button', { class: 'btn primary', type: 'button', onclick: resetSession }, 'Restart set')
          )
        )
      );
      return;
    }

    const item = list[state.idx];
    const meta = h('div', { class: 'row-between small muted hub-meta' },
      h('span', {}, `Drill ${state.idx + 1} of ${list.length} · ${unitLabel(item.unit)}`),
      item.reaskOf ? h('span', { class: 'badge' }, 'Spaced re-ask') : null
    );
    const prog = progressBar(state.idx, list.length, 'Drill progress');

    const card = h('section', { class: 'card hub-card-active' });
    const timerEl = h('div', { class: 'hub-timer small muted' });
    const revealBox = h('div', { class: 'hub-reveal', hidden: true });
    const feedback = h('div', { class: 'feedback' });
    const input = h('input', { class: 'input', type: 'text', placeholder: 'Optional: type Spanish answer…', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: false });
    const actions = h('div', { class: 'q-actions' });

    const doReveal = (typedResult = null) => {
      if (state.revealed) return;
      state.revealed = true;
      stopTimer();
      timerEl.textContent = '';
      revealBox.hidden = false;
      clear(revealBox);
      revealBox.append(
        h('div', { class: 'hub-answer-es es' }, item.answerEs),
        h('div', { class: 'row-actions' }, audioBtn(item.answerEs, 'Hear again'), slowAudioBtn(item.answerEs, 'Slow'))
      );
      speak(item.answerEs);

      if (typedResult) {
        feedback.className = 'feedback ' + (typedResult.ok ? 'good' : 'bad');
        clear(feedback);
        feedback.append(h('strong', {}, typedResult.ok ? '✓ Correct' : '✗ Not quite'));
        if (typedResult.accent) feedback.append(h('p', { class: 'note' }, 'Watch the accents: ' + typedResult.accent));
      }

      clear(actions);
      const nextItem = (gotIt) => {
        state.done++;
        if (gotIt) state.got++;
        else state.missed.push(item);
        S.touch(1);
        state.idx++;
        state.revealed = false;
        paint();
      };
      actions.append(
        h('button', { class: 'btn good', type: 'button', onclick: () => nextItem(true) }, 'Got it'),
        h('button', { class: 'btn bad', type: 'button', onclick: () => nextItem(false) }, 'Practice again')
      );
    };

    const checkTyped = () => {
      const val = input.value.trim();
      if (!val) { doReveal(); return; }
      const res = checkAnswer(val, { answer: item.answerEs, accepted: item.accepted });
      doReveal(res);
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.revealed) checkTyped(); }
    });

    actions.append(
      h('button', { class: 'btn primary', type: 'button', onclick: checkTyped }, 'Reveal & hear'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => { stopTimer(); state.idx++; state.revealed = false; paint(); } }, 'Skip')
    );

    card.append(
      h('div', { class: 'kicker' }, 'SAY IN SPANISH'),
      h('div', { class: 'hub-prompt' }, item.cueEn),
      timerEl,
      h('div', { class: 'hub-type-wrap' }, input, accentBar(input)),
      revealBox,
      feedback,
      actions
    );

    body.append(meta, prog, card);

    if (state.autoTimer && item.pauseSec > 0) {
      remaining = item.pauseSec;
      timerEl.textContent = `Auto-reveal in ${remaining}s…`;
      timerId = setInterval(() => {
        if (!document.body.contains(el)) { stopTimer(); return; }
        remaining--;
        if (remaining <= 0) {
          doReveal();
        } else {
          timerEl.textContent = `Auto-reveal in ${remaining}s…`;
        }
      }, 1000);
    }
  }

  filterWrap.append(stageSlot, h('div', { class: 'hub-filter-row' }, unitSel, timerToggle));
  el.append(filterWrap, body);
  rebuildFilters();
  paint();
  return el;
}
