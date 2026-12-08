#!/usr/bin/env node
// Generates PNG icons (no dependencies) + an SVG source. Run: node tools/make-icons.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'icons');
mkdirSync(out, { recursive: true });

/* ---- tiny vector description of a bold "ñ" (unit square, y down) ---- */
const BG = [194, 65, 12]; // #c2410c
const FG = [255, 248, 241];
const ACC = [253, 186, 116];
// Strokes: capsules a->b with width w
const strokes = [
  // n: left stem, arch, right stem
  { pts: [[0.30, 0.78], [0.30, 0.50]], w: 0.095 },
  { pts: [[0.30, 0.56], [0.33, 0.50], [0.40, 0.46], [0.50, 0.45], [0.60, 0.46], [0.67, 0.50], [0.70, 0.58], [0.70, 0.78]], w: 0.095 },
  // tilde above
  { pts: [[0.27, 0.30], [0.33, 0.24], [0.40, 0.22], [0.47, 0.25], [0.54, 0.29], [0.61, 0.30], [0.68, 0.26], [0.73, 0.21]], w: 0.075, color: ACC },
];
function distSeg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
function glyphColor(x, y, scale, cx = 0.5, cy = 0.5) {
  // map pixel to glyph space with scaling around center
  const gx = (x - cx) / scale + 0.5, gy = (y - cy) / scale + 0.5;
  for (const s of strokes) {
    for (let i = 0; i < s.pts.length - 1; i++) {
      if (distSeg(gx, gy, ...s.pts[i], ...s.pts[i + 1]) <= s.w / 2) return s.color || FG;
    }
  }
  return null;
}

function render(size, { maskable, scale }) {
  const SS = 3; // supersampling
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const r = 0.22; // corner radius for "any" icons
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      let R = 0, G = 0, B = 0, A = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
        const u = (x + (sx + 0.5) / SS) / size, v = (y + (sy + 0.5) / SS) / size;
        let inside = true;
        if (!maskable) { // rounded square mask
          const qx = Math.abs(u - 0.5) - (0.5 - r), qy = Math.abs(v - 0.5) - (0.5 - r);
          inside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) <= r;
        }
        if (!inside) continue;
        const g = glyphColor(u, v, scale);
        const c = g || BG;
        R += c[0]; G += c[1]; B += c[2]; A += 255;
      }
      const n = SS * SS, o = y * (size * 4 + 1) + 1 + x * 4;
      const a = A / n;
      raw[o] = a ? Math.round(R / (A / 255)) : 0;
      raw[o + 1] = a ? Math.round(G / (A / 255)) : 0;
      raw[o + 2] = a ? Math.round(B / (A / 255)) : 0;
      raw[o + 3] = Math.round(a);
    }
  }
  return png(size, size, raw);
}
function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, raw) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const files = {
  'icon-192.png': render(192, { maskable: false, scale: 1 }),
  'icon-512.png': render(512, { maskable: false, scale: 1 }),
  // maskable: full-bleed background, glyph inside the central 80% safe zone
  'icon-maskable-192.png': render(192, { maskable: true, scale: 0.78 }),
  'icon-maskable-512.png': render(512, { maskable: true, scale: 0.78 }),
  'apple-touch-icon.png': render(180, { maskable: true, scale: 0.85 }),
};
for (const [n, b] of Object.entries(files)) writeFileSync(join(out, n), b);

const path = (s) => s.pts.map((p, i) => (i ? 'L' : 'M') + (p[0] * 512).toFixed(1) + ' ' + (p[1] * 512).toFixed(1)).join(' ');
const hex = (c) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
writeFileSync(join(out, 'icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="113" fill="${hex(BG)}"/>${strokes.map((s) => `<path d="${path(s)}" fill="none" stroke="${hex(s.color || FG)}" stroke-width="${(s.w * 512).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>\n`);
console.log('icons written to', out);
