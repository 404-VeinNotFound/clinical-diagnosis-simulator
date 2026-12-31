import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

// Usage: node scripts/generate-expansion-cases.mjs data/expansion/batch-XX.json
// Spec format: { batch, cases: [full or compact case specs] }
// Compact spec required: id, setting, title, chiefComplaint, difficultyLevel,
// primarySpecialty, secondarySpecialties, ageRange, sex, diagnosis{id,name,englishName,keyClues},
// differentials[4], history[5 strings or objects], examination[4], investigations[6],
// management{immediate[],disposition,...}, explanation, sources[1], vitals, tags, presentationType
const input = process.argv[2];
if (!input) throw new Error('Missing spec file');
const spec = JSON.parse(await readFile(input, 'utf8'));
const historyIds = ['pain', 'onset', 'pmh', 'travel', 'associated'];
const historyLabels = ['主要症狀特徵', '發病時間與經過', '過去病史與用藥', '暴露與接觸史', '其他伴隨症狀'];
const examIds = ['cardiopulm', 'abdomen', 'neuro', 'skin'];
const examLabels = ['心肺與生命徵象評估', '腹部與局部檢查', '神經與意識檢查', '皮膚、咽喉與四肢檢查'];
const costs = [15, 15, 10, 15, 20, 25];

function action(item, index, ids, labels, cost) {
  if (typeof item === 'string') return { id: ids[index] ?? `item-${index + 1}`, label: labels[index] ?? `項目 ${index + 1}`, cost, result: item };
  return { id: item.id ?? ids[index] ?? `item-${index + 1}`, label: item.label ?? labels[index] ?? `項目 ${index + 1}`, cost: item.cost ?? cost, result: item.result };
}

for (const item of spec.cases) {
  const difficulty = item.difficultyLevel === 'L1' ? 'foundation' : item.difficultyLevel === 'L2' ? 'intermediate' : 'advanced';
  const clinicalCase = {
    id: item.id,
    version: 1,
    setting: item.setting,
    title: item.title,
    chiefComplaint: item.chiefComplaint,
    difficulty,
    difficultyLevel: item.difficultyLevel,
    primarySpecialty: item.primarySpecialty,
    secondarySpecialties: item.secondarySpecialties ?? [],
    audienceTracks: item.audienceTracks ?? ['physician', 'nurse', 'other-clinical-staff'],
    presentationType: item.presentationType ?? 'clinical-presentation',
    targetRoles: ['physician', 'nurse', 'other-clinical-staff'],
    tags: item.tags ?? [item.primarySpecialty],
    patient: {
      ageRange: item.ageRange,
      sex: item.sex ?? 'any',
      background: item.background ?? [],
      medications: item.medications ?? [],
      allergies: item.allergies ?? [],
    },
    presentation: {
      initial: item.initial ?? item.chiefComplaint,
      vitals: item.vitals ?? { temp: [36.4, 37.2], hr: [70, 95], sbp: [110, 135], dbp: [65, 85], spo2: [96, 99], rr: [14, 20] },
      history: item.history.map((entry, index) => action(entry, index, historyIds, historyLabels, 5)),
      examination: item.examination.map((entry, index) => action(entry, index, examIds, examLabels, 10)),
      timeline: item.timeline ?? [],
    },
    differentials: item.differentials,
    diagnosis: item.diagnosis,
    investigations: item.investigations.map((entry, index) => ({
      id: entry.id ?? `test-${index + 1}`,
      name: entry.name,
      category: entry.category ?? 'laboratory',
      priority: entry.priority ?? (index < 2 ? 'essential' : 'useful'),
      cost: entry.cost ?? costs[index] ?? 15,
      timeMinutes: entry.timeMinutes ?? 30,
      result: entry.result,
      interpretation: entry.interpretation ?? '需結合臨床表現與其他檢查判讀，不能單獨作為診斷依據。',
    })),
    management: item.management,
    explanation: item.explanation,
    scoring: { actionPoints: 100 },
    sources: item.sources,
    provenance: {
      origin: 'synthetic',
      deidentified: true,
      transformationNotes: `Expansion batch ${spec.batch ?? 'unknown'}; original synthetic case based on cited source facts, not copied from a real patient record.`,
    },
    review: {
      status: 'needs-review',
      reviewers: [],
      notes: 'AI-generated expansion case; requires independent AI expert review (clinical_expert_reviewer skill) before entering the final pool. Not human-reviewed.',
    },
  };
  const dir = path.join(process.cwd(), 'data/cases', item.setting);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, `${item.id}.json`), `${JSON.stringify(clinicalCase, null, 2)}\n`);
}
console.log(`Generated ${spec.cases.length} cases from ${input}`);
