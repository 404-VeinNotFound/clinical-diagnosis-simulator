import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const root = process.cwd();
const schema = JSON.parse(await readFile(path.join(root, 'data/schema/case.schema.json'), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);
const settings = ['emergency', 'family-medicine', 'inpatient'];
const ids = new Set();
const counts = Object.fromEntries(settings.map((setting) => [setting, 0]));
const difficulty = Object.fromEntries(settings.map((setting) => [setting, { L1: 0, L2: 0, L3: 0, L4: 0 }]));
const specialty = {};
const sourceCounts = { taiwan: 0, eu: 0, japan: 0, korea: 0, us: 0, none: 0 };
const urls = new Map();
let errors = 0;

for (const setting of settings) {
  const dir = path.join(root, 'data/cases', setting);
  const files = (await readdir(dir)).filter((file) => file.endsWith('.json')).sort();
  for (const file of files) {
    const filePath = path.join(dir, file);
    const data = JSON.parse(await readFile(filePath, 'utf8'));
    if (!validate(data)) {
      errors += 1;
      console.error(`\n${path.relative(root, filePath)} failed schema validation:`);
      console.error(ajv.errorsText(validate.errors, { separator: '\n' }));
      continue;
    }
    if (data.setting !== setting) { errors += 1; console.error(`${file}: setting mismatch`); }
    if (ids.has(data.id)) { errors += 1; console.error(`${file}: duplicate case id ${data.id}`); }
    ids.add(data.id);
    counts[setting] += 1;
    difficulty[setting][data.difficultyLevel] += 1;
    specialty[data.primarySpecialty] = (specialty[data.primarySpecialty] ?? 0) + 1;
    const primarySource = data.sources[0];
    if (primarySource) {
      sourceCounts[primarySource.sourceRegion] += 1;
      urls.set(primarySource.url, (urls.get(primarySource.url) ?? 0) + 1);
    } else sourceCounts.none += 1;
    if (process.env.STRICT_CASE_TARGET === '1' && !primarySource) {
      errors += 1; console.error(`${file}: every case must have a primary source`);
    }
  }
}

console.log(`Cases: emergency ${counts.emergency}/1050, family-medicine ${counts['family-medicine']}/1050, inpatient ${counts.inpatient}/1050`);
for (const setting of settings) console.log(`${setting} difficulty: L1 ${difficulty[setting].L1}/260, L2 ${difficulty[setting].L2}/370, L3 ${difficulty[setting].L3}/315, L4 ${difficulty[setting].L4}/105`);
console.log(`Primary specialties: ${Object.entries(specialty).sort().map(([k,v]) => `${k}=${v}`).join(', ')}`);
console.log(`Primary sources: Taiwan ${sourceCounts.taiwan}, EU ${sourceCounts.eu}, Japan ${sourceCounts.japan}, Korea ${sourceCounts.korea}, US ${sourceCounts.us}, none ${sourceCounts.none} (target 60:10:10:10:10)`);
console.log(`Unique primary source URLs: ${urls.size}; cases sharing a URL used >=5 times: ${[...urls.values()].filter((v) => v >= 5).reduce((a,b)=>a+b,0)}`);

if (process.env.STRICT_CASE_TARGET === '1') {
  for (const setting of settings) if (counts[setting] !== 1050) { errors += 1; console.error(`${setting} must have exactly 1050 cases`); }
}
if (errors) { console.error(`Case validation failed with ${errors} error(s).`); process.exit(1); }
console.log('Case validation passed.');
