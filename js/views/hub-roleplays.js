import { h, clear, progressBar } from '../util.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, STAGES, stageChipRow, stageLabel, audioBtn, slowAudioBtn } from '../hub-data.js';

const listState = { stage: 'all' };

export async function render(params = {}) {
  const data = await loadHubJson('roleplays');
  const roleplays = data.roleplays || [];

  if (params.id) {
    const rp = roleplays.find((r) => r.id === params.id);
    if (!rp) {
      return h('div', { class: 'view hub-view' },
        hubHeader('Scenario not found', '', '#/practice-hub/roleplays', 'Role-play cards'),
        h('div', { class: 'card' }, h('p', {}, 'That roleplay scenario was not found.'))
      );
    }

    const el = h('div', { class: 'view hub-view' });
    el.append(hubHeader(rp.title, stageLabel(rp.stage), '#/practice-hub/roleplays', 'All 10 scenarios'));

    el.append(
      h('section', { class: 'card' },
        h('div', { class: 'kicker' }, 'SCENARIO BRIEF'),
        h('p', {}, h('b', {}, 'Setting: '), rp.setting),
        h('p', {}, h('b', {}, 'Partner role: '), rp.tutorRole),
        h('p', {}, h('b', {}, 'Your goal: '), rp.goalForLearner)
      ),
      h('section', { class: 'card' },
        h('div', { class: 'kicker' }, 'OPENING LINE'),
        h('div', { class: 'hub-answer-es es' }, rp.openingLineEs),
        h('p', { class: 'muted small' }, rp.openingLineEn),
        h('div', { class: 'row-actions' }, audioBtn(rp.openingLineEs, 'Hear opener'), slowAudioBtn(rp.openingLineEs, 'Slow 0.75×'))
      ),
      h('section', { class: 'card' },
        h('div', { class: 'kicker' }, 'TARGET PHRASES (TAP TO HEAR)'),
        h('div', { class: 'hub-examples' }, rp.targetPhrases.map((tp) =>
          h('div', { class: 'hub-ex-row' },
            h('div', { class: 'hub-ex-text' },
              h('div', { class: 'es' }, tp.es),
              h('div', { class: 'muted small' }, tp.en)
            ),
            h('div', { class: 'hub-ex-btns' }, audioBtn(tp.es, ''), slowAudioBtn(tp.es, '0.75×'))
          )
        ))
      )
    );

    const checkCard = h('section', { class: 'card' });
    el.append(checkCard);

    function paintCriteria() {
      const doneMap = (S.get().roleplayDone || {})[rp.id] || {};
      const count = rp.successCriteria.filter((_, i) => doneMap[i]).length;
      clear(checkCard);
      checkCard.append(
        h('div', { class: 'row-between' },
          h('span', { class: 'kicker' }, 'SUCCESS CRITERIA'),
          h('span', { class: 'badge' }, `${count}/${rp.successCriteria.length}`)
        ),
        progressBar(count, rp.successCriteria.length, 'Criteria completed'),
        h('ul', { class: 'checklist' }, rp.successCriteria.map((crit, i) =>
          h('li', {},
            h('label', {},
              h('input', {
                type: 'checkbox',
                checked: !!doneMap[i],
                onchange: () => { S.toggleRoleplayCriterion(rp.id, i); S.touch(1); paintCriteria(); },
              }),
              h('span', {}, crit)
            )
          )
        ))
      );
    }

    paintCriteria();
    return el;
  }

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Role-play cards', '10 scripted real-world scenarios with audio openers, target phrases and goal checklists.'));

  const stageSlot = h('div');
  const listEl = h('div', { class: 'hub-stack' });
  el.append(stageSlot, listEl);

  function paint() {
    clear(stageSlot);
    stageSlot.append(stageChipRow(STAGES, listState.stage, (st) => { listState.stage = st; paint(); }));
    const rows = roleplays.filter((r) => listState.stage === 'all' || String(r.stage) === String(listState.stage));
    const allDone = S.get().roleplayDone || {};
    clear(listEl);
    if (!rows.length) {
      listEl.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No scenarios in this stage.')));
      return;
    }
    rows.forEach((r) => {
      const doneMap = allDone[r.id] || {};
      const cnt = r.successCriteria.filter((_, i) => doneMap[i]).length;
      listEl.append(
        h('a', { class: 'card link-card', href: `#/practice-hub/roleplays/${r.id}` },
          h('div', { class: 'row-between' },
            h('h3', {}, r.title),
            h('span', { class: 'badge' }, `${stageLabel(r.stage)} · ${cnt}/${r.successCriteria.length}`)
          ),
          h('p', { class: 'muted small' }, r.setting)
        )
      );
    });
  }

  paint();
  return el;
}
