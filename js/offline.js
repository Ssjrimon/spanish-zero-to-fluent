// Offline audio: explicit download into the 'audio-v1' cache (same cache the service worker fills on first play).
import { audioPathForHash, MAIN_VOICES } from './voices.js';

export const AUDIO_CACHE = 'audio-v1';
export const cacheSupported = typeof caches !== 'undefined';
const abs = (rel) => new URL(rel, document.baseURI).href;

export async function loadAudioInfo() {
  const j = (p) => fetch(p, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const [manifest, sizes] = await Promise.all([j('audio/manifest.json'), j('audio/sizes.json')]);
  return { manifest, sizes };
}

/** mode: 'current' | 'both' | 'accents'; voiceSetting: 'dalia' | 'jorge' | 'alt' -> {urls, bytes|null} */
export function plan(info, mode, voiceSetting) {
  const { manifest: m, sizes } = info;
  if (!m) return { urls: [], bytes: null };
  const main = mode === 'current' && voiceSetting !== 'alt' ? [voiceSetting === 'jorge' ? 'jorge' : 'dalia'] : Object.keys(MAIN_VOICES);
  const urls = [];
  let bytes = 0, known = !!sizes;
  const part = (n, entry) => { if (entry?.files) bytes += (entry.bytes / entry.files) * n; else known = false; };
  for (const v of main) { m.items.forEach((i) => urls.push(abs(audioPathForHash(v, i.hash)))); part(m.items.length, sizes?.voices?.[v]); }
  if (mode === 'accents') {
    let n = 0;
    for (const v of m.accents.voices) m.accents.phrases.forEach((p) => { urls.push(abs(audioPathForHash(v, p.hash))); n++; });
    part(n, sizes?.accents);
  }
  return { urls, bytes: known ? bytes : null };
}

export async function cachedInfo() {
  if (!cacheSupported || !(await caches.has(AUDIO_CACHE))) return { files: 0 };
  const c = await caches.open(AUDIO_CACHE);
  const keys = await c.keys();
  return { files: keys.filter((r) => r.url.endsWith('.mp3')).length };
}
export async function clearAudio() { return cacheSupported ? caches.delete(AUDIO_CACHE) : false; }

/** Fetches every url (skipping ones already cached). onProgress({done, total, failed}). Resolves with the final counts. */
export async function download(urls, { conc = 6, onProgress, signal } = {}) {
  const cache = await caches.open(AUDIO_CACHE);
  try { await navigator.storage?.persist?.(); } catch { /* optional */ }
  const total = urls.length;
  const st = { done: 0, total, failed: 0, cancelled: false, quota: false };
  const queue = urls.slice();
  const worker = async () => {
    for (let u; !signal?.aborted && !st.quota && (u = queue.shift());) {
      try {
        if (!(await cache.match(u))) {
          const res = await fetch(u, { signal });
          if (res.status === 200) await cache.put(u, res); else st.failed++;
        }
      } catch (e) {
        if (signal?.aborted) break;
        if (e?.name === 'QuotaExceededError') st.quota = true;
        st.failed++;
      }
      st.done++;
      onProgress?.({ ...st });
    }
  };
  await Promise.all(Array.from({ length: Math.min(conc, total) }, worker));
  st.cancelled = !!signal?.aborted;
  return st;
}
