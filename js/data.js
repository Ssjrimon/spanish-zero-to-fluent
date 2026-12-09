// Loads the static course/resource JSON and offers lookups.
export let course = null;
export let resources = [];
export let mainUnits = []; // stages 0-5 in order
export let mexUnits = [];
export let allUnits = [];
export const unitById = {};

export async function loadData() {
  const [c, r] = await Promise.all([
    fetch('data/course.json').then((x) => x.json()),
    fetch('data/resources.json').then((x) => x.json()),
  ]);
  course = c;
  resources = r;
  mainUnits = c.stages.flatMap((s) => s.units);
  mexUnits = c.mexicanTrack.units;
  allUnits = [...mainUnits, ...mexUnits];
  allUnits.forEach((u) => (unitById[u.id] = u));
}
/** Stage by id (0-5); 'm' returns a stage-like object for the Mexican track (units + check). */
export const stageById = (n) => (String(n) === 'm'
  ? (course.mexicanTrack.check ? { id: 'm', title: course.mexicanTrack.title, units: course.mexicanTrack.units, check: course.mexicanTrack.check } : null)
  : course.stages.find((s) => s.id === Number(n)));
export const stageOfUnit = (u) => (u.stage === 'm' ? null : stageById(u.stage));
export const cardIndex = () => Object.fromEntries(allUnits.flatMap((u) => u.vocab.map((c) => [c.id, { ...c, unit: u.id }])));
