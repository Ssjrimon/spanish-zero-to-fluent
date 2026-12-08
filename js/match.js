// Answer matching (typed exercises) and speech comparison.

export const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
export function norm(s) {
  return s
    .toLowerCase()
    .normalize('NFC')
    .replace(/[¿¡]/g, '')
    .replace(/[.,;:!?"“”'‘’()\[\]…\-–—_/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** All acceptable answers: the stored list plus "/" and " or " alternatives of the answer text. */
export function variants(ex) {
  const set = new Set();
  const add = (s) => { const t = s.trim(); if (t) set.add(t); };
  (ex.accepted || []).forEach(add);
  add(ex.answer);
  ex.answer.split(/\s+\/\s+|\s+or\s+/i).forEach(add);
  return [...set];
}

/** -> {ok, accent?:string}  accent = the correctly accented form when the user omitted accents */
export function checkAnswer(user, ex) {
  const u = norm(user);
  if (!u) return { ok: false };
  let accentHit = null;
  for (const v of variants(ex)) {
    const nv = norm(v);
    if (u === nv) return { ok: true };
    if (!accentHit && stripAccents(u) === stripAccents(nv)) accentHit = v;
  }
  return accentHit ? { ok: true, accent: accentHit, accentTokens: accentTokens(user, accentHit) } : { ok: false };
}

/* ---------------- speech comparison ---------------- */
const ONES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece',
  'catorce', 'quince', 'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidos', 'veintitres',
  'veinticuatro', 'veinticinco', 'veintiseis', 'veintisiete', 'veintiocho', 'veintinueve', 'treinta'];
const TENS = { 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien', 1000: 'mil' };
function numWord(n) {
  n = Number(n);
  if (n <= 30) return ONES[n];
  if (TENS[n]) return TENS[n];
  if (n < 100 && n > 30) return `${TENS[Math.floor(n / 10) * 10] || 'treinta'} y ${ONES[n % 10]}`;
  return String(n);
}
export function words(s) {
  return stripAccents(norm(s)).replace(/\b\d+\b/g, (m) => numWord(m)).split(' ').filter(Boolean);
}
function lev(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const same = (a, b) => a === b || (Math.min(a.length, b.length) >= 4 && 1 - lev(a, b) / Math.max(a.length, b.length) >= 0.75);

/** Word-level similarity via LCS. Returns {score 0-100, target:[{w, ok}], heard:string[]} */
export function compareSpeech(targetText, heardText) {
  const tDisp = targetText.replace(/[¿¡]/g, '').split(/\s+/).filter(Boolean); // display words
  const T = tDisp.map((w) => words(w)[0] || '');
  const H = words(heardText);
  const n = T.length, m = H.length;
  const L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      L[i][j] = T[i - 1] && same(T[i - 1], H[j - 1]) ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);
  const ok = Array(n).fill(false);
  for (let i = n, j = m; i > 0 && j > 0;) {
    if (T[i - 1] && same(T[i - 1], H[j - 1]) && L[i][j] === L[i - 1][j - 1] + 1) { ok[i - 1] = true; i--; j--; }
    else if (L[i - 1][j] >= L[i][j - 1]) i--;
    else j--;
  }
  const matched = L[n][m];
  const score = n + m ? Math.round((200 * matched) / (n + m)) : 0;
  return { score, target: tDisp.map((w, i) => ({ w, ok: ok[i] || !T[i] })), heard: H };
}

/** Tokens of the correct answer, flagging words the user typed without the right accents. */
export function accentTokens(user, correct) {
  const uw = norm(user).split(' ');
  let i = 0;
  return correct.split(/\s+/).filter(Boolean).map((tok) => {
    const nw = norm(tok);
    if (!nw) return { w: tok, miss: false };
    const typed = uw[i++] || '';
    return { w: tok, miss: typed !== nw.split(' ')[0] && stripAccents(typed) === stripAccents(nw.split(' ')[0]) };
  });
}
