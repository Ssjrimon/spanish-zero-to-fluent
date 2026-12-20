// Shared data loader and UI helpers for the Practice Hub views.
import { h, icon, ICONS } from './util.js';
import { unitById, allUnits } from './data.js';
import { speak, SLOW_RATE } from './speech.js';

const cache = new Map();

export function loadHubJson(name) {
  if (!cache.has(name)) {
    cache.set(name, fetch(`data/${name}.json`).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${name}.json (${r.status})`);
      return r.json();
    }));
  }
  return cache.get(name);
}

export const STAGES = [0, 1, 2, 3, 4, 5, 'm'];

export function stageLabel(s) {
  if (String(s) === 'm') return 'Mexican track';
  return `Stage ${s}`;
}

export function unitStage(unitId) {
  const u = unitById[unitId];
  if (u) return u.stage;
  if (String(unitId).startsWith('m-')) return 'm';
  const n = parseInt(String(unitId).split('-')[0], 10);
  return Number.isNaN(n) ? 0 : n;
}

export function unitLabel(unitId) {
  const u = unitById[unitId];
  if (!u) return String(unitId);
  const code = u.code || u.id.replace('-', '.');
  return `${code} · ${u.title}`;
}

export function unitsForStage(stage) {
  if (stage === 'all') return allUnits;
  return allUnits.filter((u) => String(u.stage) === String(stage));
}

export function hubHeader(title, subtitle, backHref = '#/practice-hub', backLabel = 'Practice Hub') {
  return h('div', { class: 'hub-head' },
    h('a', { class: 'back', href: backHref }, icon(ICONS.back, 18), ' ', backLabel),
    h('h1', {}, title),
    subtitle ? h('p', { class: 'muted' }, subtitle) : null
  );
}

export function audioBtn(text, label = 'Listen', opts = {}) {
  return h('button', {
    class: opts.cls || 'btn small ghost',
    type: 'button',
    onclick: (e) => { e.stopPropagation(); speak(text, opts.speakOpts || {}); },
  }, icon(ICONS.speaker, 18), label ? ' ' + label : null);
}

export function slowAudioBtn(text, label = 'Slow') {
  return h('button', {
    class: 'btn small ghost',
    type: 'button',
    onclick: (e) => { e.stopPropagation(); speak(text, { rate: SLOW_RATE }); },
  }, label);
}

export const ACCENT_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];

export function accentBar(inputEl) {
  return h('div', { class: 'accent-bar', role: 'group', 'aria-label': 'Insert Spanish character' },
    ACCENT_CHARS.map((ch) => h('button', {
      class: 'chip char',
      type: 'button',
      onclick: () => {
        const s = inputEl.selectionStart ?? inputEl.value.length;
        const e = inputEl.selectionEnd ?? inputEl.value.length;
        inputEl.value = inputEl.value.slice(0, s) + ch + inputEl.value.slice(e);
        inputEl.focus();
        inputEl.setSelectionRange(s + 1, s + 1);
      },
    }, ch))
  );
}

export function stageChipRow(stages, active, onSelect) {
  return h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by stage' },
    h('button', {
      class: 'chip' + (active === 'all' ? ' on' : ''),
      type: 'button',
      'aria-pressed': active === 'all',
      onclick: () => onSelect('all'),
    }, 'All stages'),
    stages.map((st) => h('button', {
      class: 'chip' + (String(active) === String(st) ? ' on' : ''),
      type: 'button',
      'aria-pressed': String(active) === String(st),
      onclick: () => onSelect(st),
    }, stageLabel(st)))
  );
}

/** Practice Hub activity count: every card on the Practice Hub page (13 activities + Techniques). */
export const HUB_ACTIVITY_COUNT = 14;
export const hubActivityLabel = (n = HUB_ACTIVITY_COUNT) => n + ' activities';
