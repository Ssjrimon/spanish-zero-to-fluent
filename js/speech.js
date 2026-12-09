// Recorded voices (audio/*.mp3; speechSynthesis fallback prefers es-MX, then es-US, then any es-*) and speech recognition (es-MX).
import { settings } from './store.js';
import { speakable, target } from './text.js';
import { audioPath, MAIN_VOICES } from './voices.js';

export const ttsSupported = 'speechSynthesis' in window;
let voices = [];
function loadVoices() { if (ttsSupported) voices = speechSynthesis.getVoices() || []; }
if (ttsSupported) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function pickVoice(lang) {
  if (!voices.length) loadVoices();
  const es = voices.filter((v) => /^es([-_]|$)/i.test(v.lang));
  const by = (re) => es.find((v) => re.test(v.lang.replace('_', '-')));
  return (lang && by(new RegExp('^' + lang + '$', 'i'))) || by(/^es-MX$/i) || by(/^es-US$/i) || es[0] || null;
}

export { speakable, target };

/* ---------- recorded voices (audio files), speechSynthesis only as a fallback ---------- */
export const SLOW_RATE = 0.75; // audio.playbackRate for slow mode (pitch preserved)
let audioEl = null;
let cur = null; // the play in progress: {done, finish(ok)}
let altFlip = false;

function getAudio() {
  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = 'auto';
    audioEl.preservesPitch = true;
    audioEl.webkitPreservesPitch = true;
  }
  return audioEl;
}
/** Which main voice to use for this play: Dalia, Jorge, or alternating on every play. */
function chooseVoice() {
  const v = settings().voice;
  if (v === 'jorge') return 'jorge';
  if (v === 'alt') { altFlip = !altFlip; return altFlip ? 'dalia' : 'jorge'; }
  return 'dalia';
}
/** Stops any audio/synthesis in progress; the pending speak() promise resolves false. */
export function stopPlayback() {
  const c = cur; cur = null;
  c?.finish(false);
  if (audioEl) { audioEl.onended = audioEl.onerror = null; try { audioEl.pause(); } catch { /* ignore */ } }
  if (ttsSupported) speechSynthesis.cancel();
}

function synthSpeak(text, rate, lang, done) {
  if (!ttsSupported) { done(false); return; }
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(lang);
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang || 'es-MX';
  u.rate = rate;
  u.onend = () => done(true);
  u.onerror = () => done(false);
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/**
 * Plays the recorded voice for `text`. Resolves true when it played to the end, false when it was
 * stopped/interrupted or could not be played at all.
 * opts: {voice: 'dalia'|'jorge'|<edge voice id, e.g. 'es-AR-TomasNeural'>, rate: playbackRate (e.g. SLOW_RATE)}
 */
export function speak(text, opts = {}) {
  const t = speakable(text);
  stopPlayback();
  if (!t) return Promise.resolve(false);
  const voice = opts.voice || chooseVoice();
  const rate = opts.rate ?? (settings().speed === 'slow' ? SLOW_RATE : 1);
  const url = audioPath(voice, text);
  return new Promise((resolve) => {
    const my = {
      done: false,
      finish(ok) { if (my.done) return; my.done = true; if (cur === my) cur = null; resolve(ok); },
    };
    cur = my;
    let fell = false; // error event and play() rejection can both fire for one failure
    const fallback = () => {
      if (cur !== my || fell) return;
      fell = true;
      if (audioEl) audioEl.onended = audioEl.onerror = null;
      const lang = MAIN_VOICES[voice] ? 'es-MX' : voice.slice(0, 5);
      synthSpeak(t, opts.rate ?? (settings().speed === 'slow' ? 0.7 : 1), lang, (ok) => { if (cur === my) my.finish(ok); });
    };
    const a = getAudio();
    a.onended = () => { if (cur === my) my.finish(true); };
    a.onerror = fallback; // missing file (404), offline and not cached, undecodable...
    a.defaultPlaybackRate = rate; // setting src resets playbackRate to the default
    a.src = url;
    a.playbackRate = rate;
    a.preservesPitch = true;
    const p = a.play();
    p?.catch((err) => {
      if (cur !== my || err?.name === 'AbortError') return; // superseded
      if (err?.name === 'NotAllowedError') { my.finish(false); return; } // autoplay blocked: needs a tap
      fallback();
    });
  });
}

/* ---------- recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const srSupported = !!SR;
let active = null;
export function stopAll() {
  if (active) { try { active.abort(); } catch { /* ignore */ } active = null; }
  stopPlayback();
}
/** cb({type:'result', alternatives:[...]}|{type:'error', code}|{type:'end'}) */
export function listen(cb) {
  if (!SR) { cb({ type: 'error', code: 'unsupported' }); return null; }
  stopAll();
  const r = new SR();
  r.lang = 'es-MX';
  r.interimResults = false;
  r.continuous = false;
  r.maxAlternatives = 3;
  let got = false;
  r.onresult = (e) => {
    got = true;
    const alts = [...e.results[0]].map((a) => a.transcript);
    cb({ type: 'result', alternatives: alts });
  };
  r.onerror = (e) => { got = true; cb({ type: 'error', code: e.error }); };
  r.onend = () => { if (active === r) active = null; if (!got) cb({ type: 'error', code: 'no-speech' }); cb({ type: 'end' }); };
  try { r.start(); active = r; } catch { cb({ type: 'error', code: 'unsupported' }); return null; }
  return r;
}
