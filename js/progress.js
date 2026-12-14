// Unlock rules and "what's next" logic.
import { course, mainUnits, mexUnits, stageById } from './data.js';
import * as S from './store.js';

export const isDone = (id) => !!S.get().completed[id];
export const checkPassed = (n) => !!S.get().checks[n]?.passed;
const unlockAll = () => true; // Simon 2026-12-13: everything open, no sequential locks

/** Returns null if unlocked, else a human reason. */
export function lockReason(unit) {
  if (unlockAll()) return null;
  if (unit.stage === 'm') {
    const i = mexUnits.indexOf(unit);
    if (i === 0) return checkPassed(2) ? null : 'The Mexican track starts with Stage 3: pass the Stage 2 check first.';
    return isDone(mexUnits[i - 1].id) ? null : `Complete ${mexUnits[i - 1].code} first.`;
  }
  const st = stageById(unit.stage);
  const i = st.units.indexOf(unit);
  if (i === 0) return unit.stage === 0 || checkPassed(unit.stage - 1) ? null : `Pass the Stage ${unit.stage - 1} check first.`;
  return isDone(st.units[i - 1].id) ? null : `Complete Unit ${st.units[i - 1].id.replace('-', '.')} first.`;
}
export const isUnlocked = (u) => !lockReason(u);

export function checkReason(n) {
  if (unlockAll()) return null;
  const st = stageById(n);
  return st.units.every((u) => isDone(u.id)) ? null : 'Complete all units in this stage to unlock its check.';
}

export function stageProgress(st) {
  const done = st.units.filter((u) => isDone(u.id)).length;
  return { done, total: st.units.length };
}
export function overall() {
  const done = mainUnits.filter((u) => isDone(u.id)).length;
  return { done, total: mainUnits.length };
}

/** Next thing to do on the main path: {type:'unit',unit} | {type:'check',stage} | {type:'done'} */
export function nextTask() {
  for (const st of course.stages) {
    for (const u of st.units) if (!isDone(u.id)) return { type: 'unit', unit: u, stage: st };
    if (!checkPassed(st.id) && !unlockAll()) return { type: 'check', stage: st };
  }
  return { type: 'done' };
}
export function nextMexican() {
  const u = mexUnits.find((x) => !isDone(x.id));
  return u && isUnlocked(u) ? u : null;
}
