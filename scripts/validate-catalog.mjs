import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const expected = {
  emergency: { existing: 15, selected: 185 },
  'family-medicine': { existing: 3, selected: 197 },
  inpatient: { existing: 0, selected: 200 },
};

function selectedCases(setting, data) {
  if (setting === 'emergency') return data.newCases;
  if (setting === 'family-medicine') return data.selected;
  return data;
}

let errors = 0;
for (const [setting, target] of Object.entries(expected)) {
  const file = path.join(root, 'data/case-catalog', `${setting}.json`);
  const data = JSON.parse(await readFile(file, 'utf8'));
  const selected = selectedCases(setting, data);
  const total = target.existing + selected.length;
  const ids = selected.map((item) => item.id).filter(Boolean);
  const uniqueIds = new Set(ids);
  console.log(`${setting}: existing ${target.existing} + catalog ${selected.length} = ${total}/200`);
  if (selected.length !== target.selected || total !== 200) {
    console.error(`${setting}: expected ${target.selected} catalog cases and 200 total`);
    errors += 1;
  }
  if (ids.length !== selected.length || uniqueIds.size !== ids.length) {
    console.error(`${setting}: catalog case ids must be present and unique`);
    errors += 1;
  }
}

if (errors) process.exit(1);
console.log('Case catalog validation passed.');
