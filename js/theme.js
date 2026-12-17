// Themes: 7 Black Ops looks, the 3 OBSIDIAN looks (ported from the OBSIDIAN watch/phone app) and the Original look.
// The choice lives in settings.theme (localStorage via store.js). css/themes.css holds the look of each one.
import { settings, update } from './store.js';

export const THEMES = [
  { id: 'bo-a', group: 'Black Ops', code: 'A', name: 'Interrogation CRT', meta: '#0B0D0C', sw: ['#0B0D0C', '#111413', '#F0A12A', '#9DBB8E'] },
  { id: 'bo-b', group: 'Black Ops', code: 'B', name: 'Manila Dossier', meta: '#171917', sw: ['#D8C79E', '#F4EFE1', '#181816', '#B3261E'] },
  { id: 'bo-c', group: 'Black Ops', code: 'C', name: 'Ops Briefing Board', meta: '#141713', sw: ['#141713', '#E7DFC9', '#E5A93C', '#B3261E'] },
  { id: 'bo-d', group: 'Black Ops', code: 'D', name: 'Numbers Station', meta: '#2A1E15', sw: ['#2A1E15', '#EDE3C9', '#F4B94A', '#B3261E'] },
  { id: 'bo-e', group: 'Black Ops', code: 'E', name: 'Redacted File Cabinet', meta: '#3E444B', sw: ['#4A5058', '#F3EEE2', '#141414', '#B3261E'] },
  { id: 'bo-f', group: 'Black Ops', code: 'F', name: 'Soviet Recon Map', meta: '#08140D', sw: ['#08140D', '#E8E2CC', '#7CF29A', '#B3261E'] },
  { id: 'bo-mix', group: 'Black Ops', code: 'MIX', name: 'Board + Dossier + CRT', meta: '#121512', sw: ['#121512', '#E9E0C8', '#F0A12A', '#B3261E'] },
  { id: 'obs-console', group: 'OBSIDIAN', code: 'OBS', name: 'Console', meta: '#090D14', sw: ['#090D14', '#101722', '#45DFFF', '#53F5A5'] },
  { id: 'obs-paper', group: 'OBSIDIAN', code: 'OBS', name: 'Paper', meta: '#E8EAE4', sw: ['#E8EAE4', '#DFE2DA', '#1D3A47', '#9E3226'] },
  { id: 'obs-situation', group: 'OBSIDIAN', code: 'OBS', name: 'Situation Room', meta: '#0A0D11', sw: ['#0A0D11', '#12181F', '#C6A15B', '#74936B'] },
  { id: 'original', group: 'Original', code: 'ORIG', name: 'Original', meta: null, sw: ['#fff8f1', '#ffffff', '#c2410c', '#17120f'] },
];
export const DEFAULT_THEME = 'bo-mix';
const byId = Object.fromEntries(THEMES.map((t) => [t.id, t]));

// Old saves hold 'auto' | 'light' | 'dark' (the pre-themes setting, never a real choice of look): they get the default.
export function currentTheme() {
  const t = settings().theme;
  return byId[t] ? t : DEFAULT_THEME;
}
export const themeInfo = (id) => byId[id] || byId[DEFAULT_THEME];

export function applyTheme() {
  const id = currentTheme();
  const t = byId[id];
  const root = document.documentElement;
  root.setAttribute('data-theme', id);
  if (id === 'original') root.removeAttribute('data-skin'); else root.setAttribute('data-skin', t.group === 'OBSIDIAN' ? 'obs' : 'bo');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.meta || (dark ? '#17120f' : '#c2410c'));
  document.querySelectorAll('[data-theme-name]').forEach((el) => { el.setAttribute('aria-label', 'Theme: ' + t.name + '. Tap for the next theme'); el.title = t.name; });
}

export function setTheme(id) {
  if (!byId[id]) return;
  update((s) => { s.settings.theme = id; });
  applyTheme();
  document.dispatchEvent(new CustomEvent('themechange', { detail: id }));
}

export function cycleTheme() {
  const i = THEMES.findIndex((t) => t.id === currentTheme());
  const next = THEMES[(i + 1) % THEMES.length];
  setTheme(next.id);
  return next;
}

matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => applyTheme());
