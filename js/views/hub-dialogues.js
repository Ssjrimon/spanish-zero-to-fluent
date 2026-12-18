import { h, clear, icon, ICONS } from '../util.js';
import { speak, stopPlayback, SLOW_RATE } from '../speech.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, stageLabel } from '../hub-data.js';

const FEMALE_SPEAKERS = new Set(['Ana', 'Lucía']);
const voiceForSpeaker = (sp) => (FEMALE_SPEAKERS.has(sp) ? 'dalia' : 'jorge');
const listState = { stage: 'all' };

export async function render(params = {}) {
  const data = await loadHubJson('dialogues');
  const dialogues = data.dialogues || [];

  if (params.id) {
    const dlg = dialogues.find((d) => d.id === params.id);
    if (!dlg) {
      return h('div', { class: 'view hub-view' },
        hubHeader('Dialogue not found', '', '#/practice-hub/dialogues', 'Model dialogues'),
        h('div', { class: 'card' }, h('p', {}, 'That dialogue was not found.'))
      );
    }

    const el = h('div', { class: 'view hub-view' });
    el.append(hubHeader(dlg.titleEs, `${dlg.titleEn} · ${stageLabel(dlg.stage)}`, '#/practice-hub/dialogues', 'All dialogues'));

    const state = { showEn: true, showNotes: true, slow: false, playing: false, activeIdx: -1 };
    let playToken = 0;

    const stopSeq = () => { playToken++; state.playing = false; state.activeIdx = -1; stopPlayback(); };
    const card = h('section', { class: 'card' });
    el.append(card);

    function paintDetail() {
      clear(card);
      const linesWrap = h('div', { class: 'hub-lines' });

      const playBtn = h('button', {
        class: 'btn primary',
        type: 'button',
        onclick: async () => {
          if (state.playing) { stopSeq(); paintDetail(); return; }
          const tok = ++playToken;
          state.playing = true;
          paintDetail();
          for (let i = 0; i < dlg.lines.length; i++) {
            if (tok !== playToken || !document.body.contains(el)) break;
            state.activeIdx = i;
            card.querySelectorAll('.hub-line').forEach((n) => n.classList.toggle('active', Number(n.getAttribute('data-idx')) === i));
            const line = dlg.lines[i];
            const ok = await speak(line.es, { voice: voiceForSpeaker(line.speaker), ...(state.slow ? { rate: SLOW_RATE } : {}) });
            if (!ok || tok !== playToken) break;
          }
          if (tok === playToken) {
            state.playing = false;
            state.activeIdx = -1;
            paintDetail();
          }
        },
      }, state.playing ? 'Stop dialogue' : 'Play full dialogue');

      dlg.lines.forEach((line, idx) => {
        linesWrap.append(
          h('div', {
            class: 'hub-line' + (state.activeIdx === idx ? ' active' : ''),
            'data-idx': idx,
            onclick: () => speak(line.es, { voice: voiceForSpeaker(line.speaker), ...(state.slow ? { rate: SLOW_RATE } : {}) }),
          },
            h('div', { class: 'hub-line-body' },
              h('div', { class: 'dlg-speaker' }, h('span', { class: 'badge' }, line.speaker)),
              h('div', { class: 'es' }, line.es),
              state.showEn ? h('div', { class: 'muted small' }, line.en) : null,
              state.showNotes && line.notes ? h('div', { class: 'dlg-note small' }, line.notes) : null
            ),
            icon(ICONS.speaker, 18)
          )
        );
      });

      card.append(
        h('div', { class: 'kicker' }, 'SETTING'),
        h('p', { class: 'muted small' }, dlg.setting),
        h('div', { class: 'row-actions' },
          playBtn,
          h('button', { class: 'chip' + (state.slow ? ' on' : ''), type: 'button', onclick: () => { state.slow = !state.slow; paintDetail(); } }, 'Slow 0.75×'),
          h('button', { class: 'chip' + (state.showEn ? ' on' : ''), type: 'button', onclick: () => { state.showEn = !state.showEn; paintDetail(); } }, 'English'),
          h('button', { class: 'chip' + (state.showNotes ? ' on' : ''), type: 'button', onclick: () => { state.showNotes = !state.showNotes; paintDetail(); } }, 'Notes')
        ),
        linesWrap
      );
    }

    paintDetail();
    return el;
  }

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Model dialogues', '8 natural Spanish dialogues with full audio, speaker turns and usage notes.'));

  const stageSlot = h('div');
  const listEl = h('div', { class: 'hub-stack' });
  el.append(stageSlot, listEl);

  function paint() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, listState.stage, (st) => { listState.stage = st; paint(); }));
    const rows = dialogues.filter((d) => listState.stage === 'all' || String(d.stage) === String(listState.stage));
    clear(listEl);
    if (!rows.length) {
      listEl.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No dialogues in this stage.')));
      return;
    }
    rows.forEach((d) => {
      listEl.append(
        h('a', { class: 'card link-card', href: `#/practice-hub/dialogues/${d.id}` },
          h('div', { class: 'row-between' },
            h('h3', { class: 'es' }, d.titleEs),
            h('span', { class: 'badge' }, stageLabel(d.stage))
          ),
          h('div', { class: 'small' }, d.titleEn),
          h('p', { class: 'muted small' }, `${d.setting} · ${d.lines.length} lines`)
        )
      );
    });
  }

  paint();
  return el;
}
