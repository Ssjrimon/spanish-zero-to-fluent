// Low-level parser for the TSX-like canvas file: turns it into a tree of
// sections with ordered blocks (text, list, table, steps).
import { readFileSync } from 'node:fs';

export function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

const jsonArrLine = (line) => {
  let l = line.trim();
  if (l.endsWith(',')) l = l.slice(0, -1);
  return JSON.parse(l);
};

export function parseTree(src) {
  const lines = src.split(/\r?\n/);
  const root = { heading: '(root)', attrs: {}, blocks: [], children: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  let i = 0;
  // Skip the preamble up to the <Page ...> start of the course body.
  while (i < lines.length && !lines[i].startsWith('<Page')) i++;

  while (i < lines.length) {
    const line = lines[i];
    // The resource library section is generated from RESOURCES; stop here.
    if (/^<Section\s*$/.test(line) && /id="resource-library"/.test(lines[i + 1] || '')) break;

    // <Section ...>  (attributes may span lines for the resource section)
    if (/^<Section\b/.test(line)) {
      let header = line;
      let j = i;
      while (!/>\s*$/.test(header) || (/^<Section\s*$/.test(header))) {
        j++;
        header += '\n' + lines[j];
        if (/^>\s*$/.test(lines[j]) || /^>$/.test(lines[j])) break;
      }
      const hm = header.match(/heading="((?:[^"\\]|\\.)*)"/);
      const idm = header.match(/\bid="([^"]*)"/);
      const sec = {
        heading: decode(hm ? JSON.parse('"' + hm[1] + '"') : ''),
        id: idm ? idm[1] : null,
        blocks: [],
        children: [],
        line: i + 1,
      };
      top().children.push(sec);
      // self-closing Sections don't occur; the resource section has multi-line header.
      stack.push(sec);
      i = j + 1;
      continue;
    }
    if (/^<\/Section>/.test(line)) {
      stack.pop();
      i++;
      continue;
    }

    // <Text>...</Text>
    if (/^<Text>/.test(line)) {
      let buf = line.replace(/^<Text>/, '');
      let j = i;
      while (!/<\/Text>\s*$/.test(buf)) {
        j++;
        buf += '\n' + lines[j];
      }
      buf = buf.replace(/<\/Text>\s*$/, '');
      top().blocks.push({ type: 'text', text: decode(buf.replace(/\s*\n\s*/g, ' ').trim()) });
      i = j + 1;
      continue;
    }

    // <Table columns={[...]} rows={[ ... ]} />
    if (/^<Table\s*$/.test(line)) {
      let j = i + 1;
      const columns = jsonArrLine(lines[j].replace(/^columns=\{/, '').replace(/\}\s*$/, ''));
      j++; // rows={[
      if (!/^rows=\{\[/.test(lines[j])) throw new Error('rows expected at line ' + (j + 1));
      j++;
      const rows = [];
      while (!/^\]\}/.test(lines[j])) {
        rows.push(jsonArrLine(lines[j]).map(decode));
        j++;
      }
      top().blocks.push({ type: 'table', columns: columns.map(decode), rows });
      i = j + 2; // skip ]} and />
      continue;
    }

    // <BulletList items={[ ... ]} />
    if (/^<BulletList\s*$/.test(line)) {
      let j = i + 2;
      const items = [];
      while (!/^\]\}/.test(lines[j])) {
        let l = lines[j].trim();
        if (l.endsWith(',')) l = l.slice(0, -1);
        items.push(decode(JSON.parse(l)));
        j++;
      }
      top().blocks.push({ type: 'list', items });
      i = j + 2;
      continue;
    }

    // <Steps steps={[ { title: "..", detail: ".." }, ]} />
    if (/^<Steps\s*$/.test(line)) {
      let j = i + 2;
      const steps = [];
      while (!/^\]\}/.test(lines[j])) {
        const m = lines[j].match(/title:\s*("(?:[^"\\]|\\.)*"),\s*detail:\s*("(?:[^"\\]|\\.)*")/);
        if (m) steps.push({ title: decode(JSON.parse(m[1])), detail: decode(JSON.parse(m[2])) });
        j++;
      }
      top().blocks.push({ type: 'steps', steps });
      i = j + 2;
      continue;
    }

    i++;
  }
  return root;
}

export function walk(sec, fn, depth = 0) {
  fn(sec, depth);
  for (const c of sec.children) walk(c, fn, depth + 1);
}
