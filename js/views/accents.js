// Accents: hear the same phrase in different Spanish-speaking regions, then test your ear.
import { h, clear, shuffle, icon, ICONS, append } from '../util.js';
import * as S from '../store.js';
import { speak, stopAll, SLOW_RATE } from '../speech.js';
import { checkAnswer, accentTokens } from '../match.js';

let data = null;
const CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];
const ROUND = 10;
const MODES = [['listen', 'Listen'], ['quiz', 'Which country?'], ['type', 'Type it']];

async function load() {
  if (!data) data = await fetch('data/accents.json').then((r) => r.json());
  return data;
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const play = (phrase, voice, slow) => speak(phrase.es, { voice: voice.id, rate: slow ? SLOW_RATE : 1 });
const vlabel = (v) => `${v.label} (${v.gender === 'F' ? 'woman' : 'man'})`;

/** Accent stats live in the progress store: {rounds, correct, bestStreak, byCountry:{MX:{n,ok}}, typed:{n,ok}}. */
function record(fn) {
  S.update((s) => {
    const a = s.accentStats;
    a.rounds ||= 0; a.correct ||= 0; a.bestStreak ||= 0; a.byCountry ||= {}; a.typed ||= { n: 0, ok: 0 };
    fn(a);
  });
  S.touch();
}

export async function render({ mode } = {}) {
  await load();
  stopAll();
  const m = MODES.some((x) => x[0] === mode) ? mode : 'listen';
  const el = h('div', { class: 'view accents' },
    h('h1', {}, '🌎 Accents'),
    h('p', { class: 'muted small' }, 'The same Spanish sounds different from country to country. Listen, then train your ear. These are computer voices, so they only hint at each real accent.'),
    h('div', { class: 'seg tabs-seg', role: 'tablist' }, MODES.map(([k, l]) => h('a', { class: 'seg-btn' + (k === m ? ' on' : ''), role: 'tab', 'aria-selected': k === m, href: k === 'listen' ? '#/accents' : `#/accents/${k}` }, l))));
  const body = h('div', { class: 'acc-body' });
  el.append(body);
  if (m === 'listen') listenMode(body);
  else quizMode(body, m);
  return el;
}

/* ---------------- listen ---------------- */
function listenMode(root) {
  let idx = 0, slow = false, running = false;
  const sel = h('select', { class: 'select', 'aria-label': 'Choose a phrase', onchange: (e) => { idx = +e.target.value; paint(); } },
    data.phrases.map((p, i) => h('option', { value: i }, p.es)));
  const stage = h('div');
  const nav = (d) => { idx = (idx + d + data.phrases.length) % data.phrases.length; sel.value = idx; paint(); };
  root.append(sel, stage,
    h('details', { class: 'card' }, h('summary', {}, 'What to listen for'), h('ul', { class: 'prose-list' }, Object.values(data.countries).map((c) => h('li', {}, `${c.flag} ${c.hint}`)))));

  function paint() {
    stopAll();
    running = false;
    clear(stage);
    const p = data.phrases[idx];
    const rows = data.voices.map((v) => {
      const row = h('div', { class: 'acc-row' },
        h('span', { class: 'acc-flag', 'aria-hidden': 'true' }, v.flag),
        h('div', { class: 'acc-name' }, h('b', {}, v.country), h('small', { class: 'muted' }, vlabel(v))),
        h('button', { class: 'btn small', 'aria-label': `Play ${v.country}, ${v.label}`, onclick: async () => { running = false; await once(v, row); } }, icon(ICONS.speaker, 20)));
      row.voice = v;
      return row;
    });
    async function once(v, row) {
      rows.forEach((r) => r.classList.remove('playing'));
      row.classList.add('playing');
      const ok = await play(p, v, slow);
      if (row.isConnected) row.classList.remove('playing');
      return ok;
    }
    const allBtn = h('button', { class: 'btn primary', onclick: async () => {
      if (running) { running = false; stopAll(); allBtn.textContent = '▶ Play all'; return; }
      running = true; allBtn.textContent = '⏹ Stop';
      for (const r of rows) {
        if (!running) break;
        const ok = await once(r.voice, r);
        if (!ok) break;
        await new Promise((res) => setTimeout(res, 250));
      }
      running = false;
      if (allBtn.isConnected) allBtn.textContent = '▶ Play all';
    } }, '▶ Play all');
    const slowBtn = h('button', { class: 'btn ghost' + (slow ? ' on' : ''), 'aria-pressed': slow, onclick: () => { slow = !slow; slowBtn.classList.toggle('on', slow); slowBtn.setAttribute('aria-pressed', slow); } }, '🐢 Slow');
    append(stage, [
      h('div', { class: 'card acc-phrase' },
        h('div', { class: 'speak-phrase' }, p.es), h('div', { class: 'muted' }, p.en),
        p.tags?.length ? h('div', { class: 'chips-row small' }, p.tags.map((t) => h('span', { class: 'chip static' }, t))) : null),
      h('div', { class: 'row-actions' }, h('button', { class: 'btn', onclick: () => nav(-1), 'aria-label': 'Previous phrase' }, '←'), allBtn, slowBtn, h('button', { class: 'btn', onclick: () => nav(1), 'aria-label': 'Next phrase' }, '→')),
      h('div', { class: 'acc-rows' }, rows)]);
  }
  paint();
}

/* ---------------- quiz + type ---------------- */
function quizMode(root, mode) {
  const typed = mode === 'type';
  let i = 0, right = 0, streak = 0, best = 0, slow = false;
  const tally = {}; // country code -> {n, ok} this round
  const countries = Object.entries(data.countries); // [[code, {name, flag, hint}]]

  function intro() {
    clear(root);
    const st = S.get().accentStats || {};
    const line = typed
      ? (st.typed?.n ? `So far: ${st.typed.ok} of ${st.typed.n} typed correctly.` : '')
      : (st.rounds ? `So far: ${st.correct} of ${st.rounds} correct · best streak ${st.bestStreak || 0}.` : '');
    root.append(h('div', { class: 'card' }, h('h2', {}, typed ? 'Type what you heard' : 'Which country is this speaker from?'),
      h('p', { class: 'muted' }, typed ? `You will hear ${ROUND} phrases in different accents. Type each one in Spanish. Accents on letters are forgiven (you get a note).` : `You will hear ${ROUND} short clips. Pick the country each speaker is from. Do the Listen tab first if you have not heard the accents side by side.`),
      line ? h('p', { class: 'small' }, line) : null,
      h('button', { class: 'btn primary wide', onclick: () => { i = 0; right = 0; streak = 0; best = 0; Object.keys(tally).forEach((k) => delete tally[k]); question(); } }, 'Start')));
  }

  function question() {
    stopAll();
    clear(root);
    if (i >= ROUND) { results(); return; }
    // typed: any voice; quiz: choose the country first so each country is equally likely
    const phrase = pick(data.phrases);
    const code = typed ? null : pick(countries)[0];
    const voice = typed ? pick(data.voices) : pick(data.voices.filter((v) => v.code === code));
    const head = h('div', { class: 'q-head' }, h('span', {}, `Clip ${i + 1} of ${ROUND}`), h('div', { class: 'progress slim' }, h('div', { class: 'progress-fill', style: `width:${(i / ROUND) * 100}%` })));
    const playBtn = h('button', { class: 'btn primary', onclick: () => play(phrase, voice, slow) }, icon(ICONS.speaker, 22), ' Play');
    const slowBtn = h('button', { class: 'btn ghost' + (slow ? ' on' : ''), onclick: () => { slow = !slow; slowBtn.classList.toggle('on', slow); play(phrase, voice, slow); } }, '🐢 Slow');
    const feedback = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const actions = h('div', { class: 'q-actions' });
    const card = h('div', { class: 'card q-card' }, h('p', { class: 'q-prompt' }, typed ? 'Type what you hear' : 'Where is this speaker from?'), h('div', { class: 'row-actions' }, playBtn, slowBtn));
    root.append(head, card, feedback, actions);

    const finish = (ok, msg) => {
      const c = data.countries[voice.code];
      record((a) => {
        if (typed) { a.typed.n++; if (ok) a.typed.ok++; return; }
        a.rounds++; if (ok) a.correct++;
        const bc = (a.byCountry[voice.code] ||= { n: 0, ok: 0 }); bc.n++; if (ok) bc.ok++;
        a.bestStreak = Math.max(a.bestStreak, streak);
      });
      const t = (tally[voice.code] ||= { n: 0, ok: 0 }); t.n++; if (ok) t.ok++;
      feedback.className = 'feedback ' + (ok ? 'good' : 'bad');
      clear(feedback);
      feedback.append(h('strong', {}, ok ? '✓ Correct' : '✗ Not quite'), ...msg,
        h('p', { class: 'small' }, `${c.flag} ${vlabel(voice)}, ${c.name}. `, h('span', { class: 'muted' }, c.hint)));
      clear(actions);
      const last = i === ROUND - 1;
      const nb = h('button', { class: 'btn primary', onclick: () => { i++; question(); } }, last ? 'See results' : 'Next');
      actions.append(nb); nb.focus();
    };

    if (!typed) {
      const grid = h('div', { class: 'choices' });
      const options = shuffle([code, ...shuffle(countries.map((c) => c[0]).filter((c) => c !== code)).slice(0, 3)]);
      options.forEach((o) => grid.append(h('button', { class: 'btn choice', onclick: (e) => {
        const ok = o === code;
        if (ok) { right++; streak++; best = Math.max(best, streak); } else streak = 0;
        grid.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.code === code) b.classList.add('right'); });
        e.currentTarget.classList.add(ok ? 'right' : 'wrong');
        finish(ok, [h('span', { class: 'muted' }, streak > 1 ? ` · streak ${streak} 🔥` : '')]);
      }, 'data-code': o }, `${data.countries[o].flag} ${data.countries[o].name}`)));
      card.append(grid);
    } else {
      const input = h('input', { class: 'q-input', type: 'text', autocapitalize: 'none', autocomplete: 'off', autocorrect: 'off', spellcheck: false, lang: 'es', placeholder: 'Type what you heard…', 'aria-label': 'What you heard' });
      const chars = h('div', { class: 'chars' }, CHARS.map((c) => h('button', { class: 'chip char', type: 'button', onmousedown: (e) => e.preventDefault(), onclick: () => { const s = input.selectionStart ?? input.value.length; input.setRangeText(c, s, input.selectionEnd ?? s, 'end'); input.focus(); } }, c)));
      const check = () => {
        if (!input.value.trim()) { input.focus(); return; }
        const r = checkAnswer(input.value, { answer: phrase.es, accepted: [phrase.es] });
        input.disabled = true;
        if (r.ok) { right++; streak++; best = Math.max(best, streak); } else streak = 0;
        const note = [];
        if (r.accent) note.push(h('p', { class: 'note' }, 'Watch the accents: ', (r.accentTokens || accentTokens(input.value, r.accent)).map((t) => [t.miss ? h('mark', {}, t.w) : t.w, ' '])));
        if (!r.ok) note.push(h('p', {}, h('span', { class: 'muted' }, 'It was: '), h('b', {}, phrase.es), ` (${phrase.en})`));
        finish(r.ok, note);
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
      card.append(h('div', { class: 'typed' }, input, chars));
      actions.append(h('button', { class: 'btn primary', onclick: check }, 'Check'));
      input.focus({ preventScroll: true });
    }
    play(phrase, voice, slow); // may be blocked without a recent tap; the Play button always works
  }

  function results() {
    clear(root);
    const p = Math.round((right / ROUND) * 100);
    const rows = Object.entries(tally).map(([c, t]) => h('li', {}, `${data.countries[c].flag} ${data.countries[c].name}: ${t.ok} of ${t.n}`));
    root.append(h('div', { class: 'card result' }, h('div', { class: 'score ' + (p >= 70 ? 'pass' : 'fail') }, `${right}/${ROUND}`),
      h('p', {}, `${p}% correct · best streak ${best} 🔥`),
      !typed && rows.length ? h('details', { open: true }, h('summary', {}, 'By country'), h('ul', { class: 'missed' }, rows)) : null,
      h('div', { class: 'row-actions' }, h('button', { class: 'btn primary', onclick: () => { i = 0; right = 0; streak = 0; best = 0; Object.keys(tally).forEach((k) => delete tally[k]); question(); } }, 'Play again'),
        h('a', { class: 'btn', href: '#/accents' }, 'Back to Listen'))));
  }
  intro();
}
