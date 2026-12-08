let deferred = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; });
window.addEventListener('appinstalled', () => { deferred = null; });
/** Returns a function that triggers the install prompt, or null if unavailable. */
export function installPrompt() {
  if (!deferred) return null;
  return async () => { const d = deferred; deferred = null; d.prompt(); await d.userChoice; };
}
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
