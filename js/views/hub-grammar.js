import { h, clear } from '../util.js';
import { loadHubJson, hubHeader, unitLabel, audioBtn, slowAudioBtn } from '../hub-data.js';

const LEVELS = ['All', 'A1', 'A2', 'B1', 'B2'];
const state = { level: 'All', q: '' };

export async function render(params = {}) {
  const data = await loadHubJson('grammar');
  const topics = data.topics || [];

  if (params.id) {
    const topic = topics.find((t) => t.id === params.id);
    if (!topic) {
      return h('div', { class: 'view hub-view' },
        hubHeader('Topic not found', '', '#/practice-hub/grammar', 'Grammar reference'),
        h('div', { class: 'card' }, h('p', {}, 'That grammar topic was not found.'))
      );
    }
    const el = h('div', { class: 'view hub-view' });
    el.append(hubHeader(topic.title, '', '#/practice-hub/grammar', 'All grammar topics'));

    el.append(
      h('section', { class: 'card' },
        h('div', { class: 'row-between' },
          h('span', { class: 'kicker' }, 'SUMMARY'),
          h('span', { class: 'badge' }, topic.level)
        ),
        h('p', {}, topic.summaryEn)
      )
    );

    if (topic.rules?.length) {
      el.append(
        h('section', { class: 'card' },
          h('div', { class: 'kicker' }, 'KEY RULES'),
          h('ol', { class: 'hub-list-ol' }, topic.rules.map((r) => h('li', {}, r)))
        )
      );
    }

    if (topic.examples?.length) {
      el.append(
        h('section', { class: 'card' },
          h('div', { class: 'kicker' }, 'EXAMPLES (TAP TO HEAR)'),
          h('div', { class: 'hub-examples' }, topic.examples.map((ex) =>
            h('div', { class: 'hub-ex-row' },
              h('div', { class: 'hub-ex-text' },
                h('div', { class: 'es' }, ex.es),
                h('div', { class: 'muted small' }, ex.en)
              ),
              h('div', { class: 'hub-ex-btns' }, audioBtn(ex.es, ''), slowAudioBtn(ex.es, '0.75×'))
            )
          ))
        )
      );
    }

    if (topic.commonMistakes?.length) {
      el.append(
        h('section', { class: 'card' },
          h('div', { class: 'kicker' }, 'COMMON MISTAKES'),
          h('ul', { class: 'hub-list-ul' }, topic.commonMistakes.map((m) => h('li', {}, m)))
        )
      );
    }

    if (topic.relatedUnits?.length) {
      el.append(
        h('section', { class: 'card' },
          h('div', { class: 'kicker' }, 'RELATED COURSE UNITS'),
          h('div', { class: 'hub-chips-wrap' }, topic.relatedUnits.map((uId) =>
            h('a', { class: 'chip', href: `#/unit/${uId}` }, unitLabel(uId))
          ))
        )
      );
    }

    return el;
  }

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Grammar reference', '48 searchable Spanish grammar topics with audio examples and unit links.'));

  const search = h('input', {
    class: 'search',
    type: 'search',
    placeholder: 'Search topics, rules, examples…',
    value: state.q,
    'aria-label': 'Search grammar topics',
    oninput: (e) => { state.q = e.target.value; paint(); },
  });
  const lvlRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by CEFR level' });
  const countEl = h('p', { class: 'muted small' });
  const listEl = h('div', { class: 'hub-stack' });

  el.append(search, lvlRow, countEl, listEl);

  function matches(t, ignoreLevel = false) {
    if (!ignoreLevel && state.level !== 'All' && t.level !== state.level) return false;
    const q = state.q.trim().toLowerCase();
    if (!q) return true;
    const hay = [t.title, t.level, t.summaryEn, ...(t.rules || []), ...(t.examples || []).map((e) => e.es + ' ' + e.en)].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function paint() {
    clear(lvlRow);
    LEVELS.forEach((lv) => {
      const cnt = topics.filter((t) => (lv === 'All' || t.level === lv) && matches(t, true)).length;
      lvlRow.append(h('button', {
        class: 'chip' + (state.level === lv ? ' on' : ''),
        type: 'button',
        'aria-pressed': state.level === lv,
        onclick: () => { state.level = lv; paint(); },
      }, lv, h('span', { class: 'cnt' }, cnt)));
    });

    const rows = topics.filter((t) => matches(t));
    countEl.textContent = `${rows.length} of ${topics.length} topics`;
    clear(listEl);
    if (!rows.length) {
      listEl.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No topics match your search.')));
      return;
    }
    rows.forEach((t) => {
      listEl.append(
        h('a', { class: 'card link-card', href: `#/practice-hub/grammar/${t.id}` },
          h('div', { class: 'row-between' },
            h('h3', {}, t.title),
            h('span', { class: 'badge' }, t.level)
          ),
          h('p', { class: 'muted small' }, t.summaryEn)
        )
      );
    });
  }

  paint();
  return el;
}
