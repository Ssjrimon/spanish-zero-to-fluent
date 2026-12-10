#!/usr/bin/env node
// Checks every external URL in tools/content/listening.mjs and tools/content/mexican.mjs with curl and writes
// tools/content/link-check.json. build-content.mjs drops any URL that is not ok there.
// YouTube videos are checked with the oEmbed endpoint (which also returns the real title and channel).
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { external } from './content/listening.mjs';
import { media } from './content/mexican.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';
const curl = (url) => {
  try {
    const out = execFileSync('curl', ['-sL', '--max-time', '25', '-A', UA, '-H', 'Accept-Language: en', '-o', '/tmp/vl.body', '-w', '%{http_code}', url], { encoding: 'utf8' });
    return Number(out.trim());
  } catch { return 0; }
};
const urls = [...new Set([...external.map((e) => e[4]), ...media.map((m) => m[4])])];
const results = {};
for (const url of urls) {
  let r;
  const v = url.match(/youtube\.com\/watch\?v=([\w-]{11})/);
  if (v) {
    const s = curl(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`);
    let meta = {};
    if (s === 200) { try { meta = JSON.parse(execFileSync('cat', ['/tmp/vl.body'], { encoding: 'utf8' })); } catch {} }
    r = { ok: s === 200, status: s, title: meta.title, channel: meta.author_name };
  } else {
    let s = curl(url);
    if (s === 429 || s === 0) { execFileSync('sleep', ['3']); s = curl(url); }
    r = { ok: s >= 200 && s < 400, status: s };
  }
  results[url] = r;
  console.log(`${r.ok ? 'OK  ' : 'DEAD'} ${r.status} ${url}${r.title ? '  [' + r.title + ' | ' + r.channel + ']' : ''}`);
}
writeFileSync(join(root, 'content/link-check.json'), JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 1) + '\n');
const dead = Object.entries(results).filter(([, r]) => !r.ok);
console.log(`${urls.length} URLs, ${dead.length} dead`);
