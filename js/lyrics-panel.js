// Shared Music & Lyrics UI: genre/viral pills, expandable Lyrics & Vocab drawer, and tap-to-highlight word inspector.
import { h, clear, icon, ICONS } from './util.js';
import { speak } from './speech.js';
import { lookupWord, TENSE_META, fold } from './word-lookup.js';

const WORD_RE = /([\p{L}\p{N}]+(?:['’][\p{L}\p{N}]*)?)/gu;

const PASTE_KEY = 'szf:pastedLyrics:v1';

/** YouTube video id from watch / youtu.be / shorts / embed / music.youtube.com URLs, else null. */
export function youtubeVideoId(url) {
  if (!url) return null;
  try {
    const u = new URL(url, location.href);
    const host = u.hostname.replace(/^(www\.|m\.)/, '');
    let id = null;
    if (host === 'youtu.be') id = u.pathname.split('/').filter(Boolean)[0];
    else if (host === 'youtube.com' || host === 'music.youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else {
        const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
        if (m) id = m[1];
      }
    }
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

function readPasted() {
  try { return JSON.parse(localStorage.getItem(PASTE_KEY) || '{}') || {}; } catch { return {}; }
}
function writePasted(id, text) {
  const all = readPasted();
  if (text) all[id] = text; else delete all[id];
  try { localStorage.setItem(PASTE_KEY, JSON.stringify(all)); } catch { /* private mode / quota */ }
}

// Only one inline player is open at a time across Library and Listening.
let closeActivePlayer = null;
export function closeInlinePlayer() {
  if (closeActivePlayer) closeActivePlayer();
}

/** Render genre pill and optional viralTag pill for a song card. */
export function renderSongMetaPills(item) {
  if (!item.genre && !item.viralTag) return null;
  return h('div', { class: 'song-meta-pills' },
    item.genre ? h('span', { class: 'badge b-genre' }, item.genre) : null,
    item.viralTag ? h('span', { class: 'badge b-viral' }, item.viralTag) : null
  );
}

function smallHearBtn(text, ariaLabel) {
  return h('button', {
    class: 'lyr-hear',
    type: 'button',
    'aria-label': ariaLabel || `Hear ${text}`,
    title: 'Hear pronunciation',
    onclick: (e) => { e.stopPropagation(); speak(text); },
  }, icon(ICONS.speaker, 16), h('span', {}, 'Hear'));
}

function renderVerbBlock(verbInfo, tappedWord) {
  const { verb, matchedForms, persons } = verbInfo;
  const tappedFold = fold(tappedWord);
  const initialTense = (matchedForms.find((m) => m.person !== 'infinitive' && m.person !== 'gerund' && m.person !== 'participle')?.tense) || 'present';
  let activeTense = initialTense;

  const wrap = h('div', { class: 'lyr-insp-section lyr-verb-block' });
  const tenseRow = h('div', { class: 'lyr-tense-chips', role: 'tablist', 'aria-label': 'Verb tense' });
  const formsGrid = h('div', { class: 'lyr-conj-grid' });

  function paintForms() {
    clear(tenseRow);
    TENSE_META.forEach((t) => {
      if (t.key === 'imperative' && !verb.imperative) return;
      tenseRow.append(h('button', {
        class: 'lyr-tense-chip' + (activeTense === t.key ? ' on' : ''),
        type: 'button',
        role: 'tab',
        'aria-selected': activeTense === t.key,
        onclick: () => { activeTense = t.key; paintForms(); },
      }, t.label));
    });

    clear(formsGrid);
    let pairs = [];
    if (activeTense === 'imperative') {
      pairs = Object.entries(verb.imperative || {}).map(([p, f]) => [p, f]);
    } else if (activeTense === 'subjPresent') {
      pairs = (verb.subjunctive?.present || []).map((f, i) => [persons[i] || '', f]);
    } else {
      pairs = (verb.indicative?.[activeTense] || []).map((f, i) => [persons[i] || '', f]);
    }

    pairs.forEach(([person, form]) => {
      const isMatch = fold(form) === tappedFold;
      formsGrid.append(h('button', {
        class: 'lyr-conj-cell' + (isMatch ? ' match' : ''),
        type: 'button',
        onclick: () => speak(form),
        title: `Hear ${form}`,
      },
        h('span', { class: 'lyr-conj-person' }, person),
        h('span', { class: 'lyr-conj-form' }, form)
      ));
    });
  }

  const matchedTags = matchedForms
    .filter((m) => m.tenseLabel)
    .slice(0, 3)
    .map((m) => {
      const txt = (m.person === 'infinitive' || m.person === 'gerund' || m.person === 'participle')
        ? m.tenseLabel
        : `${m.tenseLabel} · ${m.person}`;
      return h('span', { class: 'badge lyr-tag' }, txt);
    });

  wrap.append(
    h('div', { class: 'lyr-insp-kicker' }, 'Verb forms'),
    h('div', { class: 'lyr-verb-head' },
      h('div', { class: 'lyr-verb-title' },
        h('b', { class: 'es' }, verb.infinitive),
        ' — ',
        h('span', { class: 'muted' }, verb.en),
        ' ',
        h('span', { class: 'badge lyr-tag' }, verb.regular ? 'Regular' : 'Irregular'),
        verb.rank ? h('span', { class: 'badge lyr-tag' }, `#${verb.rank}`) : null
      ),
      h('a', { class: 'lyr-verb-link', href: `#/practice-hub/verbs/${verb.id}` }, 'Full table →')
    ),
    matchedTags.length ? h('div', { class: 'lyr-tag-row' }, matchedTags) : null,
    h('div', { class: 'lyr-nonfinite' },
      verb.gerund ? h('button', { class: 'lyr-nf-btn', type: 'button', onclick: () => speak(verb.gerund) },
        h('span', { class: 'muted small' }, 'Gerund'), ' ', h('b', {}, verb.gerund)
      ) : null,
      verb.participle ? h('button', { class: 'lyr-nf-btn', type: 'button', onclick: () => speak(verb.participle) },
        h('span', { class: 'muted small' }, 'Participle'), ' ', h('b', {}, verb.participle)
      ) : null
    ),
    tenseRow,
    formsGrid
  );

  paintForms();
  return wrap;
}

function renderInspector(info, onClose) {
  const panel = h('div', { class: 'lyr-inspector', role: 'region', 'aria-label': `Word details for ${info.word}` });

  panel.append(
    h('div', { class: 'lyr-insp-head' },
      h('div', { class: 'lyr-insp-title' },
        h('b', { class: 'lyr-insp-word' }, info.word),
        info.noteBadge ? h('span', { class: 'badge b-decomp' }, info.noteBadge.parts) : null
      ),
      h('div', { class: 'lyr-insp-actions' },
        smallHearBtn(info.word, `Hear ${info.word}`),
        h('button', {
          class: 'lyr-close',
          type: 'button',
          'aria-label': 'Close word details',
          onclick: onClose,
        }, '×')
      )
    )
  );

  if (info.noteBadge && info.noteBadge.label && info.noteBadge.label !== info.noteBadge.parts) {
    panel.append(h('div', { class: 'lyr-insp-note muted small' }, info.noteBadge.label));
  }

  // Meanings section
  if (info.vocabHits.length || info.dictHits.length || info.slangHits.length) {
    const meanings = h('div', { class: 'lyr-insp-section' },
      h('div', { class: 'lyr-insp-kicker' }, 'Meanings')
    );

    info.vocabHits.forEach((v) => {
      meanings.append(h('div', { class: 'lyr-meaning-row' },
        h('div', { class: 'lyr-meaning-top' },
          h('span', { class: 'badge b-song-vocab' }, 'Song vocab'),
          h('b', {}, v.es)
        ),
        h('div', { class: 'lyr-meaning-en' }, v.en),
        v.note ? h('div', { class: 'muted small' }, v.note) : null
      ));
    });

    info.dictHits.forEach((d) => {
      const posName = info.posLegend[d.pos] || d.pos || '';
      meanings.append(h('div', { class: 'lyr-meaning-row' },
        h('div', { class: 'lyr-meaning-top' },
          posName ? h('span', { class: 'badge lyr-tag' }, posName) : null,
          d.gender ? h('span', { class: 'badge lyr-tag' }, d.gender === 'm' ? 'masc.' : 'fem.') : null,
          d.freqRank ? h('span', { class: 'badge lyr-tag' }, `#${d.freqRank}`) : null,
          d.lemma && fold(d.lemma) !== fold(d.word) ? h('span', { class: 'muted small' }, `from ${d.lemma}`) : null
        ),
        h('div', { class: 'lyr-meaning-en' }, d.en),
        d.note ? h('div', { class: 'muted small' }, d.note) : null,
        d.example?.es ? h('div', { class: 'lyr-meaning-ex muted small' }, `“${d.example.es}” — ${d.example.en}`) : null
      ));
    });

    info.slangHits.forEach((s) => {
      meanings.append(h('div', { class: 'lyr-meaning-row' },
        h('div', { class: 'lyr-meaning-top' },
          h('span', { class: 'badge b-slang' }, 'Slang / Regional'),
          h('b', {}, s.es)
        ),
        h('div', { class: 'lyr-meaning-en' }, s.en),
        s.note ? h('div', { class: 'muted small' }, s.note) : null
      ));
    });

    panel.append(meanings);
  }

  // Other forms: Verb conjugations
  if (info.verbInfo) {
    panel.append(renderVerbBlock(info.verbInfo, info.word));
  }

  // Other forms: Related dictionary lemma forms
  if (info.relatedForms.length) {
    const rel = h('div', { class: 'lyr-insp-section' },
      h('div', { class: 'lyr-insp-kicker' }, 'Other forms'),
      h('div', { class: 'lyr-rel-list' },
        info.relatedForms.map((f) => h('button', {
          class: 'lyr-rel-chip',
          type: 'button',
          onclick: () => speak(f.word),
          title: `Hear ${f.word}`,
        }, h('b', {}, f.word), h('span', { class: 'muted small' }, f.en)))
      )
    );
    panel.append(rel);
  }

  if (!info.hasAnyMatch) {
    panel.append(h('p', { class: 'muted small lyr-fallback' },
      `No offline dictionary entry for “${info.word}”. Tap Hear to listen or open Full lyrics below.`
    ));
  }

  return panel;
}

function tokenizeLine(esText, onWordClick) {
  const frag = document.createDocumentFragment();
  let last = 0;
  WORD_RE.lastIndex = 0;
  let m;
  while ((m = WORD_RE.exec(esText)) !== null) {
    if (m.index > last) frag.append(document.createTextNode(esText.slice(last, m.index)));
    const tok = m[1];
    const btn = h('button', {
      class: 'lyr-word',
      type: 'button',
      'aria-pressed': 'false',
      onclick: (e) => { e.stopPropagation(); onWordClick(tok, btn); },
    }, tok);
    frag.append(btn);
    last = m.index + m[0].length;
  }
  if (last < esText.length) frag.append(document.createTextNode(esText.slice(last)));
  return frag;
}

/**
 * Render the action bar (Open link + expandable Lyrics & Vocab toggle) and drawer for a song card.
 * Returns { actionsEl, drawerEl }.
 */
export function renderSongLyrics(item, openUrl) {
  const lyr = item.lyrics;
  if (!lyr) return null;

  let expanded = false;
  let activeBtn = null;
  let activeSlot = null;
  let lookupSeq = 0;

  const drawer = h('div', { class: 'lyr-drawer', hidden: true });
  const toggleBtn = h('button', {
    class: 'btn ghost lyr-toggle',
    type: 'button',
    'aria-expanded': 'false',
    onclick: () => setExpanded(!expanded),
  }, 'Lyrics & Vocab');

  const videoId = youtubeVideoId(openUrl);
  const playerEl = h('div', { class: 'yt-inline', hidden: true });

  function setExpanded(on) {
    expanded = on;
    toggleBtn.setAttribute('aria-expanded', String(expanded));
    toggleBtn.classList.toggle('on', expanded);
    drawer.hidden = !expanded;
    if (expanded && !drawer.childNodes.length) buildDrawer();
  }

  function closePlayer() {
    clear(playerEl);
    playerEl.hidden = true;
    if (playBtn) { playBtn.classList.remove('on'); playBtn.setAttribute('aria-expanded', 'false'); playBtn.textContent = 'Play'; }
    if (closeActivePlayer === closePlayer) closeActivePlayer = null;
  }

  function openPlayer() {
    if (closeActivePlayer && closeActivePlayer !== closePlayer) closeActivePlayer();
    clear(playerEl);
    const title = item.name || item.title || 'song';
    playerEl.append(
      h('div', { class: 'yt-inline-bar' },
        h('span', { class: 'yt-inline-title' }, `Playing: ${title}`),
        h('button', { class: 'btn small ghost yt-close', type: 'button', onclick: closePlayer }, 'Close')
      ),
      h('div', { class: 'yt-frame' },
        h('iframe', {
          src: `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1&autoplay=1`,
          title: `YouTube player: ${title}`,
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          allowfullscreen: true,
          referrerpolicy: 'strict-origin-when-cross-origin',
          loading: 'lazy',
        })
      ),
      h('p', { class: 'muted small yt-note' }, 'If the video will not play here, the uploader may block embedding. Use “Open on YouTube” instead.')
    );
    playerEl.hidden = false;
    playBtn.classList.add('on');
    playBtn.setAttribute('aria-expanded', 'true');
    playBtn.textContent = 'Hide player';
    closeActivePlayer = closePlayer;
    setExpanded(true);
  }

  let playBtn = null;
  let actionsEl;
  if (videoId) {
    playBtn = h('button', {
      class: 'btn small primary yt-play',
      type: 'button',
      'aria-expanded': 'false',
      onclick: () => { if (playerEl.hidden) openPlayer(); else closePlayer(); },
    }, 'Play');
    actionsEl = h('div', { class: 'res-actions' },
      h('div', { class: 'res-actions-main' },
        playBtn,
        h('a', { class: 'res-open', href: openUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Open on YouTube ↗')
      ),
      toggleBtn
    );
  } else {
    actionsEl = h('div', { class: 'res-actions' },
      h('a', { class: 'res-open', href: openUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Open ↗'),
      toggleBtn
    );
  }

  function closeInspector() {
    if (activeBtn) {
      activeBtn.classList.remove('on');
      activeBtn.setAttribute('aria-pressed', 'false');
      activeBtn = null;
    }
    if (activeSlot) {
      clear(activeSlot);
      activeSlot.hidden = true;
      activeSlot = null;
    }
  }

  async function handleWord(tok, btn, slot) {
    if (activeBtn === btn) {
      closeInspector();
      return;
    }
    closeInspector();
    activeBtn = btn;
    activeSlot = slot;
    btn.classList.add('on');
    btn.setAttribute('aria-pressed', 'true');
    slot.hidden = false;
    clear(slot);
    slot.append(h('div', { class: 'lyr-inspector lyr-loading muted small' }, `Looking up “${tok}”…`));

    const seq = ++lookupSeq;
    const info = await lookupWord(tok, lyr.vocab || []);
    if (seq !== lookupSeq || activeBtn !== btn) return;
    clear(slot);
    slot.append(renderInspector(info, closeInspector));
  }

  // Local-only pasted lyrics (saved on this device, never committed).
  function buildPasteSection() {
    const sec = h('div', { class: 'lyr-block lyr-paste' });
    // Key by YouTube video id when there is one, so the same song shares its pasted lyrics in Library and Listening.
    const vid = youtubeVideoId(openUrl);
    const songId = vid ? 'yt:' + vid : String(item.id || item.name || item.title || openUrl);
    let editing = false;

    function lineEl(text) {
      const slot = h('div', { class: 'lyr-insp-slot', hidden: true });
      const esEl = h('div', { class: 'lyr-es' });
      esEl.append(tokenizeLine(text, (tok, btn) => handleWord(tok, btn, slot)));
      return h('div', { class: 'lyr-line lyr-paste-line' }, esEl, slot);
    }

    function paintEditor(initial) {
      clear(sec);
      const ta = h('textarea', {
        class: 'input lyr-paste-input',
        rows: 7,
        placeholder: 'Paste the Spanish lyrics here, one line per line…',
        'aria-label': 'Paste lyrics to study',
        spellcheck: false,
      });
      ta.value = initial || '';
      sec.append(
        h('div', { class: 'lyr-block-head' }, h('span', { class: 'kicker' }, 'Paste lyrics to study')),
        h('p', { class: 'muted small' }, 'Saved only on this device. Tap any word afterwards to see meanings and forms.'),
        ta,
        h('div', { class: 'row-actions lyr-paste-actions' },
          h('button', { class: 'btn small primary', type: 'button', onclick: () => {
            const v = ta.value.replace(/\r/g, '').trim();
            writePasted(songId, v);
            editing = false;
            paint();
          } }, 'Save lyrics'),
          initial ? h('button', { class: 'btn small ghost', type: 'button', onclick: () => { editing = false; paint(); } }, 'Cancel') : null
        )
      );
      ta.focus();
    }

    function paint() {
      const saved = readPasted()[songId] || '';
      if (editing || !saved) { paintEditor(saved); return; }
      clear(sec);
      const lines = h('div', { class: 'lyr-paste-lines' });
      saved.split('\n').forEach((ln) => {
        if (ln.trim()) lines.append(lineEl(ln));
        else lines.append(h('div', { class: 'lyr-paste-gap', 'aria-hidden': 'true' }));
      });
      sec.append(
        h('div', { class: 'lyr-block-head' },
          h('span', { class: 'kicker' }, 'Your pasted lyrics'),
          h('span', { class: 'muted small' }, 'Tap any word to inspect')
        ),
        lines,
        h('div', { class: 'row-actions lyr-paste-actions' },
          h('button', { class: 'btn small', type: 'button', onclick: () => { closeInspector(); editing = true; paint(); } }, 'Edit'),
          h('button', { class: 'btn small ghost', type: 'button', onclick: () => { closeInspector(); writePasted(songId, ''); editing = false; paint(); } }, 'Clear')
        )
      );
    }
    paint();
    return sec;
  }

  function buildDrawer() {
    const excerpt = lyr.excerpt || [];
    const vocab = lyr.vocab || [];

    if (excerpt.length) {
      const exSection = h('div', { class: 'lyr-block' },
        h('div', { class: 'lyr-block-head' },
          h('span', { class: 'kicker' }, 'Lyrics excerpt'),
          h('span', { class: 'muted small' }, 'Tap any word to inspect')
        )
      );

      excerpt.forEach((line) => {
        const slot = h('div', { class: 'lyr-insp-slot', hidden: true });
        const esEl = h('div', { class: 'lyr-es' });
        esEl.append(tokenizeLine(line.es, (tok, btn) => handleWord(tok, btn, slot)));

        const lineEl = h('div', { class: 'lyr-line' },
          h('div', { class: 'lyr-line-top' },
            esEl,
            smallHearBtn(line.es, `Hear line: ${line.es}`)
          ),
          line.en ? h('div', { class: 'lyr-en muted small' }, line.en) : null,
          slot
        );
        exSection.append(lineEl);
      });

      drawer.append(exSection);
    } else {
      drawer.append(h('div', { class: 'lyr-block lyr-empty' },
        h('div', { class: 'lyr-block-head' }, h('span', { class: 'kicker' }, 'Lyrics excerpt')),
        h('p', { class: 'muted small lyr-empty-note' }, lyr.lyricsUrl
          ? (vocab.length
            ? 'No excerpt saved yet. Open Full lyrics on Genius below, or check the title vocab.'
            : 'No excerpt saved yet. Open Full lyrics on Genius below.')
          : (vocab.length ? 'No excerpt saved yet. Check the title vocab below.' : 'No excerpt saved yet.'))
      ));
    }

    if (vocab.length) {
      const vSection = h('div', { class: 'lyr-block' },
        h('div', { class: 'kicker' }, 'Vocab & Slang')
      );
      const vList = h('div', { class: 'lyr-vocab-list' });
      vocab.forEach((v) => {
        vList.append(h('div', { class: 'lyr-vocab-row' },
          h('div', { class: 'lyr-vocab-text' },
            h('div', { class: 'lyr-vocab-es' }, v.es),
            h('div', { class: 'lyr-vocab-en' }, v.en),
            v.note ? h('div', { class: 'muted small' }, v.note) : null
          ),
          smallHearBtn(v.es, `Hear ${v.es}`)
        ));
      });
      vSection.append(vList);
      drawer.append(vSection);
    }

    drawer.append(buildPasteSection());

    if (lyr.lyricsUrl) {
      drawer.append(h('div', { class: 'lyr-footer' },
        h('a', {
          class: 'btn ghost lyr-full-link',
          href: lyr.lyricsUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
        }, 'Full lyrics ↗')
      ));
    }
  }

  return { actionsEl, playerEl, drawerEl: drawer };
}
