import { h, clear, progressBar } from '../util.js';
import { speak, stopPlayback, SLOW_RATE, srSupported, listen } from '../speech.js';
import { compareSpeech } from '../match.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, stageLabel } from '../hub-data.js';

export async function render() {
  const data = await loadHubJson('shadowing');
  const focusTypes = data.focusTypes || [];
  const all = data.items || [];

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Shadowing', 'Listen and repeat immediately after the speaker to train rhythm, linking and Mexican pronunciation.'));

  const state = { stage: 'all', focus: 'all', idx: 0, showEn: true, looping: false };
  let loopToken = 0;

  const stageSlot = h('div');
  const focusRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by sound focus' });
  const body = h('div');
  el.append(stageSlot, h('div', { class: 'chip-label' }, 'Sound focus'), focusRow, body);

  const stopLoop = () => { loopToken++; state.looping = false; stopPlayback(); };

  function filtered() {
    return all.filter((it) => {
      if (state.stage !== 'all' && String(it.stage) !== String(state.stage)) return false;
      if (state.focus !== 'all' && it.focus !== state.focus) return false;
      return true;
    });
  }

  function paintFilters() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, state.stage, (st) => {
      stopLoop();
      state.stage = st;
      state.idx = 0;
      paintFilters();
      paint();
    }));

    clear(focusRow);
    ['all', ...focusTypes].forEach((ft) => {
      const cnt = all.filter((it) => (state.stage === 'all' || String(it.stage) === String(state.stage)) && (ft === 'all' || it.focus === ft)).length;
      focusRow.append(h('button', {
        class: 'chip' + (state.focus === ft ? ' on' : ''),
        type: 'button',
        'aria-pressed': state.focus === ft,
        onclick: () => { stopLoop(); state.focus = ft; state.idx = 0; paintFilters(); paint(); },
      }, ft === 'all' ? 'All focus types' : ft, h('span', { class: 'cnt' }, cnt)));
    });
  }

  function paint() {
    clear(body);
    const list = filtered();
    if (!list.length) {
      body.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No shadowing sentences match this filter.')));
      return;
    }
    if (state.idx >= list.length) state.idx = 0;
    const item = list[state.idx];

    const meta = h('div', { class: 'row-between small muted hub-meta' },
      h('span', {}, `Sentence ${state.idx + 1} of ${list.length} · ${stageLabel(item.stage)}`),
      h('span', { class: 'badge' }, 'Focus: ' + item.focus)
    );
    const prog = progressBar(state.idx + 1, list.length, 'Shadowing progress');

    const card = h('section', { class: 'card speak-card' });
    const enEl = h('p', { class: 'muted', hidden: !state.showEn }, item.en);
    const sttBox = h('div', { class: 'speak-result' });

    const loopBtn = h('button', {
      class: 'btn' + (state.looping ? ' primary' : ''),
      type: 'button',
      onclick: async () => {
        if (state.looping) { stopLoop(); paint(); return; }
        const tok = ++loopToken;
        state.looping = true;
        paint();
        for (let r = 0; r < 3; r++) {
          if (tok !== loopToken || !document.body.contains(el)) break;
          const ok = await speak(item.es);
          if (!ok || tok !== loopToken) break;
          await new Promise((res) => setTimeout(res, 1100));
        }
        if (tok === loopToken) {
          state.looping = false;
          S.touch(1);
          paint();
        }
      },
    }, state.looping ? 'Stop 3× loop' : 'Repeat ×3');

    const micBtn = srSupported ? h('button', {
      class: 'btn ghost',
      type: 'button',
      onclick: () => {
        clear(sttBox);
        sttBox.append(h('p', { class: 'muted small' }, 'Listening… speak now'));
        listen((ev) => {
          if (ev.type === 'result') {
            const heard = ev.alternatives?.[0] || '';
            const cmp = compareSpeech(item.es, heard);
            S.touch(1);
            clear(sttBox);
            sttBox.append(
              h('div', { class: 'words' }, cmp.target.map((w) => [h('span', { class: 'w ' + (w.ok ? 'ok' : 'miss') }, w.w), ' '])),
              h('p', { class: 'muted small' }, `Match: ${cmp.score}% · Heard: "${heard}"`)
            );
          } else if (ev.type === 'error') {
            clear(sttBox);
            sttBox.append(h('p', { class: 'muted small' }, 'Could not hear speech (' + ev.code + ').'));
          }
        });
      },
    }, 'Check my speech') : null;

    card.append(
      h('div', { class: 'kicker' }, 'REPEAT AFTER THE VOICE'),
      h('div', { class: 'speak-phrase es' }, item.es),
      enEl,
      h('div', { class: 'speak-controls' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => { stopLoop(); speak(item.es); S.touch(1); } }, 'Play normal'),
        h('button', { class: 'btn', type: 'button', onclick: () => { stopLoop(); speak(item.es, { rate: SLOW_RATE }); } }, 'Slow 0.75×'),
        loopBtn,
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => { state.showEn = !state.showEn; enEl.hidden = !state.showEn; } }, state.showEn ? 'Hide English' : 'Show English'),
        micBtn
      ),
      sttBox
    );

    const nav = h('div', { class: 'row-between hub-nav-row' },
      h('button', { class: 'btn', type: 'button', disabled: state.idx === 0, onclick: () => { stopLoop(); state.idx = Math.max(0, state.idx - 1); paint(); } }, '← Previous'),
      h('button', { class: 'btn primary', type: 'button', onclick: () => { stopLoop(); state.idx = (state.idx + 1) % list.length; paint(); } }, 'Next →')
    );

    body.append(meta, prog, card, nav);
  }

  paintFilters();
  paint();
  return el;
}
