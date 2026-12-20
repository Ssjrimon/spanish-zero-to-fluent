// All learner state lives in localStorage under a versioned key.
import { today, addDays } from './util.js';

export const KEY = 'szf:v1';
export const VERSION = 1;

const defaults = () => ({
  v: VERSION,
  settings: { theme: 'bo-mix', speed: 'normal', unlockAll: true, unlockDefault2: true, direction: 'es-en', newPerDay: 10, exStyle: 'type', voice: 'dalia' }, // voice: dalia | jorge | alt
  completed: {}, // unitId -> ISO timestamp
  scores: {}, // unitId -> {best, last, at}
  checks: {}, // stageId -> {passed, best, last, at}
  cards: {}, // cardId -> {ef, int, reps, lapses, due}
  deck: {}, // unitId -> ISO timestamp (unit opened => its cards join the review deck)
  newSeen: {}, // date -> count of brand-new cards first graded that day
  activity: {}, // date -> activity count (streak)
  speakBest: {}, // cardId -> best score 0-100
  sets: {}, // extraDeckId -> ISO timestamp (top-word bands, phrasebook situations, Mexican slang added to the review deck)
  accentStats: {}, // accents screen: {rounds, correct, bestStreak, typed:{n, ok}, byCountry:{MX:{n, ok}}}
  canDo: {}, // can-do itemId -> true
  roleplayDone: {}, // roleplayId -> { [criterionIdx]: true }
  placementLast: null, // { cefr, label, startStage, startUnit, note, correct, total, mode, at }
  techniques: {}, // techniqueId -> 'tried' | 'routine'
});

function normalize(raw) {
  const d = defaults();
  if (!raw || typeof raw !== 'object') return d;
  for (const k of Object.keys(d)) {
    if (k === 'v') continue;
    if (k === 'settings') {
      d.settings = { ...d.settings, ...(raw.settings || {}) };
      // Simon asked for everything unlocked (Dec 13, 2026): switch it on once for existing saves.
      if (!(raw.settings || {}).unlockDefault2) { d.settings.unlockAll = true; d.settings.unlockDefault2 = true; }
    }
    else if (raw[k] && typeof raw[k] === 'object') d[k] = raw[k];
  }
  return d;
}

let state;
try {
  state = normalize(JSON.parse(localStorage.getItem(KEY)));
} catch {
  state = defaults();
}
const listeners = new Set();

export const get = () => state;
export const settings = () => state.settings;
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode / quota */ }
}
export function update(fn) { fn(state); save(); listeners.forEach((l) => l(state)); }
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

/* ---------- activity & streak ---------- */
export function touch(n = 1) {
  update((s) => { const t = today(); s.activity[t] = (s.activity[t] || 0) + n; });
}
export function streak() {
  const a = state.activity;
  let d = today();
  if (!a[d]) d = addDays(d, -1); // today not done yet: streak still alive until midnight
  let n = 0;
  while (a[d] > 0) { n++; d = addDays(d, -1); }
  return n;
}
export const activeToday = () => (state.activity[today()] || 0) > 0;

/* ---------- units ---------- */
export function completeUnit(id) {
  update((s) => { if (!s.completed[id]) s.completed[id] = new Date().toISOString(); });
}
export function openUnit(id) {
  if (!state.deck[id]) update((s) => { s.deck[id] = new Date().toISOString(); });
}

/* ---------- extra flashcard sets (top words, phrasebook, Mexican slang) ---------- */
export const inSet = (id) => !!state.sets[id];
export function addSet(id) {
  if (!state.sets[id]) update((s) => { s.sets[id] = new Date().toISOString(); });
}
export function removeSet(id) {
  if (state.sets[id]) update((s) => { delete s.sets[id]; });
}

/* ---------- practice hub state ---------- */
export function toggleCanDo(id) {
  update((s) => {
    if (!s.canDo) s.canDo = {};
    if (s.canDo[id]) delete s.canDo[id];
    else s.canDo[id] = true;
  });
}
export function toggleRoleplayCriterion(rpId, idx) {
  update((s) => {
    if (!s.roleplayDone) s.roleplayDone = {};
    if (!s.roleplayDone[rpId]) s.roleplayDone[rpId] = {};
    if (s.roleplayDone[rpId][idx]) delete s.roleplayDone[rpId][idx];
    else s.roleplayDone[rpId][idx] = true;
  });
}
export function setTechniqueStatus(id, status) {
  update((s) => {
    if (!s.techniques) s.techniques = {};
    if (status === 'tried' || status === 'routine') s.techniques[id] = status;
    else delete s.techniques[id];
  });
}
export function savePlacement(result) {
  update((s) => { s.placementLast = { ...result, at: new Date().toISOString() }; });
}

/* ---------- export / import / reset ---------- */
export const exportJSON = () => JSON.stringify({ app: 'spanish-zero-to-fluent', exportedAt: new Date().toISOString(), data: state }, null, 1);
export function importJSON(text) {
  const parsed = JSON.parse(text);
  const data = parsed && parsed.data ? parsed.data : parsed;
  if (!data || typeof data !== 'object' || data.v !== VERSION || typeof data.completed !== 'object') {
    throw new Error('This file is not a valid progress export for this app version.');
  }
  state = normalize(data);
  save();
  listeners.forEach((l) => l(state));
}
export function reset() {
  state = defaults();
  save();
  listeners.forEach((l) => l(state));
}
