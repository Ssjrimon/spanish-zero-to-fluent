import { h, clear, shuffle, icon, ICONS, toast } from '../util.js';
import { allUnits, unitById } from '../data.js';
import * as S from '../store.js';
import { isUnlocked } from '../progress.js';
import { speak, target, listen, srSupported, stopAll, SLOW_RATE } from '../speech.js';
import { vocabText } from '../text.js';
import { compareSpeech } from '../match.js';

const SESSION = 10;

export function render({ id }) {
  const el = h('div', { class: 'view speak' }, h('h1', {}, 'Speaking practice'));
  const picker = h('select', { class: 'select', 'aria-label': 'Choose what to practise' });
  const body = h('div', { class: 'quiz' });
  const opts = [['deck', 'My deck (opened units)'], ...allUnits.filter((u) => u.vocab.length && (isUnlocked(u) || S.get().deck[u.id])).map((u) => [u.id, `${u.code || u.id.replace('-', '.')} · ${u.title}`])];
  opts.forEach(([v, l]) => picker.append(h('option', { value: v }, l)));
  picker.value = id && opts.some((o) => o[0] === id) ? id : 'deck';
  picker.addEventListener('change', () => { stopAll(); location.hash = picker.value === 'deck' ? '#/speak' : '#/speak/' + picker.value; });
  el.append(h('a', { class: 'link-row', href: '#/accents' }, '🌎 Accents: hear the same phrase in 7 countries →'), picker, h('p', { class: 'muted small' }, srSupported
    ? 'Tap the mic, say the phrase, and get a score. Your browser may ask for microphone permission.'
    : 'Speech recognition is not available in this browser, so this works as listen-and-repeat with self-rating.'), body);

  let pool;
  if (picker.value === 'deck') {
    const ids = Object.keys(S.get().deck);
    pool = (ids.length ? ids : ['0-2']).flatMap((u) => unitById[u].vocab);
  } else pool = unitById[picker.value].vocab;
  // Prefer actual phrases/words with sound value; skip pure digit rows
  pool = pool.filter((c) => /\p{L}/u.test(c.es) && c.es.length <= 70);
  if (!pool.length) { body.append(h('p', {}, 'No phrases to practise yet. Open a lesson first.')); return el; }
  runSession(body, () => shuffle(pool).slice(0, SESSION));
  return el;
}

function runSession(root, makeQueue) {
  let i = 0;
  let queue = makeQueue();
  let scores = [];
  let micBlocked = !srSupported;

  function next() {
    clear(root);
    if (i >= queue.length) {
      const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      root.append(h('div', { class: 'card result' }, h('h2', {}, 'Session done 🎤'), h('div', { class: 'score ' + (avg >= 70 ? 'pass' : 'fail') }, avg + ''), h('p', { class: 'muted' }, 'average score'),
        h('div', { class: 'row-actions' }, h('button', { class: 'btn primary', onclick: () => { queue = makeQueue(); scores = []; i = 0; next(); } }, 'New session'))));
      return;
    }
    const c = queue[i];
    const tgt = target(vocabText(c));
    const result = h('div', { class: 'speak-result', 'aria-live': 'polite' });
    const controls = h('div', { class: 'speak-controls' });
    root.append(
      h('div', { class: 'q-head' }, h('span', {}, `Phrase ${i + 1} of ${queue.length}`), h('div', { class: 'progress slim' }, h('div', { class: 'progress-fill', style: `width:${(i / queue.length) * 100}%` }))),
      h('div', { class: 'card speak-card' }, h('div', { class: 'speak-phrase' }, tgt), h('div', { class: 'muted' }, c.say ? `${c.es} → ${c.en}` : c.en),
        h('button', { class: 'btn ghost', onclick: () => speak(vocabText(c)) }, icon(ICONS.speaker, 20), ' Listen')),
      controls, result);

    function nextBtn(label = 'Next') {
      return h('button', { class: 'btn primary', onclick: () => { i++; next(); } }, label);
    }
    function record(score) {
      scores.push(score);
      S.update((s) => { s.speakBest[c.id] = Math.max(s.speakBest[c.id] || 0, score); });
      S.touch();
    }
    function selfRate(msg) {
      clear(controls); clear(result);
      if (msg) result.append(h('p', { class: 'callout warn' }, msg));
      result.append(h('p', {}, 'Listen, say it out loud, then rate yourself.'));
      controls.append(
        h('button', { class: 'btn ghost', onclick: () => speak(vocabText(c), { rate: SLOW_RATE }) }, '🐢 Slow'),
        h('button', { class: 'btn good', onclick: () => { record(100); i++; next(); } }, 'Nailed it'),
        h('button', { class: 'btn', onclick: () => { record(65); i++; next(); } }, 'Almost'),
        h('button', { class: 'btn bad', onclick: () => { record(30); i++; next(); } }, 'Need practice'));
    }
    if (micBlocked) { selfRate(srSupported ? 'Microphone unavailable, so use listen-and-repeat.' : null); return; }

    const mic = h('button', { class: 'btn mic', onclick: startListening }, icon(ICONS.mic, 28), h('span', { class: 'mic-label' }, 'Tap and speak'));
    controls.append(mic, h('button', { class: 'btn ghost small', onclick: () => { stopAll(); selfRate(); } }, 'Rate myself instead'), h('button', { class: 'btn ghost small', onclick: () => { stopAll(); i++; next(); } }, 'Skip'));
    const label = (t) => { mic.querySelector('.mic-label').textContent = t; };
    const resetMic = () => { mic.classList.remove('live'); mic.disabled = false; label('Tap and speak'); };
    const MSG = {
      timeout: 'No result came back after 8 seconds. This usually means no speech was picked up or the connection is poor.',
      'no-speech': 'I did not hear anything. Move closer to the mic and try again.',
      network: 'Speech recognition could not reach its online service (network error). Check your connection and try again.',
      'audio-capture': 'No microphone was found or it is in use by another app.',
      'language-not-supported': 'Spanish (es-MX) recognition is not supported here.',
    };
    function problem(code) {
      resetMic();
      clear(result);
      result.append(h('p', { class: 'callout warn' }, MSG[code] || `Speech recognition stopped (${code}). You can try again.`),
        h('div', { class: 'row-actions' }, h('button', { class: 'btn primary', onclick: startListening }, 'Try again'), h('button', { class: 'btn', onclick: () => selfRate() }, 'Rate myself instead')));
    }
    let attempt = 0;
    function startListening() {
      const mine = ++attempt;
      let settled = false;
      clear(result);
      mic.classList.add('live');
      label('Listening… (speak now)');
      const timer = setTimeout(() => {
        if (settled || mine !== attempt) return;
        settled = true;
        stopAll();
        problem('timeout');
      }, 8000);
      const finish = () => { settled = true; clearTimeout(timer); };
      listen((ev) => {
        if (settled || mine !== attempt) return;
        if (ev.type === 'result') {
          finish();
          resetMic();
          const best = ev.alternatives.map((t) => ({ t, r: compareSpeech(tgt, t) })).sort((a, b) => b.r.score - a.r.score)[0];
          record(best.r.score);
          clear(result);
          result.append(
            h('div', { class: 'score ' + (best.r.score >= 70 ? 'pass' : 'fail') }, String(best.r.score)),
            h('p', { class: 'words' }, best.r.target.map((w) => h('span', { class: w.ok ? 'w ok' : 'w miss' }, w.w + ' '))),
            h('p', { class: 'muted small' }, `Heard: “${best.t}”`),
            best.r.target.some((w) => !w.ok) ? h('p', { class: 'small' }, 'Missed words are in red.') : h('p', {}, '🎉 Every word matched.'),
            h('div', { class: 'row-actions' }, h('button', { class: 'btn', onclick: () => { scores.pop(); next(); } }, 'Try again'), nextBtn()));
          clear(controls);
        } else if (ev.type === 'error') {
          finish();
          const code = ev.code;
          if (code === 'aborted') { resetMic(); return; }
          if (['not-allowed', 'service-not-allowed', 'unsupported'].includes(code)) {
            micBlocked = true;
            selfRate(code === 'unsupported'
              ? 'Speech recognition is not available in this browser. Using listen-and-repeat instead.'
              : 'Microphone permission was denied. Allow it in Chrome’s site settings (lock icon → Permissions → Microphone) to get scores. For now, use listen-and-repeat.');
          } else problem(code);
        }
      });
    }
  }
  next();
}
