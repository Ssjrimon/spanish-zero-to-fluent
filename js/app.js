import { h, icon, ICONS, clear, toast } from './util.js';
import { loadData } from './data.js';
import { route, resolve } from './router.js';
import { stopAll } from './speech.js';
import { applyTheme, cycleTheme } from './theme.js';
import { registerSW, applyUpdate } from './pwa.js';
import './store.js';
import './install.js';

applyTheme();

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
