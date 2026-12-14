import { h, progressBar, badge, toast, icon, ICONS } from '../util.js';
import { course } from '../data.js';
import { isDone, lockReason, checkReason, checkPassed, stageProgress } from '../progress.js';
import * as S from '../store.js';

function unitRow(u) {
  const reason = lockReason(u);
  const done = isDone(u.id);
  const label = u.code || u.id.replace('-', '.');
  const mark = done ? h('span', { class: 'mark ok' }, icon(ICONS.check, 20)) : reason ? h('span', { class: 'mark lock' }, icon(ICONS.lock, 18)) : h('span', { class: 'mark open' }, '○');
  const attrs = reason ? { class: 'urow locked', href: '#', onclick: (e) => { e.preventDefault(); toast(reason, 3200); } } : { class: 'urow' + (done ? ' done' : ''), href: `#/unit/${u.id}` };
  return h('a', attrs, mark, h('div', { class: 'utext' }, h('div', { class: 'utitle' }, h('b', {}, label), ' ', u.title), h('div', { class: 'umeta' }, `${u.vocab.length} cards · ${u.exercises.length} exercises`)));
}

function mexCheckRow(mt) {
  if (!mt.check) return null;
  const cr = checkReason('m');
  const passed = checkPassed('m');
  const attrs = cr ? { class: 'urow check locked', href: '#', onclick: (e) => { e.preventDefault(); toast(cr, 3200); } } : { class: 'urow check' + (passed ? ' done' : ''), href: '#/check/m' };
  return h('a', attrs,
    passed ? h('span', { class: 'mark ok' }, icon(ICONS.check, 20)) : cr ? h('span', { class: 'mark lock' }, icon(ICONS.lock, 18)) : h('span', { class: 'mark open' }, '★'),
    h('div', { class: 'utext' }, h('div', { class: 'utitle' }, h('b', {}, 'Track check'), ' ', mt.check.title.replace(/^Mexican track check · /, '')),
      h('div', { class: 'umeta' }, passed ? `Passed · best ${S.get().checks.m.best}%` : 'Quiz · pass at 70%')));
}

export function render() {
  const el = h('div', { class: 'view course' }, h('h1', {}, 'Course map'),
    h('p', { class: 'muted' }, 'Every unit is open. Stage checks are there to test yourself whenever you like.'));
  for (const st of course.stages) {
    const p = stageProgress(st);
    const sec = h('section', { class: 'card stage' },
      h('div', { class: 'row-between' }, h('h2', {}, st.title), h('span', { class: 'lvl' }, st.level)),
      h('p', { class: 'muted small' }, st.canDo),
      progressBar(p.done, p.total, st.title + ' progress'), h('p', { class: 'muted small' }, `${p.done}/${p.total} units · ${st.pace}`),
      h('div', { class: 'ulist' }, st.units.map(unitRow)));
    const cr = checkReason(st.id);
    const passed = checkPassed(st.id);
    const attrs = cr ? { class: 'urow check locked', href: '#', onclick: (e) => { e.preventDefault(); toast(cr, 3200); } } : { class: 'urow check' + (passed ? ' done' : ''), href: `#/check/${st.id}` };
    sec.querySelector('.ulist').append(h('a', attrs,
      passed ? h('span', { class: 'mark ok' }, icon(ICONS.check, 20)) : cr ? h('span', { class: 'mark lock' }, icon(ICONS.lock, 18)) : h('span', { class: 'mark open' }, '★'),
      h('div', { class: 'utext' }, h('div', { class: 'utitle' }, h('b', {}, 'Stage check'), ' ', st.check.title.replace(/^Stage \d check · /, '')),
        h('div', { class: 'umeta' }, passed ? `Passed · best ${S.get().checks[st.id].best}%` : 'Quiz · pass at 70%'))));
    el.append(sec);
  }
  const mt = course.mexicanTrack;
  const done = mt.units.filter((u) => isDone(u.id)).length;
  el.append(h('section', { class: 'card stage mex' },
    h('div', { class: 'row-between' }, h('h2', {}, '🇲🇽 ' + mt.title), h('span', { class: 'lvl' }, 'from Stage 3')),
    h('p', { class: 'muted small' }, mt.intro.split('\n\n')[0].slice(0, 200) + '…'),
    progressBar(done, mt.units.length, 'Mexican track progress'), h('p', { class: 'muted small' }, `${done}/${mt.units.length} units`),
    h('div', { class: 'ulist' }, [...mt.units.map(unitRow), mexCheckRow(mt)])));
  return el;
}
