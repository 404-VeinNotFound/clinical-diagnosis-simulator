import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const html = await readFile(path.join(root, 'legacy/prototype.html'), 'utf8');

function slice(start, end) {
  return html.slice(html.indexOf(start), html.indexOf(end));
}

const context = {};
vm.createContext(context);
vm.runInContext(
  `${slice('const DISEASE_DB', 'const SURNAMES')}
   ${slice('const HISTORY_META', 'const RANKS')}
   globalThis.__data = { DISEASE_DB, HISTORY_META, PHYSICAL_META, LABS_META };`,
  context,
);

const { DISEASE_DB, HISTORY_META, PHYSICAL_META, LABS_META } = context.__data;
const familyMedicineIds = new Set(['zoster', 'ida', 'gout']);
const byId = new Map(DISEASE_DB.map((disease) => [disease.id, disease]));

for (const disease of DISEASE_DB) {
  const setting = familyMedicineIds.has(disease.id) ? 'family-medicine' : 'emergency';
  const id = `${setting}-${disease.id.replaceAll('_', '-')}-001`;
  const output = {
    id,
    version: 1,
    setting,
    title: disease.name,
    chiefComplaint: disease.cc,
    difficulty: 'intermediate',
    targetRoles: ['physician', 'nurse', 'other-clinical-staff'],
    tags: [disease.specialty],
    patient: {
      ageRange: disease.ageRange,
      sex: disease.genderBias === 'M' ? 'male' : disease.genderBias === 'F' ? 'female' : 'any',
      background: [],
      medications: [],
      allergies: [],
    },
    presentation: {
      initial: disease.cc,
      vitals: disease.vitals,
      history: HISTORY_META.map((item) => ({
        id: item.key,
        label: item.label,
        cost: item.cost,
        result: disease.history[item.key],
      })),
      examination: PHYSICAL_META.map((item) => ({
        id: item.key,
        label: item.label,
        cost: item.cost,
        result: disease.physical[item.key],
      })),
      timeline: [],
    },
    differentials: disease.differentials.map((diffId) => ({
      id: diffId,
      name: byId.get(diffId)?.name ?? diffId,
      mustNotMiss: false,
    })),
    diagnosis: {
      id: disease.id,
      name: disease.name,
      englishName: disease.en,
      keyClues: disease.keyClues,
    },
    investigations: LABS_META.map((item) => ({
      id: item.key,
      name: item.label,
      category: item.key === 'ecg' || item.key === 'cxr' || item.key === 'imaging' ? 'imaging' : 'laboratory',
      priority: disease.labs[item.key].abnormal ? 'essential' : 'optional',
      cost: item.cost,
      result: disease.labs[item.key].text,
      interpretation: disease.labs[item.key].abnormal ? '原型標記為異常；正式版需重新判讀。' : '原型標記為正常；正式版需重新判讀。',
    })),
    management: {
      immediate: [disease.treatment],
      avoid: [],
      consultation: [disease.specialty],
      disposition: '待依新版玩法與臨床 review 補齊',
      followUp: [],
      redFlags: disease.keyClues,
    },
    explanation: disease.explanation,
    scoring: { actionPoints: 100 },
    sources: [],
    provenance: {
      origin: 'migrated-prototype',
      transformationNotes: '由單檔 HTML 原型自動遷移；尚未補上可信來源與人工醫學 review。',
      deidentified: true,
    },
    review: {
      status: 'needs-review',
      reviewers: [],
      notes: '遷移病例，正式發布前需補來源並完成人工醫學 review。',
    },
  };

  const dir = path.join(root, 'data/cases', setting);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${id}.json`), `${JSON.stringify(output, null, 2)}\n`);
}

console.log(`Migrated ${DISEASE_DB.length} legacy cases.`);
