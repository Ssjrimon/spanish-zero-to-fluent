import { h, clear, progressBar, pct } from '../util.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, unitLabel } from '../hub-data.js';

export async function render() {
  const data = await loadHubJson('can-do');
  const levels = data.levels || [];

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Can-do checklist', 'CEFR A1–C1 self-assessment. A level counts as reached when 8 of 10 items are ticked. Saved on this device.'));

  const state = { level: 'All' };
  const summaryCard = h('section', { class: 'card' });
  const filterRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by CEFR level' });
  const listWrap = h('div', { class: 'hub-stack' });
  el.append(summaryCard, filterRow, listWrap);

  const totalItems = levels.reduce((s, lv) => s + lv.items.length, 0);

  function paint() {
    const ticked = S.get().canDo || {};
    const totalTicked = levels.reduce((s, lv) => s + lv.items.filter((it) => ticked[it.id]).length, 0);
    const reachedCount = levels.filter((lv) => lv.items.filter((it) => ticked[it.id]).length >= 8).length;

    clear(summaryCard);
    summaryCard.append(
      h('div', { class: 'row-between' },
        h('span', { class: 'kicker' }, 'OVERALL SELF-ASSESSMENT'),
        h('b', {}, `${totalTicked}/${totalItems} (${pct(totalTicked, totalItems)}%)`)
      ),
      progressBar(totalTicked, totalItems, 'Can-do overall progress'),
      h('p', { class: 'muted small' }, `${reachedCount} of ${levels.length} CEFR levels reached (8+ of 10 ticked)`)
    );

    clear(filterRow);
    ['All', ...levels.map((l) => l.level)].forEach((lv) => {
      const lvObj = levels.find((l) => l.level === lv);
      const cntText = lvObj ? `${lvObj.items.filter((it) => ticked[it.id]).length}/${lvObj.items.length}` : `${totalTicked}/${totalItems}`;
      filterRow.append(h('button', {
        class: 'chip' + (state.level === lv ? ' on' : ''),
        type: 'button',
        'aria-pressed': state.level === lv,
        onclick: () => { state.level = lv; paint(); },
      }, lv, h('span', { class: 'cnt' }, cntText)));
    });

    clear(listWrap);
    const shown = state.level === 'All' ? levels : levels.filter((l) => l.level === state.level);
    shown.forEach((lv) => {
      const doneCnt = lv.items.filter((it) => ticked[it.id]).length;
      const reached = doneCnt >= 8;
      const sec = h('section', { class: 'card' },
        h('div', { class: 'row-between' },
          h('h2', {}, `Level ${lv.level}`),
          h('span', { class: 'badge' + (reached ? ' b-good' : '') }, reached ? `Reached · ${doneCnt}/10` : `${doneCnt}/10`)
        ),
        progressBar(doneCnt, lv.items.length, `${lv.level} progress`),
        h('ul', { class: 'checklist cando-list' }, lv.items.map((it) =>
          h('li', {},
            h('label', {},
              h('input', {
                type: 'checkbox',
                checked: !!ticked[it.id],
                onchange: () => { S.toggleCanDo(it.id); S.touch(1); paint(); },
              }),
              h('div', { class: 'cando-body' },
                h('span', {}, it.en),
                it.units?.length ? h('div', { class: 'cando-units' }, it.units.map((uId) =>
                  h('a', { class: 'badge cando-unit', href: `#/unit/${uId}`, onclick: (e) => e.stopPropagation() }, unitLabel(uId))
                )) : null
              )
            )
          )
        ))
      );
      listWrap.append(sec);
    });
  }

  paint();
  return el;
}
