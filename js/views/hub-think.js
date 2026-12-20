import { h, append, clear, progressBar } from '../util.js';
import { speak, stopPlayback } from '../speech.js';
import { checkAnswer } from '../match.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, unitStage, unitLabel, audioBtn, slowAudioBtn, accentBar } from '../hub-data.js';

const clip = (t, n) => (t.length > n ? t.slice(0, n - 1).trimEnd() + '…' : t);

/** Chain title/topic for the picker, so chains sharing a unit are distinguishable before opening. */
export function chainTopic(c) {
  if (c.title) return c.title;
  if (c.topic) return c.topic;
  const first = (c.steps && c.steps[0] && c.steps[0].promptEn) || '';
  let m = first.match(/^Spanish With Paul Mini Course (\d+)/);
  if (m) return 'Spanish With Paul · Mini Course ' + m[1];
  if (/^Language Transfer/.test(first) || /^think-lt-/.test(c.id)) {
    const n = (c.id.match(/(\d+)$/) || [])[1];
    const rule = first.replace(/^Language Transfer(?:['’]s)?[:\s]*/, '').replace(/[“”"]/g, '').split(/\.\s|\?/)[0].replace(/[.:]$/, '').trim();
    return 'Language Transfer' + (n ? ' ' + n : '') + (rule ? ' · ' + clip(rule, 48) : '');
  }
  return 'Course chain';
}

export function chainOptionLabel(c, i) {
  return (i + 1) + '. ' + chainTopic(c) + ' — ' + unitLabel(c.unit) + ' (' + c.steps.length + ' steps)';
}

export async function render() {
  const data = await loadHubJson('think-it-out');
  const chains = data.chains || [];
  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Think it out', 'Build Spanish step by step from patterns and cognates — answer aloud or type before revealing.'));

  const state = { stage: 'all', chainId: chains[0]?.id || null, stepIdx: 0, revealed: false };
  const stageSlot = h('div');
  const chainSel = h('select', { class: 'select', 'aria-label': 'Select chain' });
  const chainPick = h('div', { class: 'think-picker' }, h('label', { class: 'chip-label', for: 'think-chain-select' }, 'Chain'), chainSel);
  chainSel.id = 'think-chain-select';
  const body = h('div');

  function filteredChains() {
    return chains.filter((c) => state.stage === 'all' || String(unitStage(c.unit)) === String(state.stage));
  }

  function rebuildFilters() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, state.stage, (st) => {
      state.stage = st;
      const list = filteredChains();
      state.chainId = list[0]?.id || null;
      state.stepIdx = 0;
      state.revealed = false;
      rebuildFilters();
      paint();
    }));
    const list = filteredChains();
    if (!list.some((c) => c.id === state.chainId)) state.chainId = list[0]?.id || null;
    clear(chainSel);
    list.forEach((c, i) => chainSel.append(h('option', { value: c.id, selected: c.id === state.chainId }, chainOptionLabel(c, i))));
  }

  chainSel.onchange = () => {
    stopPlayback();
    state.chainId = chainSel.value;
    state.stepIdx = 0;
    state.revealed = false;
    paint();
  };

  function paint() {
    clear(body);
    const list = filteredChains();
    const chain = list.find((c) => c.id === state.chainId) || list[0];
    if (!chain) {
      body.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No chains in this stage.')));
      return;
    }

    const total = chain.steps.length;
    if (state.stepIdx >= total) {
      const ci = list.findIndex((c) => c.id === chain.id);
      const nextChain = list[ci + 1];
      body.append(
        h('section', { class: 'card result' },
          h('div', { class: 'kicker' }, 'CHAIN COMPLETE · ' + unitLabel(chain.unit) + ' · ' + chainTopic(chain)),
          h('h2', {}, 'Final sentence'),
          h('div', { class: 'hub-answer-es es' }, chain.finalSentenceEs),
          h('div', { class: 'row-actions center-actions' },
            audioBtn(chain.finalSentenceEs, 'Hear final sentence'),
            slowAudioBtn(chain.finalSentenceEs, 'Slow')
          ),
          h('div', { class: 'row-actions center-actions' },
            h('button', { class: 'btn', type: 'button', onclick: () => { state.stepIdx = 0; state.revealed = false; paint(); } }, 'Replay chain'),
            nextChain ? h('button', { class: 'btn primary', type: 'button', onclick: () => { state.chainId = nextChain.id; state.stepIdx = 0; state.revealed = false; chainSel.value = nextChain.id; paint(); } }, 'Next chain →') : null
          )
        )
      );
      speak(chain.finalSentenceEs);
      return;
    }

    const step = chain.steps[state.stepIdx];
    const meta = h('div', { class: 'row-between small muted hub-meta' },
      h('span', { class: 'think-meta-topic' }, `${unitLabel(chain.unit)} · ${chainTopic(chain)} · Step ${state.stepIdx + 1} of ${total}`),
      h('a', { href: `#/unit/${chain.unit}`, class: 'small' }, 'Open unit →')
    );
    const prog = progressBar(state.stepIdx, total, 'Chain progress');

    const card = h('section', { class: 'card hub-card-active' });
    const hintBox = h('p', { class: 'muted small', hidden: true }, step.hint ? `Hint: ${step.hint}` : '');
    const input = h('input', { class: 'input', type: 'text', placeholder: 'Optional: type your Spanish answer…', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: false });
    const revealBox = h('div', { class: 'hub-reveal', hidden: true });
    const feedback = h('div', { class: 'feedback' });
    const actions = h('div', { class: 'q-actions' });

    const reveal = (typed = null) => {
      if (state.revealed) return;
      state.revealed = true;
      S.touch(1);
      revealBox.hidden = false;
      clear(revealBox);
      revealBox.append(
        h('div', { class: 'hub-answer-es es' }, step.answerEs),
        h('div', { class: 'row-actions' }, audioBtn(step.answerEs, 'Hear again'), slowAudioBtn(step.answerEs, 'Slow'))
      );
      speak(step.answerEs);

      if (typed) {
        feedback.className = 'feedback ' + (typed.ok ? 'good' : 'bad');
        clear(feedback);
        feedback.append(h('strong', {}, typed.ok ? '✓ Match' : '✗ Compare with answer'));
        if (typed.accent) feedback.append(h('p', { class: 'note' }, 'Watch the accents: ' + typed.accent));
      }

      clear(actions);
      const nextBtn = h('button', {
        class: 'btn primary',
        type: 'button',
        onclick: () => { state.stepIdx++; state.revealed = false; paint(); },
      }, state.stepIdx + 1 >= total ? 'See final sentence →' : 'Next step →');
      actions.append(nextBtn);
      nextBtn.focus();
    };

    const submit = () => {
      const v = input.value.trim();
      if (!v) { reveal(); return; }
      reveal(checkAnswer(v, { answer: step.answerEs, accepted: [step.answerEs] }));
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); if (!state.revealed) submit(); }
    });

    append(actions, [
      h('button', { class: 'btn primary', type: 'button', onclick: submit }, 'Reveal answer'),
      step.hint ? h('button', { class: 'btn ghost', type: 'button', onclick: () => { hintBox.hidden = !hintBox.hidden; } }, 'Hint') : null
    ]);

    card.append(
      h('div', { class: 'kicker' }, `STEP ${state.stepIdx + 1}`),
      h('p', { class: 'hub-prompt-text' }, step.promptEn),
      hintBox,
      h('div', { class: 'hub-type-wrap' }, input, accentBar(input)),
      revealBox,
      feedback,
      actions
    );

    // Show earlier steps in this chain as context
    const built = chain.steps.slice(0, state.stepIdx);
    const prevWrap = built.length ? h('section', { class: 'card' },
      h('div', { class: 'kicker' }, 'BUILT SO FAR'),
      h('div', { class: 'hub-chain-prev' }, built.map((b) =>
        h('button', { class: 'chip', type: 'button', onclick: () => speak(b.answerEs) }, b.answerEs)
      ))
    ) : null;

    append(body, [meta, prog, card, prevWrap]);
  }

  el.append(h('div', { class: 'hub-filters' }, stageSlot, chainPick), body);
  rebuildFilters();
  paint();
  return el;
}
