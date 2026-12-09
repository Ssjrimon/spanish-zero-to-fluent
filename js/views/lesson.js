import { h, icon, ICONS, badge, toast } from '../util.js';
import { unitById, stageById, course } from '../data.js';
import { speak, speakable } from '../speech.js';
import { vocabText } from '../text.js';
import * as S from '../store.js';
import { isDone, lockReason } from '../progress.js';
import { navigate } from '../router.js';

export function speakBtn(text, cls = '') {
  return h('button', { class: 'hear ' + cls, type: 'button', 'aria-label': 'Hear: ' + speakable(text), onclick: (e) => { e.stopPropagation(); speak(text); } }, icon(ICONS.speaker, 22));
}

export function renderBlocks(blocks) {
  return blocks.map((b) => {
    if (b.type === 'text') return h('p', { class: 'prose' }, b.text);
    if (b.type === 'list') return h('ul', { class: 'prose-list' }, b.items.map((i) => h('li', {}, i)));
    if (b.type === 'steps') return h('ol', { class: 'steps' }, b.steps.map((s) => h('li', {}, h('b', {}, s.title), h('span', {}, s.detail))));
    if (b.type === 'table') {
      return h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, b.columns.map((c) => h('th', {}, c)))),
        h('tbody', {}, b.rows.map((r) => h('tr', {}, r.map((c) => h('td', {}, c)))))));
    }
    return null;
  });
}

export function render({ id }) {
  const u = unitById[id];
  if (!u) return h('p', {}, 'Unit not found.');
  const reason = lockReason(u);
  const title = u.code ? `${u.code} · ${u.title}` : `Unit ${id.replace('-', '.')} · ${u.title}`;
  const el = h('div', { class: 'view lesson' });
  el.append(h('a', { class: 'back', href: '#/course' }, icon(ICONS.back, 18), ' Course'));
  el.append(h('h1', {}, title), h('div', { class: 'badges' }, u.sources.map(badge)));
  if (reason) {
    el.append(h('div', { class: 'callout warn' }, '🔒 ' + reason + ' (You can turn on “Unlock all” in Settings.)'));
    return el;
  }
  S.openUnit(id); // unit opened => its cards join the review deck
  S.touch();

  const st = u.stage === 'm' ? null : stageById(u.stage);
  const hasEx = u.exercises.length > 0;
  const actions = h('div', { class: 'action-grid' },
    h('a', { class: 'btn primary' + (hasEx ? '' : ' disabled'), href: hasEx ? `#/practice/${id}` : null, 'aria-disabled': !hasEx }, '✍️ Practice', h('small', {}, hasEx ? `${u.exercises.length} exercises` : 'none in this unit')),
    h('a', { class: 'btn' + (u.vocab.length ? '' : ' disabled'), href: u.vocab.length ? `#/cards/${id}` : null }, '🗂️ Flashcards', h('small', {}, `${u.vocab.length} cards`)),
    h('a', { class: 'btn' + (u.vocab.length ? '' : ' disabled'), href: u.vocab.length ? `#/speak/${id}` : null }, '🎤 Speaking', h('small', {}, 'say it aloud')),
    completeBtn());
  el.append(actions);

  function completeBtn() {
    const b = h('button', { class: 'btn ' + (isDone(id) ? 'done' : ''), onclick: () => {
      if (isDone(id)) { toast('Already complete'); return; }
      S.completeUnit(id); S.touch();
      toast('Unit marked complete ✓');
      navigate('#/unit/' + id, true);
    } }, isDone(id) ? '✓ Completed' : '✅ Mark complete', h('small', {}, isDone(id) ? 'well done' : 'when you are ready'));
    return b;
  }

  /* goals */
  if (u.goals.length) el.append(section('Goals', h('div', {}, h('p', { class: 'muted small' }, 'You can…', u.goalsLabel ? [' ', badge(u.goalsLabel)] : null), h('ul', { class: 'prose-list' }, u.goals.map((g) => h('li', {}, g))))));
  else if (st) el.append(section('Stage goal', h('p', { class: 'prose' }, h('b', {}, `${st.level}: `), st.canDo)));
  if (u.sourceNote) el.append(h('p', { class: 'source-note' }, u.sourceNote));
  if (u.videoChapters?.length) el.append(h('p', { class: 'chips-row small' }, h('span', { class: 'muted' }, 'Video chapters: '), u.videoChapters.map((c) => h('span', { class: 'chip static' }, `${c.chapter} ${c.time}`))));
  (u.corrections || []).forEach((c) => el.append(h('div', { class: 'callout corr' }, badge('Correction'), ' ', c)));

  /* grammar */
  if (u.grammar.length) el.append(section('Grammar & notes', renderBlocks(u.grammar)));

  /* vocab */
  if (u.vocab.length) {
    const list = h('div', { class: 'vocab' }, u.vocab.map((v) => h('div', { class: 'vrow', onclick: () => speak(vocabText(v)) },
      speakBtn(vocabText(v)),
      h('div', { class: 'vtext' },
        h('div', { class: 'ves' }, v.es, v.label ? badge(v.label) : null),
        h('div', { class: 'ven' }, v.en),
        v.notes ? h('div', { class: 'vnote' }, v.notes) : null))));
    const title = u.vocabSource === 'tables' || u.vocabSource === 'added' ? 'Vocabulary & phrases' : 'Phrases & drills';
    el.append(section(`${title} (${u.vocab.length})`, [h('p', { class: 'muted small' }, 'Tap any row to hear it.'), list]));
  } else {
    el.append(section('Vocabulary & phrases', h('p', { class: 'muted' }, 'This unit has no vocabulary list in the course source.')));
  }

  if (u.stage === 'm') el.append(h('a', { class: 'link-row', href: '#/accents' }, '🌎 Hear it in more accents →'));
  if (u.speaking) el.append(section('Speaking task', h('p', { class: 'prose' }, u.speaking.task)));

  if (!isDone(id)) {
    el.append(h('div', { class: 'bottom-cta' }, h('button', { class: 'btn primary wide', onclick: () => { S.completeUnit(id); S.touch(); toast('Unit marked complete ✓'); navigate('#/unit/' + id, true); } }, '✅ Mark complete')));
  } else {
    const all = course.stages.flatMap((s) => s.units);
    const i = all.findIndex((x) => x.id === id);
    const nx = all[i + 1];
    if (nx) el.append(h('div', { class: 'bottom-cta' }, h('a', { class: 'btn primary wide', href: `#/unit/${nx.id}` }, `Next: ${nx.id.replace('-', '.')} ${nx.title} →`)));
  }
  return el;
}

function section(title, content) {
  return h('section', { class: 'card sec' }, h('h2', {}, title), content);
}
