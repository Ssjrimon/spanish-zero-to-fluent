// Hash router: '#/unit/0-1' etc. Views are modules exporting render(params) -> Element (or Promise).
const routes = [];
let current = null;
export function route(pattern, loader) {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '/?$');
  routes.push({ re, keys, loader });
}
export function navigate(hash, replace = false) {
  if (replace) { history.replaceState(null, '', hash); window.dispatchEvent(new Event('hashchange')); }
  else location.hash = hash;
}
export const currentPath = () => (location.hash.replace(/^#/, '') || '/');

export async function resolve(mount, onRoute) {
  const path = currentPath();
  for (const r of routes) {
    const m = path.match(r.re);
    if (!m) continue;
    const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
    onRoute?.(path, params);
    const mod = await r.loader();
    const token = (current = {});
    const el = await mod.render(params);
    if (token !== current) return; // superseded by a newer navigation
    mount(el);
    return;
  }
  location.replace('#/');
}
