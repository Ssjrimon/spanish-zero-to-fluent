// Practice Hub · Techniques: language-learning methods distilled from Simon's YouTube playlists (data/techniques.json).
import { h, clear } from '../util.js';

// Wrap emoji in .emo so Black Ops / OBSIDIAN themes hide them (text itself is unchanged).
const EMOJI = /(\p{Extended_Pictographic}\uFE0F?\s*)+/gu;
function txt(str) {
  const s = String(str ?? '');
  const out = [];
  let last = 0;
  for (const m of s.matchAll(EMOJI)) {
    if (m.index > last) out.push(s.slice(last, m.index));
    out.push(h('span', { class: 'emo' }, m[0]));
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
import * as S from '../store.js';
import { loadHubJson, hubHeader } from '../hub-data.js';

// In-app tools a technique can point to. Order = display order.
const TOOLS = [
  { label: 'Listening', href: '#/practice-hub/listening', re: /\blistening\b|\blisten(?:s|ed)?\b|\bpodcast|\bvideos?\b|\baudio\b/i },
  { label: 'Shadowing', href: '#/practice-hub/shadowing', re: /\bshadow(?:ing|s|ed)?\b|\brepeat(?:s|ing)?\b/i },
  { label: 'Stories', href: '#/practice-hub/stories', re: /\bstor(?:y|ies)\b/i },
  { label: 'Dialogues', href: '#/practice-hub/dialogues', re: /\bdialogues?\b/i },
  { label: 'Roleplays', href: '#/practice-hub/roleplays', re: /\brole-?plays?\b/i },
  { label: 'Think It Out', href: '#/practice-hub/think', re: /think it out/i },
  { label: 'Drills', href: '#/practice-hub/drills', re: /\bdrills?\b/i },
  { label: 'Cloze', href: '#/practice-hub/cloze', re: /\bcloze\b/i },
  { label: 'Dictation', href: '#/practice-hub/dictation', re: /\bdictation\b/i },
  { label: 'Phrasebook', href: '#/decks', re: /\bphrasebook\b/i },
  { label: 'Top Words', href: '#/decks', re: /top words|frequent words/i },
  { label: 'Glossary', href: '#/glossary', re: /\bglossary\b|\bdictionary\b|vocabulary/i },
  { label: 'Review', href: '#/review', re: /spaced repetition/i },
  { label: 'Library', href: '#/library', re: /\blibrary\b|\bsongs?\b|\bmusic\b|\bseries\b/i },
  { label: 'Speak', href: '#/speak', re: /\brecord(?:ings?|s|ed)?\b|voice note/i },
];

const LEVELS = ['Zero', 'A1', 'A2', 'B1', 'B2', 'C1'];
const RANK = { Zero: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

function levelFits(bestFor, level) {
  if (level === 'all') return true;
  const s = String(bestFor || '');
  if (/all levels/i.test(s)) return true;
  const found = [...s.matchAll(/Zero|A1|A2|B1|B2|C1/g)].map((m) => RANK[m[0]]);
  if (!found.length) return true;
  const L = RANK[level];
  return L >= Math.min(...found) && L <= Math.max(...found);
}

export function toolsFor(t) {
  const text = [t.title, t.summary, ...(t.howToApply || [])].join(' \n ');
  return TOOLS.filter((tool) => tool.re.test(text));
}

const state = { q: '', cat: 'all', level: 'all', status: 'all' };
const openEvidence = new Set();
const STATUS_LABEL = { tried: 'Tried', routine: 'In my routine' };

export async function render() {
  const el = h('div', { class: 'view hub-view hub-techniques' });
  let data;
  try {
    data = await loadHubJson('techniques');
  } catch (e) {
    el.append(hubHeader('Techniques', null), h('p', { class: 'muted' }, 'Could not load techniques. ' + e.message));
    return el;
  }
  const all = Array.isArray(data) ? data : (data.techniques || []);
  const cats = [...new Set(all.map((t) => t.category).filter(Boolean))];

  el.append(hubHeader('Techniques', all.length + ' language-learning techniques distilled from the advice videos in your YouTube playlists, with steps tied to this app\'s tools.'));

  const search = h('input', {
    class: 'search', type: 'search', placeholder: 'Search techniques, steps, channels…', value: state.q,
    'aria-label': 'Search techniques',
    oninput: (e) => { state.q = e.target.value; paintChips(); paintList(); },
  });
  const summary = h('section', { class: 'card tech-summary' });
  const catRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by category' });
  const lvlRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by level' });
  const stRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by status' });
  const count = h('p', { class: 'muted small tech-count', 'aria-live': 'polite' });
  const list = h('div', { class: 'hub-stack tech-list' });
  el.append(summary, search,
    h('div', { class: 'chip-label' }, 'Category'), catRow,
    h('div', { class: 'chip-label' }, 'Best for level'), lvlRow,
    h('div', { class: 'chip-label' }, 'My status'), stRow,
    count, list);

  const statusOf = (id) => (S.get().techniques || {})[id] || '';

  function matches(t, ignore) {
    if (ignore !== 'cat' && state.cat !== 'all' && t.category !== state.cat) return false;
    if (ignore !== 'level' && !levelFits(t.bestForLevel, state.level)) return false;
    if (ignore !== 'status' && state.status !== 'all') {
      const st = statusOf(t.id);
      if (state.status === 'none' ? !!st : st !== state.status) return false;
    }
    const q = state.q.trim().toLowerCase();
    if (q) {
      const hay = [t.title, t.category, t.bestForLevel, t.summary, ...(t.howToApply || []),
        ...(t.sources || []).flatMap((s) => [s.title, s.channel, s.playlist]), t.evidence].join(' ').toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function chip(row, label, on, onclick, cnt) {
    row.append(h('button', { class: 'chip' + (on ? ' on' : ''), type: 'button', 'aria-pressed': on, onclick },
      label, h('span', { class: 'cnt' }, cnt)));
  }

  function paintSummary() {
    clear(summary);
    const st = S.get().techniques || {};
    const tried = all.filter((t) => st[t.id] === 'tried').length;
    const routine = all.filter((t) => st[t.id] === 'routine').length;
    summary.append(
      h('div', { class: 'row-between' },
        h('span', { class: 'kicker' }, 'YOUR TECHNIQUES'),
        h('b', {}, (tried + routine) + '/' + all.length + ' started')),
      h('p', { class: 'muted small' }, tried + ' tried · ' + routine + ' in my routine · saved on this device')
    );
  }

  function paintChips() {
    clear(catRow); clear(lvlRow); clear(stRow);
    chip(catRow, 'All categories', state.cat === 'all', () => { state.cat = 'all'; paintChips(); paintList(); },
      all.filter((t) => matches(t, 'cat')).length);
    cats.forEach((c) => chip(catRow, c, state.cat === c, () => { state.cat = state.cat === c ? 'all' : c; paintChips(); paintList(); },
      all.filter((t) => t.category === c && matches(t, 'cat')).length));

    chip(lvlRow, 'All levels', state.level === 'all', () => { state.level = 'all'; paintChips(); paintList(); },
      all.filter((t) => matches(t, 'level')).length);
    LEVELS.forEach((lv) => chip(lvlRow, lv, state.level === lv, () => { state.level = state.level === lv ? 'all' : lv; paintChips(); paintList(); },
      all.filter((t) => levelFits(t.bestForLevel, lv) && matches(t, 'level')).length));

    [['all', 'All'], ['tried', 'Tried'], ['routine', 'In my routine'], ['none', 'Not started']].forEach(([k, label]) =>
      chip(stRow, label, state.status === k, () => { state.status = k; paintChips(); paintList(); },
        all.filter((t) => {
          const s = statusOf(t.id);
          return matches(t, 'status') && (k === 'all' || (k === 'none' ? !s : s === k));
        }).length));
  }

  function statusBtn(t, key) {
    const on = statusOf(t.id) === key;
    return h('button', {
      class: 'btn small tech-status' + (on ? ' on' : ''), type: 'button', 'aria-pressed': on,
      onclick: () => {
        S.setTechniqueStatus(t.id, on ? null : key);
        const y = window.scrollY;
        paintSummary(); paintChips(); paintList();
        window.scrollTo(0, y);
      },
    }, (on ? '✓ ' : '') + STATUS_LABEL[key]);
  }

  function card(t, n) {
    const st = statusOf(t.id);
    const tools = toolsFor(t);
    const steps = h('ol', { class: 'tech-steps' }, (t.howToApply || []).map((s) => h('li', {}, h('span', { class: 'tech-step-text' }, txt(s)))));

    const srcList = h('ul', { class: 'tech-sources' }, (t.sources || []).map((s) => h('li', {},
      h('a', { class: 'tech-source', href: s.url, target: '_blank', rel: 'noopener noreferrer' },
        h('span', { class: 'tech-source-title' }, txt(s.title), ' ↗'),
        h('span', { class: 'muted small tech-source-meta' }, txt([s.channel, s.playlist].filter(Boolean).join(' · '))))
    )));

    const ev = h('details', { class: 'tech-evidence', open: openEvidence.has(t.id) },
      h('summary', {}, 'Video notes / evidence'),
      h('p', { class: 'small' }, txt(t.evidence || '')));
    ev.addEventListener('toggle', () => { if (ev.open) openEvidence.add(t.id); else openEvidence.delete(t.id); });

    return h('article', { class: 'card tech-card' + (st ? ' is-' + st : ''), id: t.id, 'data-id': t.id },
      h('div', { class: 'tech-badges' },
        h('span', { class: 'badge tech-num' }, String(n).padStart(2, '0')),
        t.category ? h('span', { class: 'badge b-genre' }, t.category) : null,
        t.bestForLevel ? h('span', { class: 'badge b-level' }, 'Best for: ' + t.bestForLevel) : null,
        st ? h('span', { class: 'badge b-good' }, STATUS_LABEL[st]) : null),
      h('h2', { class: 'tech-title' }, txt(t.title)),
      t.summary ? h('p', { class: 'tech-summary-text' }, txt(t.summary)) : null,
      h('div', { class: 'kicker' }, 'How to apply'),
      steps,
      tools.length ? h('div', { class: 'tech-tools' },
        h('span', { class: 'kicker' }, 'Practice in app'),
        h('div', { class: 'tech-tool-pills' }, tools.map((tool) => h('a', { class: 'chip static tech-tool', href: tool.href }, tool.label + ' →')))) : null,
      (t.sources || []).length ? h('div', { class: 'tech-src-block' },
        h('div', { class: 'kicker' }, 'Sources from your playlists (' + t.sources.length + ')'), srcList) : null,
      t.evidence ? ev : null,
      h('div', { class: 'tech-status-row', role: 'group', 'aria-label': 'Mark this technique' }, statusBtn(t, 'tried'), statusBtn(t, 'routine'))
    );
  }

  function paintList() {
    clear(list);
    const rows = all.filter((t) => matches(t));
    count.textContent = rows.length + ' of ' + all.length + ' techniques';
    if (!rows.length) {
      list.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No techniques match. Try clearing a filter.')));
      return;
    }
    rows.forEach((t) => list.append(card(t, all.indexOf(t) + 1)));
  }

  paintSummary();
  paintChips();
  paintList();
  return el;
}
