import { h, clear, badge } from '../util.js';
import { resources } from '../data.js';
import { loadHubJson } from '../hub-data.js';
import { hubActivityLabel } from '../hub-data.js';
import { renderSongMetaPills, renderSongLyrics } from '../lyrics-panel.js';

const TYPES = ['All', 'Music', 'Podcasts', 'YouTube channels', 'Books & readers', 'News & politics', 'TV, film & YouTube', 'Tools'];
const YT_CHANNEL_LABEL = 'YouTube channels';

/** True when href points at a YouTube channel page (/@handle, /c/, /channel/, /user/, or a legacy /CustomName). */
export function isYouTubeChannel(href) {
  try {
    const u = new URL(href);
    if (!/(^|\.)youtube\.com$/.test(u.hostname.replace(/^(www\.|m\.)/, ''))) return false;
    const segs = u.pathname.split('/').filter(Boolean);
    if (!segs.length) return false;
    if (segs[0].startsWith('@')) return segs.length === 1;
    if (['c', 'channel', 'user'].includes(segs[0])) return segs.length === 2;
    const reserved = new Set(['watch', 'playlist', 'shorts', 'embed', 'live', 'results', 'feed', 'clip', 'hashtag', 'gaming', 'music', 'premium', 'account']);
    return segs.length === 1 && !reserved.has(segs[0].toLowerCase());
  } catch {
    return false;
  }
}

/** Library type membership. YouTube channel pages get their own chip and leave TV, film & YouTube (videos, playlists, films, shows). */
function inType(r, t) {
  if (t === 'All') return true;
  if (t === YT_CHANNEL_LABEL) return isYouTubeChannel(r.href);
  if (t === 'TV, film & YouTube') return r.type === t && !isYouTubeChannel(r.href);
  return r.type === t;
}

const techCount = loadHubJson('techniques').then((d) => (d.techniques || []).length).catch(() => null);
const LEVELS = ['All levels', 'A1', 'A2', 'B1', 'B2', 'C1'];
const ORDER = { 'Zero': 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

/** Parse "A1 to A2", "Zero to A1", "B2 to C1", "C1", "All levels" -> [lo, hi] (1..5). */
function range(level) {
  if (/^all/i.test(level)) return [1, 5];
  const found = [...level.matchAll(/Zero|A1|A2|B1|B2|C1/g)].map((m) => Math.max(1, ORDER[m[0]]));
  if (!found.length) return [1, 5];
  return [Math.min(...found), Math.max(...found)];
}
const state = { type: 'All', level: 'All levels', q: '', mex: false };

export function render() {
  const el = h('div', { class: 'view library' }, h('h1', {}, 'Resource library'), h('p', { class: 'muted' }, 'Songs, podcasts, books, news, shows and tools, placed by level.'));
  const search = h('input', { class: 'search', type: 'search', placeholder: 'Search name, artist, genre, topic…', value: state.q, 'aria-label': 'Search resources', oninput: (e) => { state.q = e.target.value; paint(); } });
  const typeRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by type' });
  const lvlRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by level' });
  const list = h('div', { class: 'res-list' });
  const count = h('p', { class: 'muted small' });
  el.append(
    h('a', { class: 'card link-card', href: '#/practice-hub' },
      h('div', { class: 'row-between' }, h('h2', {}, 'Practice Hub'), h('span', { class: 'chip static', 'data-count': 'activities' }, hubActivityLabel())),
      h('p', { class: 'muted small' }, 'Drills, cloze, grammar, verbs, listening passages, dictation, shadowing, dialogues, stories, roleplays, placement, can-do & techniques.')),
    h('a', { class: 'card link-card', href: '#/practice-hub/techniques' },
      h('div', { class: 'row-between' }, h('h2', {}, 'Techniques'), h('span', { class: 'chip static', 'data-count': 'techniques' }, '26 techniques')),
      h('p', { class: 'muted small' }, 'How to learn: methods from your YouTube playlists with steps, in-app practice links and video sources.')),
    search, h('div', { class: 'chip-label' }, 'Type'), typeRow, h('div', { class: 'chip-label' }, 'Level'), lvlRow, count, list);

  function chips(row, items, key, countFn) {
    clear(row);
    items.forEach((t) => row.append(h('button', { class: 'chip' + (state[key] === t ? ' on' : ''), 'aria-pressed': state[key] === t, onclick: () => { state[key] = t; paint(); } }, t, countFn ? h('span', { class: 'cnt' }, countFn(t)) : null)));
  }
  function matches(r, ignore) {
    if (ignore !== 'type' && !inType(r, state.type)) return false;
    if (ignore !== 'level' && state.level !== 'All levels') {
      const [lo, hi] = range(r.level);
      const L = ORDER[state.level];
      if (L < lo || L > hi) return false;
    }
    if (state.mex && !/mexic/i.test(r.region + ' ' + r.name)) return false;
    const q = state.q.trim().toLowerCase();
    if (q && !`${r.name} ${r.by} ${r.use} ${r.region} ${r.level} ${r.type} ${r.genre || ''} ${r.viralTag || ''}`.toLowerCase().includes(q)) return false;
    return true;
  }
  function paint() {
    chips(typeRow, TYPES, 'type', (t) => resources.filter((r) => inType(r, t) && matches(r, 'type')).length);
    chips(lvlRow, LEVELS, 'level');
    lvlRow.append(h('button', { class: 'chip' + (state.mex ? ' on' : ''), 'aria-pressed': state.mex, onclick: () => { state.mex = !state.mex; paint(); } }, 'Mexican'));
    const rows = resources.filter((r) => matches(r));
    count.textContent = `${rows.length} of ${resources.length} resources`;
    clear(list);
    if (!rows.length) list.append(h('p', { class: 'muted center' }, 'Nothing matches. Try clearing a filter.'));
    rows.forEach((r) => {
      const lyr = r.lyrics ? renderSongLyrics(r, r.href) : null;
      if (lyr) {
        list.append(h('article', { class: 'card res res-song' },
          h('div', { class: 'res-top' }, h('span', { class: 'badge b-type' }, r.type), isYouTubeChannel(r.href) ? h('span', { class: 'badge b-yt-channel' }, 'YouTube channel') : null, h('span', { class: 'badge b-level' }, r.level)),
          renderSongMetaPills(r),
          h('h3', {}, r.name),
          h('div', { class: 'muted small' }, `${r.by} · ${r.region}`),
          h('p', { class: 'res-use' }, r.use),
          lyr.actionsEl,
              lyr.playerEl,
          lyr.drawerEl
        ));
      } else {
        list.append(h('a', { class: 'card res', href: r.href, target: '_blank', rel: 'noopener noreferrer' },
          h('div', { class: 'res-top' }, h('span', { class: 'badge b-type' }, r.type), isYouTubeChannel(r.href) ? h('span', { class: 'badge b-yt-channel' }, 'YouTube channel') : null, h('span', { class: 'badge b-level' }, r.level)),
          renderSongMetaPills(r),
          h('h3', {}, r.name), h('div', { class: 'muted small' }, `${r.by} · ${r.region}`), h('p', { class: 'res-use' }, r.use),
          h('span', { class: 'res-open' }, 'Open ↗')));
      }
    });
  }
  paint();
  techCount.then((n) => { const c = el.querySelector('[data-count="techniques"]'); if (n != null && c) c.textContent = `${n} techniques`; });
  return el;
}
