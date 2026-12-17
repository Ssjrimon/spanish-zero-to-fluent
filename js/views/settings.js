import { h, toast, icon, ICONS, today } from '../util.js';
import * as S from '../store.js';
import { speak, srSupported } from '../speech.js';
import { TEST_PHRASE } from '../text.js';
import { progressBar } from '../util.js';
import * as OFF from '../offline.js';
import { installPrompt, isStandalone } from '../install.js';
import { THEMES, currentTheme, setTheme } from '../theme.js';
import { checkForUpdate, APP_VERSION } from '../pwa.js';

export function render() {
  const set = S.settings();
  let refreshOffline = null;
  const el = h('div', { class: 'view settings' }, h('h1', {}, 'Settings'));
  const seg = (key, options, after) => h('div', { class: 'seg', role: 'group' }, options.map(([v, l]) => h('button', {
    class: 'seg-btn' + (set[key] === v ? ' on' : ''), 'aria-pressed': set[key] === v,
    onclick: (e) => { S.update((s) => (s.settings[key] = v)); after?.(); e.currentTarget.parentNode.querySelectorAll('.seg-btn').forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true'); },
  }, l)));
  const row = (label, control, hint) => h('div', { class: 'srow' }, h('div', { class: 'slabel' }, h('b', {}, label), hint ? h('small', { class: 'muted' }, hint) : null), control);

  el.append(
    themeCard(),
    h('section', { class: 'card' }, h('h2', {}, 'Audio'),
      row('Speech speed', seg('speed', [['normal', 'Normal'], ['slow', 'Slow (0.75×)']]), 'Used for tap-to-hear'),
      voiceRow(),
      h('p', { class: 'muted small' }, `Speech recognition: ${srSupported ? 'available (es-MX)' : 'not available; speaking uses self-rating'}.`)),
    offlineCard(),
    h('section', { class: 'card' }, h('h2', {}, 'Learning'),
      row('Flashcard direction', seg('direction', [['es-en', 'Spanish → English'], ['en-es', 'English → Spanish']])),
      row('New cards per day', numSeg(), 'Limits how many new cards enter reviews daily'),
      row('Exercise style', seg('exStyle', [['type', 'Type answers'], ['choice', 'Tap choices']]), 'Choices are always available per question'),
      row('Unlock all units', h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: set.unlockAll, onchange: (e) => { S.update((s) => (s.settings.unlockAll = e.target.checked)); toast(e.target.checked ? 'Everything unlocked' : 'Sequential unlocking restored'); } }), h('span', { class: 'slider' })), 'Skip the sequential locks')),
    h('section', { class: 'card' }, h('h2', {}, 'Your progress data'),
      h('p', { class: 'muted small' }, 'Everything is stored only on this device. Export a backup before clearing browser data or switching phones.'),
      h('div', { class: 'row-actions' },
        h('button', { class: 'btn', onclick: doExport }, '⬇️ Export'),
        h('label', { class: 'btn' }, '⬆️ Import', h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: doImport })),
        h('button', { class: 'btn bad', onclick: doReset }, '🗑️ Reset'))),
    h('section', { class: 'card' }, h('h2', {}, 'About'),
      h('p', { class: 'muted small' }, `Version ${APP_VERSION}. Works offline once loaded.${isStandalone() ? ' (Running as an installed app.)' : ''}`),
      h('div', { class: 'row-actions' },
        h('a', { class: 'btn', href: '#/about' }, 'Course guide'),
        h('button', { class: 'btn', onclick: async () => toast(await checkForUpdate()) }, 'Check for updates'),
        installPrompt() ? h('button', { class: 'btn primary', onclick: installPrompt() }, 'Install app') : null)));

  function themeCard() {
    const groups = [['Black Ops', 'Cold War classified files'], ['OBSIDIAN', 'The looks from the OBSIDIAN app'], ['Original', 'The first look of this app']];
    const cards = [];
    const mark = () => { const cur = currentTheme(); cards.forEach((b) => { const on = b.dataset.id === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); };
    const swatch = (t) => {
      const [bg, card, accent, stamp] = t.sw;
      const b = h('button', { class: 'tsw', type: 'button', 'data-id': t.id, 'aria-pressed': 'false', onclick: () => { setTheme(t.id); mark(); } },
        h('span', { class: 'tsw-prev', 'data-tp': t.id, 'aria-hidden': 'true', style: '--p-bg:' + bg + ';--p-card:' + card + ';--p-acc:' + accent + ';--p-stamp:' + stamp },
          h('span', { class: 'tsw-h' }), h('span', { class: 'tsw-card' }, h('i', {}), h('i', {}), h('b', {}), h('em', {}, t.group === 'Black Ops' ? 'TOP SECRET' : ''))),
        h('span', { class: 'tsw-name' }, h('b', {}, t.code === 'OBS' || t.code === 'ORIG' ? t.name : t.code), t.code === 'OBS' || t.code === 'ORIG' ? null : h('small', {}, t.name)));
      cards.push(b);
      return b;
    };
    const sec = h('section', { class: 'card theme-card' }, h('h2', {}, 'Theme'),
      h('p', { class: 'muted small' }, 'Tap a look to switch now. The round button at the top of every screen cycles through them.'),
      groups.map(([g, note]) => [h('div', { class: 'chip-label tsw-group' }, g, h('span', {}, ' · ' + note)), h('div', { class: 'tsw-grid' }, THEMES.filter((t) => t.group === g).map(swatch))]));
    document.addEventListener('themechange', mark);
    mark();
    return sec;
  }

  function voiceRow() {
    const opt = (v, label, preview) => h('label', { class: 'radio' },
      h('input', { type: 'radio', name: 'voice', value: v, checked: (set.voice || 'dalia') === v, onchange: () => { S.update((s) => (s.settings.voice = v)); refreshOffline?.(); } }),
      h('span', {}, label),
      preview ? h('button', { class: 'btn small ghost', type: 'button', 'aria-label': `Preview ${label}`, onclick: (e) => { e.preventDefault(); speak(TEST_PHRASE, { voice: v }); } }, icon(ICONS.speaker, 18)) : null);
    return h('fieldset', { class: 'voice-set' }, h('legend', {}, h('b', {}, 'Voice'), h('small', { class: 'muted' }, ' Recorded voices (Mexican Spanish)')),
      opt('dalia', 'Dalia (woman)', true), opt('jorge', 'Jorge (man)', true), opt('alt', 'Alternate (switches on every play)', false),
      h('p', { class: 'muted small' }, 'If an audio file is missing or unavailable offline, the phone’s own voice is used instead.'));
  }
  function offlineCard() {
    const info = { manifest: null, sizes: null };
    let mode = 'current';
    let ctrl = null;
    const status = h('p', { class: 'muted small', 'aria-live': 'polite' }, 'Checking…');
    const est = h('p', { class: 'small' });
    const bar = h('div', { hidden: true });
    const dl = h('button', { class: 'btn primary', onclick: start }, '⬇️ Download audio');
    const cancel = h('button', { class: 'btn', hidden: true, onclick: () => ctrl?.abort() }, 'Cancel');
    const del = h('button', { class: 'btn bad', onclick: async () => { if (!confirm('Delete the downloaded audio from this device? You can download it again later.')) return; await OFF.clearAudio(); toast('Downloaded audio deleted'); refresh(); } }, '🗑️ Delete downloaded audio');
    const radios = h('div', { class: 'seg-col' });
    const modes = [['current', 'Current voice'], ['both', 'Both voices'], ['accents', 'Both voices + accents']];
    modes.forEach(([v, l]) => radios.append(h('label', { class: 'radio' }, h('input', { type: 'radio', name: 'dlmode', value: v, checked: v === mode, onchange: () => { mode = v; refresh(); } }), h('span', {}, l))));
    async function refresh() {
      const c = await OFF.cachedInfo();
      status.textContent = c.files ? `${c.files} audio files are saved on this device for offline use.` : 'No audio downloaded yet. Clips you play are saved automatically; this saves everything in advance.';
      del.disabled = !c.files;
      if (!info.manifest) { est.textContent = 'The audio list is not available (offline, or audio has not been generated yet).'; dl.disabled = true; return; }
      const p = OFF.plan(info, mode, S.settings().voice || 'dalia');
      est.textContent = `${p.urls.length} files · ${p.bytes == null ? 'size unknown' : '≈ ' + (p.bytes / 1e6).toFixed(1) + ' MB'}`;
      dl.disabled = !!ctrl || !p.urls.length;
    }
    refreshOffline = refresh;
    async function start() {
      const p = OFF.plan(info, mode, S.settings().voice || 'dalia');
      ctrl = new AbortController();
      dl.disabled = true; cancel.hidden = false; bar.hidden = false;
      const paint = (st) => { bar.replaceChildren(progressBar(st.done, st.total, 'Download progress'), h('small', { class: 'muted' }, `${st.done} / ${st.total}${st.failed ? ` · ${st.failed} failed` : ''}`)); };
      paint({ done: 0, total: p.urls.length, failed: 0 });
      const r = await OFF.download(p.urls, { signal: ctrl.signal, onProgress: paint });
      ctrl = null; cancel.hidden = true;
      toast(r.cancelled ? 'Download cancelled (what was saved is kept)' : r.quota ? 'Storage is full: some audio was not saved' : r.failed ? `${r.failed} files could not be downloaded; try again` : 'Audio saved for offline use ✓', 4000);
      bar.hidden = true;
      refresh();
    }
    if (!OFF.cacheSupported) return h('section', { class: 'card' }, h('h2', {}, 'Offline audio'), h('p', { class: 'muted small' }, 'Offline storage is not available in this browser.'));
    OFF.loadAudioInfo().then((i) => { Object.assign(info, i); refresh(); });
    refresh();
    return h('section', { class: 'card' }, h('h2', {}, 'Offline audio'),
      h('p', { class: 'muted small' }, 'Voice clips you play are kept for offline use automatically. Download them all in advance on Wi-Fi:'),
      radios, est, h('div', { class: 'row-actions' }, dl, cancel), bar, status, del);
  }
  function numSeg() {
    return h('div', { class: 'seg' }, [5, 10, 20, 40].map((n) => h('button', { class: 'seg-btn' + (set.newPerDay === n ? ' on' : ''), onclick: (e) => { S.update((s) => (s.settings.newPerDay = n)); e.currentTarget.parentNode.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('on')); e.currentTarget.classList.add('on'); } }, String(n))));
  }
  function doExport() {
    const blob = new Blob([S.exportJSON()], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `spanish-progress-${today()}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Progress exported');
  }
  async function doImport(e) {
    const f = e.target.files[0];
    if (!f) return;
    try {
      if (!confirm('Importing replaces your current progress on this device. Continue?')) return;
      S.importJSON(await f.text());
      applyTheme();
      toast('Progress imported ✓');
      location.hash = '#/';
    } catch (err) { toast('Import failed: ' + err.message, 4500); }
    e.target.value = '';
  }
  function doReset() {
    if (confirm('Reset ALL progress, review cards and streak? This cannot be undone (export a backup first).') && confirm('Really reset everything?')) {
      S.reset(); applyTheme(); toast('Progress reset'); location.hash = '#/';
    }
  }
  return el;
}
