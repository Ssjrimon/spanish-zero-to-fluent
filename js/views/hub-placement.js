import { h, append, clear, progressBar, pct } from '../util.js';
import { speak, stopPlayback } from '../speech.js';
import * as S from '../store.js';
import { loadHubJson, hubHeader, unitLabel, audioBtn, slowAudioBtn } from '../hub-data.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export async function render() {
  const data = await loadHubJson('placement');
  const items = data.items || [];
  const bands = data.bands || [];
  const maxAdaptive = data.adaptive?.maxItems || 20;
  const passThreshold = data.adaptive?.passThreshold || 0.75;

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Placement test', 'Optional level check that suggests where to start. All units stay unlocked regardless of your score.'));

  const body = h('div');
  el.append(body);

  let session = null;

  function startSession(mode) {
    stopPlayback();
    const byLevel = Object.fromEntries(LEVELS.map((lv) => [lv, items.filter((it) => it.level === lv).sort((a, b) => a.difficulty - b.difficulty)]));
    session = {
      mode,
      byLevel,
      used: new Set(),
      curLevelIdx: 0, // A1
      visits: { A1: 1, A2: 0, B1: 0, B2: 0, C1: 0 },
      streakRight: 0,
      streakWrong: 0,
      served: 0,
      totalCap: mode === 'adaptive' ? maxAdaptive : items.length,
      perLevel: Object.fromEntries(LEVELS.map((lv) => [lv, { right: 0, total: 0 }])),
      linearQueue: mode === 'linear' ? LEVELS.flatMap((lv) => byLevel[lv]) : [],
      currentItem: null,
      done: false,
    };
    pickNext();
    paint();
  }

  function pickNext() {
    if (session.mode === 'linear') {
      session.currentItem = session.linearQueue[session.served] || null;
      if (!session.currentItem) session.done = true;
      return;
    }
    if (session.served >= session.totalCap) { session.done = true; return; }
    const lv = LEVELS[session.curLevelIdx];
    const pool = session.byLevel[lv].filter((it) => !session.used.has(it.id));
    if (pool.length) {
      session.currentItem = pool[0];
      return;
    }
    // Current level exhausted; try next available level up or down
    for (let d = 1; d < LEVELS.length; d++) {
      for (const idx of [session.curLevelIdx + d, session.curLevelIdx - d]) {
        if (idx >= 0 && idx < LEVELS.length) {
          const alt = session.byLevel[LEVELS[idx]].filter((it) => !session.used.has(it.id));
          if (alt.length) { session.curLevelIdx = idx; session.currentItem = alt[0]; return; }
        }
      }
    }
    session.done = true;
  }

  function computeResult() {
    let highestPassed = null;
    for (const lv of LEVELS) {
      const st = session.perLevel[lv];
      const passed = st.total > 0 && (st.right / st.total) >= passThreshold;
      if (passed) highestPassed = lv;
      else break; // every lower level must be passed
    }
    const band = bands.find((b) => b.passed === highestPassed) || bands[0];
    const totalRight = LEVELS.reduce((s, lv) => s + session.perLevel[lv].right, 0);
    const totalAsked = LEVELS.reduce((s, lv) => s + session.perLevel[lv].total, 0);
    return { band, totalRight, totalAsked };
  }

  function paint() {
    clear(body);

    if (!session) {
      const last = S.get().placementLast;
      append(body, [
        h('section', { class: 'card' },
          h('div', { class: 'kicker' }, 'CHOOSE MODE'),
          h('h2', {}, 'Find your suggested starting unit'),
          h('p', { class: 'muted small' }, 'Nothing is ever locked. Use this test anytime to gauge your CEFR level across A1–C1.'),
          h('div', { class: 'row-actions' },
            h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('adaptive') }, `Adaptive test (up to ${maxAdaptive} items)`),
            h('button', { class: 'btn', type: 'button', onclick: () => startSession('linear') }, `Full linear test (${items.length} items)`)
          )
        ),
        last ? h('section', { class: 'card' },
          h('div', { class: 'row-between' },
            h('span', { class: 'kicker' }, 'LAST RESULT'),
            h('span', { class: 'badge' }, `${last.cefr} · ${last.label}`)
          ),
          h('p', {}, `Suggested start: `, h('b', {}, unitLabel(last.startUnit))),
          h('p', { class: 'muted small' }, last.note),
          h('a', { class: 'btn primary', href: `#/unit/${last.startUnit}` }, `Open ${unitLabel(last.startUnit)} →`)
        ) : null
      ]);
      return;
    }

    if (session.done) {
      const { band, totalRight, totalAsked } = computeResult();
      S.savePlacement({
        cefr: band.cefr,
        label: band.label,
        startStage: band.startStage,
        startUnit: band.startUnit,
        note: band.note,
        correct: totalRight,
        total: totalAsked,
        mode: session.mode,
      });

      const breakdown = h('div', { class: 'pl-breakdown' }, LEVELS.map((lv) => {
        const st = session.perLevel[lv];
        if (!st.total) return null;
        const ok = (st.right / st.total) >= passThreshold;
        return h('div', { class: 'row-between small' },
          h('span', {}, `${lv}`),
          h('span', { class: ok ? 'good-t' : 'muted' }, `${st.right}/${st.total} (${pct(st.right, st.total)}%)`)
        );
      }));

      body.append(
        h('section', { class: 'card result' },
          h('div', { class: 'kicker' }, 'SUGGESTED STARTING POINT'),
          h('div', { class: 'score pass' }, band.cefr),
          h('h2', {}, band.label),
          h('p', {}, `${totalRight} of ${totalAsked} correct · Suggested start: `, h('b', {}, unitLabel(band.startUnit))),
          h('p', { class: 'muted small' }, band.note),
          h('p', { class: 'muted small' }, 'Reminder: all units remain unlocked — jump anywhere you like.'),
          breakdown,
          h('div', { class: 'row-actions center-actions' },
            h('a', { class: 'btn primary', href: `#/unit/${band.startUnit}` }, `Go to ${unitLabel(band.startUnit)} →`),
            h('button', { class: 'btn', type: 'button', onclick: () => { session = null; paint(); } }, 'Retake')
          )
        )
      );
      return;
    }

    const item = session.currentItem;
    const meta = h('div', { class: 'row-between small muted hub-meta' },
      h('span', {}, `Question ${session.served + 1} of ${session.totalCap} · ${session.mode === 'adaptive' ? 'Adaptive' : 'Linear'}`),
      h('span', { class: 'badge' }, `${item.level} · ${item.skill}`)
    );
    const prog = progressBar(session.served, session.totalCap, 'Placement progress');

    const card = h('section', { class: 'card hub-card-active' });
    const hintBox = h('p', { class: 'muted small', hidden: true }, item.hint ? `Hint: ${item.hint}` : '');
    const choicesWrap = h('div', { class: 'choices' });
    const feedback = h('div', { class: 'feedback' });
    const actions = h('div', { class: 'q-actions' });
    let answered = false;

    item.choices.forEach((choice, ci) => {
      choicesWrap.append(h('button', {
        class: 'btn choice',
        type: 'button',
        onclick: () => {
          if (answered) return;
          answered = true;
          const ok = ci === item.answerIndex;
          session.used.add(item.id);
          session.served++;
          session.perLevel[item.level].total++;
          if (ok) session.perLevel[item.level].right++;
          S.touch(1);

          if (session.mode === 'adaptive') {
            if (ok) {
              session.streakRight++;
              session.streakWrong = 0;
              if (session.streakRight >= 2 && session.curLevelIdx < LEVELS.length - 1) {
                session.curLevelIdx++;
                session.streakRight = 0;
                const nextLv = LEVELS[session.curLevelIdx];
                session.visits[nextLv] = (session.visits[nextLv] || 0) + 1;
                if (session.visits[nextLv] >= 3) session.done = true;
              }
            } else {
              session.streakWrong++;
              session.streakRight = 0;
              if (session.streakWrong >= 2 && session.curLevelIdx > 0) {
                session.curLevelIdx--;
                session.streakWrong = 0;
                const nextLv = LEVELS[session.curLevelIdx];
                session.visits[nextLv] = (session.visits[nextLv] || 0) + 1;
                if (session.visits[nextLv] >= 3) session.done = true;
              }
            }
          }

          [...choicesWrap.children].forEach((b, bi) => {
            b.disabled = true;
            if (bi === item.answerIndex) b.classList.add('right');
            else if (bi === ci && !ok) b.classList.add('wrong');
          });

          feedback.className = 'feedback ' + (ok ? 'good' : 'bad');
          clear(feedback);
          feedback.append(
            h('strong', {}, ok ? '✓ Correct' : `✗ Answer: ${item.answer}`),
            h('p', { class: 'es' }, item.sentenceFullEs),
            h('p', { class: 'muted small' }, item.translationEn),
            h('div', { class: 'row-actions' }, audioBtn(item.sentenceFullEs, 'Hear'), slowAudioBtn(item.sentenceFullEs, 'Slow'))
          );
          speak(item.sentenceFullEs);

          if (!session.done) pickNext();
          clear(actions);
          const nextBtn = h('button', {
            class: 'btn primary',
            type: 'button',
            onclick: paint,
          }, session.done ? 'See placement suggestion →' : 'Next →');
          actions.append(nextBtn);
          nextBtn.focus();
        },
      }, choice));
    });

    append(card, [
      h('div', { class: 'kicker' }, item.skill.toUpperCase()),
      h('div', { class: 'hub-prompt es' }, item.promptEs),
      item.skill === 'listening' ? h('div', { class: 'row-actions' }, audioBtn(item.sentenceFullEs, 'Play audio'), slowAudioBtn(item.sentenceFullEs, 'Slow')) : null,
      item.hint ? h('div', { class: 'row-actions' }, h('button', { class: 'btn small ghost', type: 'button', onclick: () => { hintBox.hidden = !hintBox.hidden; } }, 'Hint')) : null,
      hintBox,
      choicesWrap,
      feedback,
      actions
    ]);

    body.append(meta, prog, card);
  }

  paint();
  return el;
}
