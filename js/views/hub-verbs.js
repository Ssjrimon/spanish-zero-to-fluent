import { h, clear, icon, ICONS } from '../util.js';
import { speak } from '../speech.js';
import { loadHubJson, hubHeader, audioBtn, slowAudioBtn } from '../hub-data.js';

const TENSES = [
  { key: 'present', group: 'indicative', label: 'Present' },
  { key: 'preterite', group: 'indicative', label: 'Preterite' },
  { key: 'imperfect', group: 'indicative', label: 'Imperfect' },
  { key: 'future', group: 'indicative', label: 'Future' },
  { key: 'conditional', group: 'indicative', label: 'Conditional' },
  { key: 'subjPresent', group: 'subjunctive', label: 'Subjunctive' },
  { key: 'imperative', group: 'imperative', label: 'Imperative' },
];

const listState = { q: '', reg: 'all' };

export async function render(params = {}) {
  const data = await loadHubJson('conjugations');
  const persons = data.persons || ['yo', 'tú', 'él/ella/usted', 'nosotros', 'ellos/ellas/ustedes'];
  const verbs = data.verbs || [];

  if (params.id) {
    const verb = verbs.find((v) => v.id === params.id || v.infinitive === params.id);
    if (!verb) {
      return h('div', { class: 'view hub-view' },
        hubHeader('Verb not found', '', '#/practice-hub/verbs', 'All verbs'),
        h('div', { class: 'card' }, h('p', {}, 'That verb was not found.'))
      );
    }

    const el = h('div', { class: 'view hub-view' });
    el.append(hubHeader(verb.infinitive, verb.en, '#/practice-hub/verbs', 'All 109 verbs'));

    el.append(
      h('section', { class: 'card' },
        h('div', { class: 'row-between' },
          h('div', {},
            h('span', { class: 'badge' }, `#${verb.rank}`), ' ',
            h('span', { class: 'badge' }, verb.regular ? 'Regular' : 'Irregular')
          ),
          h('div', { class: 'row-actions' }, audioBtn(verb.infinitive, 'Hear'), slowAudioBtn(verb.infinitive, 'Slow'))
        ),
        h('div', { class: 'verb-nonfinite' },
          h('button', { class: 'verb-pill', type: 'button', onclick: () => speak(verb.gerund) },
            h('span', { class: 'muted small' }, 'Gerund'),
            h('b', { class: 'es' }, verb.gerund)
          ),
          h('button', { class: 'verb-pill', type: 'button', onclick: () => speak(verb.participle) },
            h('span', { class: 'muted small' }, 'Participle'),
            h('b', { class: 'es' }, verb.participle)
          )
        )
      )
    );

    let activeTense = 'present';
    const tenseRow = h('div', { class: 'chips', role: 'tablist', 'aria-label': 'Select tense' });
    const tableCard = h('section', { class: 'card' });
    el.append(tenseRow, tableCard);

    function paintTense() {
      clear(tenseRow);
      TENSES.forEach((t) => {
        tenseRow.append(h('button', {
          class: 'chip' + (activeTense === t.key ? ' on' : ''),
          type: 'button',
          role: 'tab',
          'aria-selected': activeTense === t.key,
          onclick: () => { activeTense = t.key; paintTense(); },
        }, t.label));
      });

      clear(tableCard);
      const tMeta = TENSES.find((t) => t.key === activeTense);
      tableCard.append(h('div', { class: 'kicker' }, tMeta.label.toUpperCase() + ' · TAP ANY FORM TO HEAR'));

      if (activeTense === 'imperative') {
        if (!verb.imperative) {
          tableCard.append(h('p', { class: 'muted' }, `${verb.infinitive} has no imperative forms.`));
          return;
        }
        const entries = Object.entries(verb.imperative);
        const tbl = h('div', { class: 'conj-table' });
        entries.forEach(([person, form]) => {
          tbl.append(
            h('button', { class: 'conj-row', type: 'button', onclick: () => speak(form) },
              h('span', { class: 'conj-person muted' }, person),
              h('span', { class: 'conj-form es' }, form),
              icon(ICONS.speaker, 18)
            )
          );
        });
        tableCard.append(tbl);
        return;
      }

      const forms = activeTense === 'subjPresent'
        ? verb.subjunctive?.present || []
        : verb.indicative?.[activeTense] || [];

      const tbl = h('div', { class: 'conj-table' });
      persons.forEach((p, idx) => {
        const form = forms[idx] || '—';
        tbl.append(
          h('button', { class: 'conj-row', type: 'button', onclick: () => form !== '—' && speak(form) },
            h('span', { class: 'conj-person muted' }, p),
            h('span', { class: 'conj-form es' }, form),
            icon(ICONS.speaker, 18)
          )
        );
      });
      tableCard.append(tbl);
    }

    paintTense();
    return el;
  }

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Conjugation tables', '109 Latin American Spanish verbs (5 persons, no vosotros). Tap any verb to open its tables.'));

  const search = h('input', {
    class: 'search',
    type: 'search',
    placeholder: 'Search Spanish infinitive or English…',
    value: listState.q,
    'aria-label': 'Search verbs',
    oninput: (e) => { listState.q = e.target.value; paint(); },
  });
  const regRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by regularity' });
  const countEl = h('p', { class: 'muted small' });
  const listEl = h('div', { class: 'hub-grid' });
  el.append(search, regRow, countEl, listEl);

  function matches(v, ignoreReg = false) {
    if (!ignoreReg && listState.reg === 'regular' && !v.regular) return false;
    if (!ignoreReg && listState.reg === 'irregular' && v.regular) return false;
    const q = listState.q.trim().toLowerCase();
    if (!q) return true;
    return `${v.infinitive} ${v.en}`.toLowerCase().includes(q);
  }

  function paint() {
    clear(regRow);
    [['all', 'All'], ['regular', 'Regular'], ['irregular', 'Irregular']].forEach(([val, lab]) => {
      const cnt = verbs.filter((v) => (val === 'all' || (val === 'regular' ? v.regular : !v.regular)) && matches(v, true)).length;
      regRow.append(h('button', {
        class: 'chip' + (listState.reg === val ? ' on' : ''),
        type: 'button',
        'aria-pressed': listState.reg === val,
        onclick: () => { listState.reg = val; paint(); },
      }, lab, h('span', { class: 'cnt' }, cnt)));
    });

    const rows = verbs.filter((v) => matches(v));
    countEl.textContent = `${rows.length} of ${verbs.length} verbs`;
    clear(listEl);
    if (!rows.length) {
      listEl.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No verbs match.')));
      return;
    }
    rows.forEach((v) => {
      listEl.append(
        h('a', { class: 'card link-card verb-card', href: `#/practice-hub/verbs/${v.id}` },
          h('div', { class: 'row-between' },
            h('span', { class: 'es verb-inf' }, v.infinitive),
            h('span', { class: 'badge' }, v.regular ? 'Regular' : 'Irregular')
          ),
          h('div', { class: 'muted small' }, `#${v.rank} · ${v.en}`)
        )
      );
    });
  }

  paint();
  return el;
}
