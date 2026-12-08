#!/usr/bin/env node
// Regenerates the precache list and cache VERSION (content hash) in sw.js.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const include = ['index.html', 'manifest.webmanifest', 'css', 'js', 'data', 'icons'];
const list = [];
for (const i of include) {
  const st = statSync(join(root, i));
  if (st.isDirectory()) (function w(p) { readdirSync(join(root, p)).sort().forEach((f) => { const q = join(p, f); statSync(join(root, q)).isDirectory() ? w(q) : list.push(q.split('\\').join('/')); }); })(i);
  else list.push(i);
}
const hash = createHash('sha256');
list.forEach((f) => hash.update(f).update(readFileSync(join(root, f))));
const version = hash.digest('hex').slice(0, 10);
const entries = ['./', ...list.map((f) => './' + f)];
let sw = readFileSync(join(root, 'sw.js'), 'utf8');
sw = sw.replace(/const VERSION = '[^']*';/, `const VERSION = '${version}';`);
sw = sw.replace(/\/\*PRECACHE-START\*\/[\s\S]*\/\*PRECACHE-END\*\//, `/*PRECACHE-START*/\n${entries.map((e) => `'${e}'`).join(',\n')}\n/*PRECACHE-END*/`);
writeFileSync(join(root, 'sw.js'), sw);
console.log(`sw.js updated: version ${version}, ${entries.length} precached entries`);
