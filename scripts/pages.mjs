import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const collections = [
  'members',
  'researches',
  'publications',
  'courses',
  'events',
  'projects',
  'vacancies',
  'awards',
];
for (const name of collections) {
  const records = JSON.parse(readFileSync(`dist/data/${name}.json`, 'utf8'));
  if (
    !Array.isArray(records) ||
    records.some((record) => !record.id) ||
    new Set(records.map((record) => record.id)).size !== records.length
  ) {
    throw new Error(`Expected an array of records with unique IDs in ${name}`);
  }
}

// Pages serves directory indexes on direct visits and refreshes.
for (const route of [
  'people',
  'research',
  'publications',
  'teaching',
  'events',
  'projects',
  'vacancies',
  'awards',
]) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${route}/index.html`);
}
