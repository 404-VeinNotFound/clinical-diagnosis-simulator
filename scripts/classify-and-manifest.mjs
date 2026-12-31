import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const settings = ['emergency', 'family-medicine', 'inpatient'];
const tracks = [
  ['ophthalmology', ['眼', '視力', '視網膜', '青光眼', '結膜']],
  ['ent', ['耳', '鼻', '喉', '扁桃', '咽', '聽力', '會厭']],
  ['dermatology', ['皮膚', '皮疹', '蕁麻疹', '疱疹', '水泡', '搔癢', '壓傷', '癬']],
  ['obstetrics-gynecology', ['婦', '懷孕', '產後', '子宮', '卵巢', '月經', '陰道', '骨盆腔', '胎盤', '子癲']],
  ['pediatrics', ['兒科', '兒童', '嬰兒', '幼兒', '新生兒', '青少年', '川崎', '哮吼', '細支氣管炎']],
  ['psychiatry', ['精神', '憂鬱', '焦慮', '躁症', '思覺失調', '自殺', '恐慌', '失眠', '酒精使用', '僵直症']],
  ['urology', ['泌尿', '尿滯留', '前列腺', '攝護腺', '睪丸', '陰莖', '腎絞痛', '膀胱']],
  ['orthopedics', ['骨折', '骨關節', '肌肉骨骼', '下背痛', '五十肩', '旋轉肌', '足底', '髖部', '膝骨']],
  ['rheumatology', ['風濕', '關節炎', '痛風', '血管炎', '自體免疫', '纖維肌痛']],
  ['hematology-oncology', ['貧血', '血小板', '癌症', '腫瘤', '化療', '白血球', '凝血', '輸血', '骨髓']],
  ['medication-safety', ['藥物安全', '藥物不良反應', '藥物交互作用', '用藥錯誤', '中毒', '過量', '抗生素相關', '藥物熱']],
  ['critical-care', ['重症', '加護', 'ICU', '呼吸衰竭', '呼吸器', '麻醉', 'ARDS', '休克', '惡性高熱']],
  ['nephrology', ['腎臟', '腎損傷', '透析', '蛋白尿', '血尿', '高血鉀', '低血鈉', '電解質']],
  ['endocrinology', ['糖尿病', '甲狀腺', '內分泌', '代謝', '血糖', '肥胖', '血脂', '腎上腺', '副甲狀腺', '酮酸']],
  ['cardiology', ['心臟', '心肌', '心衰', '心房顫動', '心律', '胸痛', '高血壓', '主動脈', '心包', '肺栓塞']],
  ['pulmonology', ['胸腔', '肺炎', '氣喘', 'COPD', '肺', '呼吸困難', '低血氧', '氣胸']],
  ['gastroenterology', ['腸胃', '肝', '膽', '胰', '腹痛', '消化', '潰瘍', '腸阻塞', '腹瀉', '便秘']],
  ['neurology', ['神經', '中風', '腦', '頭痛', '眩暈', '失智', '癲癇', '無力', '譫妄', '顫抖']],
  ['infectious-disease', ['感染', '敗血', '發燒', '結核', '病毒', '細菌', '登革', '流感', '梅毒', '淋病']],
  ['surgery', ['外科', '術後', '手術', '傷口', '吻合口', '疝氣', '闌尾', '造口', '瘻管']],
  ['emergency', ['急診', '外傷', '氣道', '溺水', '電擊', '蛇咬', '燒傷']],
  ['family-medicine', ['家醫', '預防', '篩檢', '疫苗', '老年', '慢性', '健康', '戒菸']],
];

function specialties(data) {
  const haystack = [data.title, data.chiefComplaint, data.diagnosis.name, data.diagnosis.englishName ?? '', ...(data.tags ?? [])].join(' ').toLowerCase();
  const scored = tracks.map(([id, keywords], index) => ({
    id,
    index,
    score: keywords.reduce((sum, keyword) => sum + (haystack.includes(keyword.toLowerCase()) ? Math.max(1, keyword.length) : 0), 0),
  })).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || a.index - b.index);
  if (!scored.length) {
    const fallback = data.setting === 'emergency' ? 'emergency' : data.setting === 'family-medicine' ? 'family-medicine' : 'surgery';
    return { primarySpecialty: fallback, secondarySpecialties: [] };
  }
  return {
    primarySpecialty: scored[0].id,
    secondarySpecialties: scored.slice(1, 4).map((item) => item.id),
  };
}

function complexity(data) {
  const text = [data.title, data.chiefComplaint, data.explanation, ...(data.tags ?? [])].join(' ');
  let score = data.difficulty === 'foundation' ? 0 : data.difficulty === 'intermediate' ? 35 : 70;
  score += Math.min(15, (data.differentials?.length ?? 0) * 2);
  score += Math.min(10, (data.investigations?.length ?? 0));
  if (/非典型|罕見|複雜|多重|休克|衰竭|危象|重症|併發|交互作用|抗凝|免疫抑制|化療/.test(text)) score += 18;
  if (/典型|常見|輕症|早期|常規|篩檢|衛教/.test(text)) score -= 15;
  return score;
}

function regionFromUrl(url) {
  const host = new URL(url).hostname.toLowerCase();
  if (host.endsWith('.tw') || host.includes('taiwan') || host.includes('ntuh') || host.includes('cgmh') || host.includes('tsem')) return 'taiwan';
  if (/(^|\.)(cdc|fda|nih|ahrq|acc|aha|idsa|diabetes|ncbi|nih)\.(gov|org)$/.test(host) || host.endsWith('.edu')) return 'us';
  if (host.endsWith('.jp') || host.includes('jstage') || host.includes('pmda') || host.includes('mhlw')) return 'japan';
  if (host.endsWith('.kr') || host.includes('koreamed') || host.includes('kdca') || host.includes('mfds')) return 'korea';
  return 'eu';
}

const all = [];
for (const setting of settings) {
  const dir = path.join(root, 'data/cases', setting);
  const files = (await readdir(dir)).filter((file) => file.endsWith('.json')).sort();
  const entries = [];
  for (const file of files) {
    const filePath = path.join(dir, file);
    const data = JSON.parse(await readFile(filePath, 'utf8'));
    entries.push({ file, filePath, data });
  }
  // Existing 200/setting target distribution; expansion batches fill remaining quotas.
  // If a setting already exceeds 200, preserve assigned levels and classify only missing by old difficulty.
  const unassigned = entries.filter(({ data }) => !data.difficultyLevel);
  if (entries.length <= 200 && unassigned.length === entries.length) {
    const sorted = [...entries].sort((a, b) => complexity(a.data) - complexity(b.data) || a.data.id.localeCompare(b.data.id));
    const quotas = [['L1', 50], ['L2', 70], ['L3', 60], ['L4', 20]];
    let cursor = 0;
    for (const [level, count] of quotas) {
      for (let i = 0; i < count; i += 1) sorted[cursor++].data.difficultyLevel = level;
    }
  } else {
    for (const { data } of unassigned) {
      data.difficultyLevel = data.difficulty === 'foundation' ? 'L1' : data.difficulty === 'intermediate' ? 'L2' : 'L3';
    }
  }
  for (const entry of entries) {
    const { data } = entry;
    if (!data.primarySpecialty) Object.assign(data, specialties(data));
    data.secondarySpecialties ??= [];
    data.audienceTracks ??= data.targetRoles ?? ['physician', 'nurse', 'other-clinical-staff'];
    data.presentationType ??= data.setting === 'inpatient' ? 'inpatient-complication' : 'clinical-presentation';
    for (const source of data.sources ?? []) {
      if (!['taiwan', 'eu', 'japan', 'korea', 'us'].includes(source.sourceRegion)) {
        source.sourceRegion = regionFromUrl(source.url);
        source.notes = [source.notes, 'Source region reclassified 2026-12-31; verify publisher region during source strengthening.'].filter(Boolean).join(' ');
      }
    }
    await writeFile(entry.filePath, `${JSON.stringify(data, null, 2)}\n`);
    all.push({
      id: data.id,
      path: `../data/cases/${setting}/${entry.file}`,
      setting,
      difficultyLevel: data.difficultyLevel,
      primarySpecialty: data.primarySpecialty,
      secondarySpecialties: data.secondarySpecialties,
      ageRange: data.patient.ageRange,
      diagnosis: data.diagnosis,
      reviewStatus: data.review.status,
    });
  }
}
all.sort((a, b) => a.id.localeCompare(b.id));
await writeFile(path.join(root, 'src/case-manifest.json'), `${JSON.stringify(all, null, 2)}\n`);
console.log(`Classified ${all.length} cases and wrote src/case-manifest.json`);
