import { h, icon, ICONS, clear, toast } from './util.js';
import { loadData } from './data.js';
import { route, resolve } from './router.js';
import { stopAll } from './speech.js';
import { applyTheme, cycleTheme } from './theme.js';
import { registerSW, applyUpdate } from './pwa.js';
import './store.js';
import './install.js';

applyTheme();

// Per-theme header strips (A status line, D tape deck, F grid readout, MIX ops line): the left label follows the page.
const PAGE_LABELS = [
  [/^\/$/, null],
  [/^\/decks\/.+/, 'PB'],
  [/^\/(glossary|decks|library)/, 'LEXICON'],
  [/^\/(cards|review)/, 'PB'],
  [/^\/speak/, 'VOICE'],
  [/^\/accents/, 'SIGNALS'],
  [/^\/practice-hub\/techniques/, 'TECHNIQUES'],
  [/^\/practice-hub/, 'PRACTICE'],
  [/^\/(course|unit|practice|check)/, 'COURSE'],
  [/^\/(settings|about)/, 'SETTINGS'],
];
function paintDeco(path) {
  const hit = PAGE_LABELS.find(([re]) => re.test(path));
  const lab = hit ? hit[1] : 'FILE';
  const deco = document.getElementById('theme-deco');
  if (!deco) return;
  deco.classList.toggle('on-home', lab === null);
  const f = { LEXICON: 'RECON MAP // LEXICON', PB: 'RECON MAP // PB-07', VOICE: 'SECTOR ESP-01 // VOICE', SIGNALS: 'SECTOR ESP-01 // SIGNALS', TECHNIQUES: 'SECTOR ESP-01 // TECHNIQUES', PRACTICE: 'SECTOR ESP-01 // PRACTICE', COURSE: 'SECTOR ESP-01 // COURSE', SETTINGS: 'SECTOR ESP-01 // SETTINGS', FILE: 'SECTOR ESP-01' };
  const m = { LEXICON: 'INTEL INDEX // LEXICON', PB: 'PHRASEBOOK // PB-07', VOICE: 'OPS BOARD // VOICE', SIGNALS: 'OPS BOARD // SIGNALS', TECHNIQUES: 'OPS BOARD // TECHNIQUES', PRACTICE: 'OPS BOARD // PRACTICE', COURSE: 'OPS BOARD // COURSE', SETTINGS: 'OPS BOARD // SETTINGS', FILE: 'OPS BOARD // ESP-01' };
  const d = { LEXICON: 'LEXICON LOG', PB: 'PB-07', VOICE: 'VOICE LOG', SIGNALS: 'SIGNALS', TECHNIQUES: 'TECHNIQUES LOG', PRACTICE: 'PRACTICE LOG', COURSE: 'COURSE FILE', SETTINGS: 'STATION LOG', FILE: 'NUMBERS STATION' };
  deco.querySelectorAll('.deco-f .dl-page').forEach((e) => { e.textContent = f[lab] || ''; });
  deco.querySelectorAll('.deco-mix .dl-page').forEach((e) => { e.textContent = m[lab] || ''; });
  deco.querySelectorAll('.deco-d .dl-page').forEach((e) => { e.textContent = d[lab] || ''; });
}

const TABS = [
  ['#/', 'Home', ICONS.home, /^\/$/],
  ['#/course', 'Course', ICONS.course, /^\/(course|unit|practice|cards|check)/],
  ['#/review', 'Review', ICONS.review, /^\/review/],
  ['#/speak', 'Speak', ICONS.mic, /^\/(speak|accents)/],
  ['#/library', 'Library', ICONS.library, /^\/(library|glossary|decks)/],
];

const view = (name) => () => import(`./views/${name}.js`);
route('/', view('home'));
route('/course', view('course'));
route('/unit/:id', view('lesson'));
route('/practice/:id', view('practice'));
route('/practice-hub', view('practice-hub'));
route('/practice-hub/drills', view('hub-drills'));
route('/practice-hub/cloze', view('hub-cloze'));
route('/practice-hub/think', view('hub-think'));
route('/practice-hub/think-it-out', view('hub-think'));
route('/practice-hub/grammar', view('hub-grammar'));
route('/practice-hub/grammar/:id', view('hub-grammar'));
route('/practice-hub/verbs', view('hub-verbs'));
route('/practice-hub/verbs/:id', view('hub-verbs'));
route('/practice-hub/conjugations', view('hub-verbs'));
route('/practice-hub/conjugations/:id', view('hub-verbs'));
route('/practice-hub/listening', view('hub-listening'));
route('/practice-hub/dictation', view('hub-dictation'));
route('/practice-hub/shadowing', view('hub-shadowing'));
route('/practice-hub/dialogues', view('hub-dialogues'));
route('/practice-hub/dialogues/:id', view('hub-dialogues'));
route('/practice-hub/stories', view('hub-stories'));
route('/practice-hub/stories/:id', view('hub-stories'));
route('/practice-hub/roleplays', view('hub-roleplays'));
route('/practice-hub/roleplays/:id', view('hub-roleplays'));
route('/practice-hub/placement', view('hub-placement'));
route('/practice-hub/can-do', view('hub-cando'));
route('/practice-hub/techniques', view('hub-techniques'));
route('/cards/:id', view('cards'));
route('/check/:n', view('check'));
route('/review', view('review'));
route('/speak', view('speak'));
route('/speak/:id', view('speak'));
route('/accents', view('accents'));
route('/accents/:mode', view('accents'));
route('/library', view('library'));
route('/glossary', view('glossary'));
route('/decks', view('decks'));
route('/decks/:id', view('decks'));
route('/settings', view('settings'));
route('/about', view('about'));

function shell() {
  const app = document.getElementById('app');
  const nav = document.getElementById('tabbar');
  TABS.forEach(([href, label, path]) => nav.append(h('a', { class: 'tab', href, 'data-href': href }, icon(path, 26), h('span', {}, label))));
  document.getElementById('gear').append(icon(ICONS.gear, 24));
  const cyc = document.getElementById('theme-cycle');
  cyc.append(icon(ICONS.theme, 24));
  cyc.addEventListener('click', () => { const t = cycleTheme(); toast(t.code === 'OBS' ? 'OBSIDIAN · ' + t.name : t.code === 'ORIG' ? 'Original look' : t.code + ' · ' + t.name); });
  applyTheme();
  return { app, nav };
}

async function boot() {
  const { app, nav } = shell();
  try {
    await loadData();
  } catch (e) {
    app.append(h('div', { class: 'view' }, h('h1', {}, 'Could not load the course'), h('p', {}, 'Open the app once while online so it can cache the lessons. ' + e.message)));
    return;
  }
  const go = () => resolve((el) => {
    clear(app);
    app.append(el);
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }, (path) => {
    stopAll();
    nav.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', TABS[i][3].test(path)));
    paintDeco(path);
    document.getElementById('gear').classList.toggle('active', /^\/(settings|about)/.test(path));
  }).catch((e) => { console.error(e); clear(app); app.append(h('div', { class: 'view' }, h('p', {}, 'Something went wrong: ' + e.message), h('a', { class: 'btn', href: '#/' }, 'Home'))); });
  window.addEventListener('hashchange', go);
  go();
  registerSW((reg) => {
    const b = document.getElementById('update');
    b.hidden = false;
    b.querySelector('button').onclick = () => applyUpdate();
  });
}
boot();
