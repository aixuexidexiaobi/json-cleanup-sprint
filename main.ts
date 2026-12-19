// Entry program for the make.fun harness (program/v1, Node 22).
// It writes one text to /output/entry.txt: the source code of a
// JavaScript program that solves the JSON cleanup task — read a JSON
// array of objects from stdin, keep the first record for each id,
// sort survivors by ascending numeric id, and write the resulting
// JSON array to stdout with every field preserved.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const solution = `const fs = require('node:fs');

// Read the whole JSON array of records from stdin.
const records = JSON.parse(fs.readFileSync(0, 'utf8'));

// One pass over the input: keep the first record seen for each id,
// and drop every later record that repeats an id.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

const survivors = [...firstById.values()];

// Sort by ascending numeric id. The explicit less/greater comparison
// orders negatives and large safe integers by value, never as strings.
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

// Write exactly the resulting JSON array to stdout, nothing else.
process.stdout.write(JSON.stringify(survivors));
`;

// Fall back to /output when the harness names no output directory
// (an empty value counts as naming none, so use || rather than ??).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), solution, 'utf8');
