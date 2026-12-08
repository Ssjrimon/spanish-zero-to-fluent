// Service worker registration + update handling.
export const APP_VERSION = '1.0.0';
let reg = null;
let reloading = false;

export function registerSW(onUpdate) {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js').then((r) => {
    reg = r;
    if (r.waiting && navigator.serviceWorker.controller) onUpdate(r);
    r.addEventListener('updatefound', () => {
      const nw = r.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) onUpdate(r);
      });
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
}
export function applyUpdate() { reg?.waiting?.postMessage('SKIP_WAITING'); }
export async function checkForUpdate() {
  if (!reg) return 'Offline mode is not active in this browser.';
  try { await reg.update(); } catch { return 'Could not check (offline?).'; }
  return reg.waiting || reg.installing ? 'Update found: it will be offered in a moment.' : 'You are on the latest version.';
}
