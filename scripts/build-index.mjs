// Reads index.json and writes INDEX.md.
// Run: node scripts/build-index.mjs

import { readFileSync, writeFileSync } from 'node:fs';

// Base paths: change them here, once.
const NOTES_BASE =
  'https://github.com/itsarman001/learning-in-public/blob/main/interview-prep/dsa/practice/leetcode';
const CODE_BASE = './' + encodeURIComponent('Data Structures & Algorithms');

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const data = JSON.parse(readFileSync('index.json', 'utf8'));

const sections = data.map(({ section, dir, items }) => {
  const rows = items.map(({ id, title, diff, code, notes }) => {
    // `notes` is an optional override for the notes filename (without .md)
    const notesFile = notes ?? `${id}-${slugify(title)}`;
    const notesUrl = `${NOTES_BASE}/${dir}/${notesFile}.md`;
    const codeUrl = `${CODE_BASE}/${code}`;
    return `| ${id} | ${title} | ${diff} | [notes](${notesUrl}) | [code](${codeUrl}) |`;
  });

  return [
    `### ${section}`,
    '',
    '| # | Problem | Difficulty | Notes | Code |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
  ].join('\n');
});

const out = [
  '# Solutions Index',
  '',
  '> Generated from `index.json` by `scripts/build-index.mjs`. Do not edit by hand.',
  '',
  sections.join('\n\n'),
  '',
].join('\n');

writeFileSync('INDEX.md', out);
console.log(`INDEX.md written (${data.reduce((n, s) => n + s.items.length, 0)} problems)`);
