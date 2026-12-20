import { h } from '../util.js';
import * as S from '../store.js';

const GROUPS = [
  {
    title: 'Drills & build-up',
    kicker: 'ACTIVE RECALL',
    items: [
      { href: '#/practice-hub/drills', title: 'Hands-free drills', count: '444 drills', desc: 'Cue in English, pause timer, speak aloud or type, then hear the Spanish.' },
      { href: '#/practice-hub/cloze', title: 'Cloze fill-in', count: '370 items', desc: 'Pick the missing word from 4 choices and hear the full sentence.' },
      { href: '#/practice-hub/think', title: 'Think it out', count: '37 chains', desc: 'Step-by-step sentence building from patterns and cognates.' },
    ],
  },
  {
    title: 'Grammar & verbs',
    kicker: 'REFERENCE',
    items: [
      { href: '#/practice-hub/grammar', title: 'Grammar reference', count: '48 topics', desc: 'Searchable A1–B2 rules, audio examples, common mistakes and unit links.' },
      { href: '#/practice-hub/verbs', title: 'Conjugation tables', count: '109 verbs', desc: 'Latin American 5-person tables across 7 tenses, gerunds and participles.' },
    ],
  },
  {
    title: 'Listening & ear training',
    kicker: 'AUDIO',
    items: [
      { href: '#/practice-hub/listening', title: 'Graded listening', count: '6 passages · 72 links', desc: 'Offline recorded passages with transcript toggles plus 72 curated links.' },
      { href: '#/practice-hub/dictation', title: 'Dictation', count: '70 items', desc: 'Listen at normal or slow speed and type what you hear with accent hints.' },
      { href: '#/practice-hub/shadowing', title: 'Shadowing', count: '56 items', desc: 'Repeat-after-me sentences across 12 sound focus types with slow & 3x loop.' },
    ],
  },
  {
    title: 'Conversations & stories',
    kicker: 'CONTEXT',
    items: [
      { href: '#/practice-hub/dialogues', title: 'Model dialogues', count: '8 dialogues', desc: 'Full audio dialogues with line-by-line English and usage notes.' },
      { href: '#/practice-hub/stories', title: 'Graded stories', count: '8 stories', desc: 'A0–B1 bilingual stories with read-aloud audio and comprehension checks.' },
      { href: '#/practice-hub/roleplays', title: 'Role-play cards', count: '10 scenarios', desc: 'Scripted scenario briefs, audio opener, target phrases and goal checklist.' },
    ],
  },
  {
    title: 'Learning techniques',
    kicker: 'METHOD',
    items: [
      { href: '#/practice-hub/techniques', title: 'Techniques', count: '20 techniques', desc: 'Methods from your YouTube language-learning playlists, with how-to-apply steps, in-app practice links and video sources.' },
    ],
  },
  {
    title: 'Level check',
    kicker: 'SELF-ASSESSMENT',
    items: [
      { href: '#/practice-hub/placement', title: 'Placement test', count: '40 items', desc: 'Adaptive or full test that suggests a starting unit. Everything stays unlocked.' },
      { href: '#/practice-hub/can-do', title: 'Can-do checklist', count: 'canDo', desc: 'CEFR A1–C1 self-assessment saved on this device with per-level progress.' },
    ],
  },
];

export function render() {
  const el = h('div', { class: 'view practice-hub' },
    h('h1', {}, 'Practice Hub'),
    h('p', { class: 'muted' }, 'All 13 practice activities, references and learning techniques, open at any time with zero locks.')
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
      let badgeText = it.count;
      if (it.count === 'canDo') badgeText = `${canDoCount}/50 ticked`;
      else if (it.href === '#/practice-hub/placement' && lastPl) badgeText = `Last: ${lastPl.cefr}`;
      grid.append(
        h('a', { class: 'card link-card hub-card', href: it.href },
          h('div', { class: 'row-between' },
            h('h3', {}, it.title),
            h('span', { class: 'badge' }, badgeText)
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
