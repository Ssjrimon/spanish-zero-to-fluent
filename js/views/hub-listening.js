import { h, clear, icon, ICONS } from '../util.js';
import { speak, stopPlayback, SLOW_RATE } from '../speech.js';
import { loadHubJson, hubHeader, stageLabel, audioBtn } from '../hub-data.js';
import { renderSongMetaPills, renderSongLyrics } from '../lyrics-panel.js';

const TYPE_LABELS = {
  all: 'All types',
  'youtube-channel': 'YouTube channel',
  'youtube-video': 'YouTube video',
  podcast: 'Podcast',
  song: 'Song',
  website: 'Website',
  film: 'Film',
  show: 'Show',
};

export async function render() {
  const data = await loadHubJson('listening');
  const passages = data.passages || [];
  const external = data.external || [];

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Graded listening', `${passages.length} offline recorded passages with transcript toggles, plus ${external.length} curated external listening links.`));

  const state = {
    tab: 'passages',
    passageId: passages[0]?.id || null,
    showEs: true,
    showEn: false,
    slow: false,
    playing: false,
    activeSentence: -1,
    q: '',
    level: 'All',
    type: 'all',
    mexicanOnly: false,
  };

  let playToken = 0;

  const tabBar = h('div', { class: 'seg hub-seg', role: 'tablist' });
  const body = h('div');
  el.append(tabBar, body);

  function stopSeq() {
    playToken++;
    state.playing = false;
    state.activeSentence = -1;
    stopPlayback();
  }

  function paintTabs() {
    clear(tabBar);
    [
      ['passages', `Own passages (${passages.length})`],
      ['external', `External links (${external.length})`],
    ].forEach(([key, lab]) => {
      tabBar.append(h('button', {
        class: 'seg-btn' + (state.tab === key ? ' on' : ''),
        type: 'button',
        role: 'tab',
        'aria-selected': state.tab === key,
        onclick: () => { stopSeq(); state.tab = key; paintTabs(); paint(); },
      }, lab));
    });
  }

  function paintPassages() {
    const picker = h('div', { class: 'chips', role: 'group', 'aria-label': 'Select passage' });
    passages.forEach((p) => {
      picker.append(h('button', {
        class: 'chip' + (state.passageId === p.id ? ' on' : ''),
        type: 'button',
        onclick: () => { stopSeq(); state.passageId = p.id; paint(); },
      }, `${p.level} · ${p.titleEs}`));
    });

    const p = passages.find((x) => x.id === state.passageId) || passages[0];
    if (!p) { body.append(h('div', { class: 'card' }, h('p', {}, 'No passages found.'))); return; }

    const playBtn = h('button', {
      class: 'btn primary',
      type: 'button',
      onclick: async () => {
        if (state.playing) { stopSeq(); paint(); return; }
        const tok = ++playToken;
        state.playing = true;
        paint();
        for (let i = 0; i < p.sentences.length; i++) {
          if (tok !== playToken || !document.body.contains(el)) break;
          state.activeSentence = i;
          highlightLine(i);
          const ok = await speak(p.sentences[i].es, state.slow ? { rate: SLOW_RATE } : {});
          if (!ok || tok !== playToken) break;
        }
        if (tok === playToken) {
          state.playing = false;
          state.activeSentence = -1;
          paint();
        }
      },
    }, state.playing ? 'Stop playback' : 'Play full passage');

    const controls = h('div', { class: 'row-actions' },
      playBtn,
      h('button', { class: 'chip' + (state.slow ? ' on' : ''), type: 'button', onclick: () => { state.slow = !state.slow; paint(); } }, 'Slow 0.75×'),
      h('button', { class: 'chip' + (state.showEs ? ' on' : ''), type: 'button', onclick: () => { state.showEs = !state.showEs; paint(); } }, 'Spanish transcript'),
      h('button', { class: 'chip' + (state.showEn ? ' on' : ''), type: 'button', onclick: () => { state.showEn = !state.showEn; paint(); } }, 'English')
    );

    const linesWrap = h('div', { class: 'hub-lines' });
    p.sentences.forEach((s, idx) => {
      const row = h('div', {
        class: 'hub-line' + (state.activeSentence === idx ? ' active' : ''),
        'data-idx': idx,
        onclick: () => speak(s.es, state.slow ? { rate: SLOW_RATE } : {}),
      },
        h('div', { class: 'hub-line-body' },
          state.showEs ? h('div', { class: 'es' }, s.es) : h('div', { class: 'muted small' }, `Sentence ${idx + 1} (tap to hear)`),
          state.showEn ? h('div', { class: 'muted small' }, s.en) : null
        ),
        icon(ICONS.speaker, 18)
      );
      linesWrap.append(row);
    });

    function highlightLine(idx) {
      linesWrap.querySelectorAll('.hub-line').forEach((node) => {
        node.classList.toggle('active', Number(node.getAttribute('data-idx')) === idx);
      });
    }

    body.append(
      picker,
      h('section', { class: 'card' },
        h('div', { class: 'row-between' },
          h('span', { class: 'kicker' }, `OFFLINE PASSAGE · ${stageLabel(p.stage)}`),
          h('span', { class: 'badge' }, p.level)
        ),
        h('h2', { class: 'es' }, p.titleEs),
        h('p', { class: 'muted small' }, `${p.titleEn} · ${p.sentences.length} sentences`),
        controls,
        linesWrap
      )
    );
  }

  function paintExternal() {
    const levels = ['All', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const types = ['all', 'youtube-channel', 'podcast', 'song', 'youtube-video', 'website', 'film', 'show'];

    const search = h('input', {
      class: 'search',
      type: 'search',
      placeholder: 'Search title, creator, genre, notes…',
      value: state.q,
      'aria-label': 'Search listening links',
      oninput: (e) => { state.q = e.target.value; paintExtList(); },
    });
    const lvlRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by level' });
    const typeRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by type' });
    const countEl = h('p', { class: 'muted small' });
    const listEl = h('div', { class: 'res-list' });

    body.append(
      h('p', { class: 'muted small' }, 'External links require internet access.'),
      search,
      h('div', { class: 'chip-label' }, 'Level'),
      lvlRow,
      h('div', { class: 'chip-label' }, 'Type'),
      typeRow,
      countEl,
      listEl
    );

    function matches(item, ignore) {
      if (ignore !== 'level' && state.level !== 'All' && item.level !== state.level) return false;
      if (ignore !== 'type' && state.type !== 'all' && item.type !== state.type) return false;
      if (state.mexicanOnly && !item.mexican) return false;
      const q = state.q.trim().toLowerCase();
      if (q && !`${item.title} ${item.creator} ${item.why} ${item.level} ${item.type} ${item.genre || ''} ${item.viralTag || ''}`.toLowerCase().includes(q)) return false;
      return true;
    }

    function paintExtList() {
      clear(lvlRow);
      levels.forEach((lv) => {
        const cnt = external.filter((x) => (lv === 'All' || x.level === lv) && matches(x, 'level')).length;
        lvlRow.append(h('button', {
          class: 'chip' + (state.level === lv ? ' on' : ''),
          type: 'button',
          onclick: () => { state.level = lv; paintExtList(); },
        }, lv, h('span', { class: 'cnt' }, cnt)));
      });
      lvlRow.append(h('button', {
        class: 'chip' + (state.mexicanOnly ? ' on' : ''),
        type: 'button',
        onclick: () => { state.mexicanOnly = !state.mexicanOnly; paintExtList(); },
      }, 'Mexican only'));

      clear(typeRow);
      types.forEach((tp) => {
        const cnt = external.filter((x) => (tp === 'all' || x.type === tp) && matches(x, 'type')).length;
        typeRow.append(h('button', {
          class: 'chip' + (state.type === tp ? ' on' : ''),
          type: 'button',
          onclick: () => { state.type = tp; paintExtList(); },
        }, TYPE_LABELS[tp] || tp, h('span', { class: 'cnt' }, cnt)));
      });

      const rows = external.filter((x) => matches(x));
      countEl.textContent = `${rows.length} of ${external.length} links`;
      clear(listEl);
      if (!rows.length) {
        listEl.append(h('div', { class: 'card' }, h('p', { class: 'muted center' }, 'No listening links match.')));
        return;
      }
      rows.forEach((r) => {
        const lyr = r.lyrics ? renderSongLyrics(r, r.url) : null;
        if (lyr) {
          listEl.append(
            h('article', { class: 'card res res-song' },
              h('div', { class: 'res-top' },
                h('span', { class: 'badge b-level' }, r.level),
                h('span', { class: 'badge b-type' }, TYPE_LABELS[r.type] || r.type),
                r.mexican ? h('span', { class: 'badge' }, 'MX') : null
              ),
              renderSongMetaPills(r),
              h('h3', {}, r.title),
              h('div', { class: 'muted small' }, r.creator),
              h('p', { class: 'res-use' }, r.why),
              lyr.actionsEl,
              lyr.playerEl,
              lyr.drawerEl
            )
          );
        } else {
          listEl.append(
            h('a', { class: 'card res', href: r.url, target: '_blank', rel: 'noopener noreferrer' },
              h('div', { class: 'res-top' },
                h('span', { class: 'badge b-level' }, r.level),
                h('span', { class: 'badge b-type' }, TYPE_LABELS[r.type] || r.type),
                r.mexican ? h('span', { class: 'badge' }, 'MX') : null
              ),
              renderSongMetaPills(r),
              h('h3', {}, r.title),
              h('div', { class: 'muted small' }, r.creator),
              h('p', { class: 'res-use' }, r.why),
              h('span', { class: 'res-open' }, 'Open ↗')
            )
          );
        }
      });
    }

    paintExtList();
  }

  function paint() {
    clear(body);
    if (state.tab === 'passages') paintPassages();
    else paintExternal();
  }

  paintTabs();
  paint();
  return el;
}
