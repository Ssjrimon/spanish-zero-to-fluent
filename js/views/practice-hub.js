import { h } from '../util.js';
import * as S from '../store.js';
import { loadHubJson } from '../hub-data.js';

const GROUPS = [
  {
    title: 'Drills & build-up',
    kicker: 'ACTIVE RECALL',
    items: [
      { href: '#/practice-hub/drills', title: 'Hands-free drills', count: 'drills', desc: 'Cue in English, pause timer, speak aloud or type, then hear the Spanish.' },
      { href: '#/practice-hub/cloze', title: 'Cloze fill-in', count: 'cloze', desc: 'Pick the missing word from 4 choices and hear the full sentence.' },
      { href: '#/practice-hub/think', title: 'Think it out', count: 'chains', desc: 'Step-by-step sentence building from patterns and cognates.' },
    ],
  },
  {
    title: 'Grammar & verbs',
    kicker: 'REFERENCE',
    items: [
      { href: '#/practice-hub/grammar', title: 'Grammar reference', count: 'grammar', desc: 'Searchable A1–B2 rules, audio examples, common mistakes and unit links.' },
      { href: '#/practice-hub/verbs', title: 'Conjugation tables', count: 'verbs', desc: 'Latin American 5-person tables across 7 tenses, gerunds and participles.' },
    ],
  },
  {
    title: 'Listening & ear training',
    kicker: 'AUDIO',
    items: [
      { href: '#/practice-hub/listening', title: 'Graded listening', count: 'listening', desc: 'Offline recorded passages with transcript toggles plus curated links.' },
      { href: '#/practice-hub/dictation', title: 'Dictation', count: 'dictation', desc: 'Listen at normal or slow speed and type what you hear with accent hints.' },
      { href: '#/practice-hub/shadowing', title: 'Shadowing', count: 'shadowing', desc: 'Repeat-after-me sentences across 12 sound focus types with slow & 3x loop.' },
    ],
  },
  {
    title: 'Conversations & stories',
    kicker: 'CONTEXT',
    items: [
      { href: '#/practice-hub/dialogues', title: 'Model dialogues', count: 'dialogues', desc: 'Full audio dialogues with line-by-line English and usage notes.' },
      { href: '#/practice-hub/stories', title: 'Graded stories', count: 'stories', desc: 'A0–B1 bilingual stories with read-aloud audio and comprehension checks.' },
      { href: '#/practice-hub/roleplays', title: 'Role-play cards', count: 'roleplays', desc: 'Scripted scenario briefs, audio opener, target phrases and goal checklist.' },
    ],
  },
  {
    title: 'Learning techniques',
    kicker: 'METHOD',
    items: [
      { href: '#/practice-hub/techniques', title: 'Techniques', count: 'techniques', desc: 'Methods from your YouTube language-learning playlists, with how-to-apply steps, in-app practice links and video sources.' },
    ],
  },
  {
    title: 'Level check',
    kicker: 'SELF-ASSESSMENT',
    items: [
      { href: '#/practice-hub/placement', title: 'Placement test', count: 'placement', desc: 'Adaptive or full test that suggests a starting unit. Everything stays unlocked.' },
      { href: '#/practice-hub/can-do', title: 'Can-do checklist', count: 'canDo', desc: 'CEFR A1–C1 self-assessment saved on this device with per-level progress.' },
    ],
  },
];

// Badge counts are computed from the live JSON datasets so they never drift.
const len = (a) => (Array.isArray(a) ? a.length : 0);
const pl = (n, one, many = one + 's') => n + ' ' + (n === 1 ? one : many);
const COUNTS = {
  drills: (d) => pl(len(d.drills), 'drill'),
  cloze: (d) => pl(len(d.cloze), 'item'),
  chains: (d) => pl(len(d.chains), 'chain'),
  grammar: (d) => pl(len(d.topics), 'topic'),
  verbs: (d) => pl(len(d.verbs), 'verb'),
  listening: (d) => pl(len(d.passages), 'passage') + ' · ' + pl(len(d.external), 'link'),
  dictation: (d) => pl(len(d.items), 'item'),
  shadowing: (d) => pl(len(d.items), 'item'),
  dialogues: (d) => pl(len(d.dialogues), 'dialogue'),
  stories: (d) => pl(len(d.stories), 'story', 'stories'),
  roleplays: (d) => pl(len(d.roleplays), 'scenario'),
  techniques: (d) => pl(len(d.techniques), 'technique'),
  placement: (d) => pl(len(d.items), 'item'),
};
const SOURCE = {
  drills: 'drills', cloze: 'cloze', chains: 'think-it-out', grammar: 'grammar', verbs: 'conjugations',
  listening: 'listening', dictation: 'dictation', shadowing: 'shadowing', dialogues: 'dialogues',
  stories: 'stories', roleplays: 'roleplays', techniques: 'techniques', placement: 'placement',
};
// Last-known totals, shown only if a dataset fails to load.
const FALLBACK = {
  drills: '590 drills', cloze: '370 items', chains: '53 chains', grammar: '48 topics', verbs: '109 verbs',
  listening: '6 passages · 354 links', dictation: '70 items', shadowing: '80 items', dialogues: '14 dialogues',
  stories: '8 stories', roleplays: '10 scenarios', techniques: '26 techniques', placement: '40 items',
};

async function loadCounts() {
  const out = { ...FALLBACK };
  await Promise.all(Object.keys(COUNTS).map(async (k) => {
    try { out[k] = COUNTS[k](await loadHubJson(SOURCE[k])); } catch { /* keep fallback */ }
  }));
  return out;
}

export async function render() {
  const counts = await loadCounts();
  const el = h('div', { class: 'view practice-hub' },
    h('h1', {}, 'Practice Hub'),
    h('p', { class: 'muted' }, 'All ' + GROUPS.reduce((n, g) => n + g.items.length, 0) + ' practice activities, references and learning techniques, open at any time with zero locks.')
  );

  const canDoCount = Object.keys(S.get().canDo || {}).length;
  const lastPl = S.get().placementLast;

  GROUPS.forEach((g) => {
    const sec = h('section', { class: 'hub-group' },
      h('div', { class: 'hub-group-head' },
        h('span', { class: 'kicker' }, g.kicker),
        h('h2', {}, g.title)
      )
    );
    const grid = h('div', { class: 'hub-grid' });
    g.items.forEach((it) => {
      let badgeText = counts[it.count] || it.count;
      if (it.count === 'canDo') badgeText = `${canDoCount}/50 ticked`;
      else if (it.href === '#/practice-hub/placement' && lastPl) badgeText = `Last: ${lastPl.cefr}`;
      grid.append(
        h('a', { class: 'card link-card hub-card', href: it.href },
          h('div', { class: 'row-between' },
            h('h3', {}, it.title),
            h('span', { class: 'badge', 'data-count': it.count }, badgeText)
          ),
          h('p', { class: 'muted small' }, it.desc)
        )
      );
    });
    sec.append(grid);
    el.append(sec);
  });

  return el;
}
