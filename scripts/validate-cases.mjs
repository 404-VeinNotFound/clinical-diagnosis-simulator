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
let sourceCounts = { taiwan: 0, global: 0 };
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
    if (data.setting !== setting) {
      errors += 1;
      console.error(`${file}: setting ${data.setting} does not match directory ${setting}`);
    }
    if (ids.has(data.id)) {
      errors += 1;
      console.error(`${file}: duplicate case id ${data.id}`);
    }
    ids.add(data.id);
    counts[setting] += 1;

    const primarySource = data.sources[0];
    if (primarySource?.sourceRegion === 'taiwan') sourceCounts.taiwan += 1;
    if (primarySource?.sourceRegion === 'global') sourceCounts.global += 1;
    if (data.review.status === 'published' && data.sources.length === 0) {
      errors += 1;
      console.error(`${file}: published cases must have at least one source`);
    }
  }
}

console.log(`Cases: emergency ${counts.emergency}/200, family-medicine ${counts['family-medicine']}/200, inpatient ${counts.inpatient}/200`);
console.log(`Primary sources: Taiwan ${sourceCounts.taiwan}, global ${sourceCounts.global} (target ratio 80:20 among sourced published cases)`);

if (errors) {
  console.error(`Case validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('Case validation passed.');
