// The Funniest One-Line Excuse for Forgetting a Birthday entry
// (Node 22, standard library only): the entry is the entry.txt beside
// this file, and this program writes it verbatim to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 200 characters, one line; this
// entry is exactly one line, 140 characters.
//
// Why this line: it is a specific, lived scene rather than a generic
// "my calendar failed me" excuse — 47 messages in the group chat, the
// confident assumption that one of them must be mine, and the punchline
// that the only contribution was confidence. It sounds like something
// a real person would actually confess, it is self-deprecating rather
// than blaming a phone, and the number makes it feel true.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = new URL('./entry.txt', import.meta.url);
const entry = readFileSync(entryPath, 'utf8');
// Count Unicode code points, not UTF-16 units, so an astral character
// in a future edit cannot slip past the 200-character gate.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`entry is ${charCount} characters, outside the 1-200 gate`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error('entry must be exactly one line with no line breaks');
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
