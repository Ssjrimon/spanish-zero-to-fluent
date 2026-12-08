import { h, toast, icon, ICONS, today } from '../util.js';
import * as S from '../store.js';
import { pickVoice, speak, ttsSupported, srSupported } from '../speech.js';
import { installPrompt, isStandalone } from '../install.js';
import { applyTheme } from '../theme.js';
import { checkForUpdate, APP_VERSION } from '../pwa.js';

export function render() {
  const set = S.settings();
  const el = h('div', { class: 'view settings' }, h('h1', {}, 'Settings'));
  const seg = (key, options, after) => h('div', { class: 'seg', role: 'group' }, options.map(([v, l]) => h('button', {
    class: 'seg-btn' + (set[key] === v ? ' on' : ''), 'aria-pressed': set[key] === v,
    onclick: (e) => { S.update((s) => (s.settings[key] = v)); after?.(); e.currentTarget.parentNode.querySelectorAll('.seg-btn').forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true'); },
  }, l)));
  const row = (label, control, hint) => h('div', { class: 'srow' }, h('div', { class: 'slabel' }, h('b', {}, label), hint ? h('small', { class: 'muted' }, hint) : null), control);

  const voice = pickVoice();
  el.append(
    h('section', { class: 'card' }, h('h2', {}, 'Appearance & audio'),
      row('Theme', seg('theme', [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']], applyTheme)),
      row('Speech speed', seg('speed', [['normal', 'Normal'], ['slow', 'Slow (0.7×)']]), 'Used for tap-to-hear'),
      h('div', { class: 'srow' }, h('div', { class: 'slabel' }, h('b', {}, 'Voice'), h('small', { class: 'muted' }, !ttsSupported ? 'Speech synthesis unavailable in this browser.' : voice ? `${voice.name} (${voice.lang})` : 'No Spanish voice found; using the default with es-MX.')),
        h('button', { class: 'btn small', onclick: () => speak('Hola, me llamo Simon. Mucho gusto.') }, icon(ICONS.speaker, 18), ' Test')),
      h('p', { class: 'muted small' }, `Speech recognition: ${srSupported ? 'available (es-MX)' : 'not available; speaking uses self-rating'}.`)),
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
