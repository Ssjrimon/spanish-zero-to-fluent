// Text-to-speech (prefers es-MX, then es-US, then any es-*) and speech recognition (es-MX).
import { settings } from './store.js';

export const ttsSupported = 'speechSynthesis' in window;
let voices = [];
function loadVoices() { if (ttsSupported) voices = speechSynthesis.getVoices() || []; }
if (ttsSupported) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

export function pickVoice() {
  if (!voices.length) loadVoices();
  const es = voices.filter((v) => /^es([-_]|$)/i.test(v.lang));
  const by = (re) => es.find((v) => re.test(v.lang.replace('_', '-')));
  return by(/^es-MX$/i) || by(/^es-US$/i) || es[0] || null;
}

/** Strip display-only marks so the voice (and speech compare) get clean Spanish. */
export function speakable(es) {
  return es
    .replace(/\(([^)]*)\)/g, '$1')
    .replace(/\b(\p{L}+)\/[a-z]{1,2}\b/gu, '$1')
    .replace(/…/g, ' ')
    .replace(/\s+\/\s+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}
/** The single phrase used as a speaking target (first alternative). */
export function target(es) {
  return speakable(es.split(/\s+\/\s+/)[0]);
}

export function speak(text, opts = {}) {
  if (!ttsSupported) return false;
  const u = new SpeechSynthesisUtterance(speakable(text));
  const v = pickVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-MX';
  u.rate = opts.rate ?? (settings().speed === 'slow' ? 0.7 : 1);
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return true;
}

/* ---------- recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const srSupported = !!SR;
let active = null;
export function stopAll() {
  if (active) { try { active.abort(); } catch { /* ignore */ } active = null; }
  if (ttsSupported) speechSynthesis.cancel();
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
