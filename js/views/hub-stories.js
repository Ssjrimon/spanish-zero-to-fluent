import { h, clear, icon, ICONS } from '../util.js';
import { speak, stopPlayback, SLOW_RATE } from '../speech.js';
import { loadHubJson, hubHeader, stageLabel, audioBtn } from '../hub-data.js';

const LEVELS = ['All', 'A0', 'A1', 'A2', 'B1'];
const listState = { level: 'All' };

export async function render(params = {}) {
  const data = await loadHubJson('stories');
  const stories = data.stories || [];

  if (params.id) {
    const story = stories.find((s) => s.id === params.id);
    if (!story) {
      return h('div', { class: 'view hub-view' },
        hubHeader('Story not found', '', '#/practice-hub/stories', 'Graded stories'),
        h('div', { class: 'card' }, h('p', {}, 'That story was not found.'))
      );
    }

    const el = h('div', { class: 'view hub-view' });
    el.append(hubHeader(story.titleEs, `${story.titleEn} · ${story.level} · ${stageLabel(story.stage)}`, '#/practice-hub/stories', 'All stories'));

    const state = { showAllEn: false, slow: false, playing: false, activeIdx: -1, openEn: new Set(), openQ: new Set() };
    let playToken = 0;
    const stopSeq = () => { playToken++; state.playing = false; state.activeIdx = -1; stopPlayback(); };

    const storyCard = h('section', { class: 'card' });
    const qCard = h('section', { class: 'card' });
    el.append(storyCard, qCard);

    function paintStory() {
      clear(storyCard);
      const playBtn = h('button', {
        class: 'btn primary',
        type: 'button',
        onclick: async () => {
          if (state.playing) { stopSeq(); paintStory(); return; }
          const tok = ++playToken;
          state.playing = true;
          paintStory();
          for (let i = 0; i < story.paragraphs.length; i++) {
            if (tok !== playToken || !document.body.contains(el)) break;
            state.activeIdx = i;
            storyCard.querySelectorAll('.story-para').forEach((n) => n.classList.toggle('active', Number(n.getAttribute('data-idx')) === i));
            const ok = await speak(story.paragraphs[i].es, state.slow ? { rate: SLOW_RATE } : {});
            if (!ok || tok !== playToken) break;
          }
          if (tok === playToken) { state.playing = false; state.activeIdx = -1; paintStory(); }
        },
      }, state.playing ? 'Stop reading' : 'Read aloud');

      const paras = h('div', { class: 'story-paras' });
      story.paragraphs.forEach((p, idx) => {
        const showEn = state.showAllEn || state.openEn.has(p.id);
        paras.append(
          h('div', { class: 'story-para' + (state.activeIdx === idx ? ' active' : ''), 'data-idx': idx },
            h('p', { class: 'es story-es' }, p.es),
            showEn ? h('p', { class: 'muted small' }, p.en) : null,
            h('div', { class: 'row-actions' },
              h('button', { class: 'btn small ghost', type: 'button', onclick: () => speak(p.es, state.slow ? { rate: SLOW_RATE } : {}) }, icon(ICONS.speaker, 16), ' Hear'),
              !state.showAllEn ? h('button', {
                class: 'btn small ghost',
                type: 'button',
                onclick: () => { if (state.openEn.has(p.id)) state.openEn.delete(p.id); else state.openEn.add(p.id); paintStory(); },
              }, showEn ? 'Hide English' : 'English') : null
            )
          )
        );
      });

      storyCard.append(
        h('div', { class: 'row-between' },
          h('span', { class: 'kicker' }, 'STORY'),
          h('span', { class: 'badge' }, story.level)
        ),
        h('div', { class: 'row-actions' },
          playBtn,
          h('button', { class: 'chip' + (state.slow ? ' on' : ''), type: 'button', onclick: () => { state.slow = !state.slow; paintStory(); } }, 'Slow 0.75×'),
          h('button', { class: 'chip' + (state.showAllEn ? ' on' : ''), type: 'button', onclick: () => { state.showAllEn = !state.showAllEn; paintStory(); } }, state.showAllEn ? 'Hide all English' : 'Show all English')
        ),
        paras
      );
    }

    function paintQuestions() {
      clear(qCard);
      qCard.append(h('div', { class: 'kicker' }, `COMPREHENSION QUESTIONS (${story.questions.length})`));
      story.questions.forEach((q, idx) => {
        const revealed = state.openQ.has(q.id);
        qCard.append(
          h('div', { class: 'story-q' },
            h('div', { class: 'row-between' },
              h('b', { class: 'es' }, `${idx + 1}. ${q.questionEs}`),
              audioBtn(q.questionEs, '')
            ),
            h('div', { class: 'muted small' }, q.questionEn),
            revealed ? h('div', { class: 'story-ans' },
              h('div', { class: 'row-between' },
                h('span', { class: 'es' }, q.answerEs),
                audioBtn(q.answerEs, '')
              ),
              h('div', { class: 'muted small' }, q.answerEn)
            ) : h('button', {
              class: 'btn small',
              type: 'button',
              onclick: () => { state.openQ.add(q.id); paintQuestions(); speak(q.answerEs); },
            }, 'Show answer')
          )
        );
      });
    }

    paintStory();
    paintQuestions();
    return el;
  }

  const el = h('div', { class: 'view hub-view' });
  el.append(hubHeader('Graded stories', '8 bilingual A0–B1 stories with read-aloud audio and comprehension questions.'));

  const lvlRow = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter by level' });
  const listEl = h('div', { class: 'hub-stack' });
  el.append(lvlRow, listEl);

  function paint() {
    clear(lvlRow);
    LEVELS.forEach((lv) => {
      const cnt = stories.filter((s) => lv === 'All' || s.level === lv).length;
      lvlRow.append(h('button', {
        class: 'chip' + (listState.level === lv ? ' on' : ''),
        type: 'button',
        onclick: () => { listState.level = lv; paint(); },
      }, lv, h('span', { class: 'cnt' }, cnt)));
    });

    const rows = stories.filter((s) => listState.level === 'All' || s.level === listState.level);
    clear(listEl);
    rows.forEach((s) => {
      listEl.append(
        h('a', { class: 'card link-card', href: `#/practice-hub/stories/${s.id}` },
          h('div', { class: 'row-between' },
            h('h3', { class: 'es' }, s.titleEs),
            h('span', { class: 'badge' }, s.level)
          ),
          h('div', { class: 'small' }, s.titleEn),
          h('p', { class: 'muted small' }, `${stageLabel(s.stage)} · ${s.paragraphs.length} paragraphs · ${s.questions.length} questions`)
        )
      );
    });
  }

  paint();
  return el;
}
