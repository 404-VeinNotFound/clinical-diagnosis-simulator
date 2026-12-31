import type { CaseManifestEntry, ClinicalCase } from './types';

export type DifficultyFilter = 'all' | 'L1' | 'L2' | 'L3' | 'L4';
export type AgeFilter = 'all' | 'pediatric' | 'adult' | 'older-adult';

export interface SpecialtyTrack {
  id: string;
  label: string;
  keywords: string[];
}

export const specialtyTracks: SpecialtyTrack[] = [
  { id: 'emergency', label: '急診醫學', keywords: ['急診', '休克', '中毒', '外傷', 'trauma-special', '氣道'] },
  { id: 'family-medicine', label: '家醫／一般內科', keywords: ['家醫', '預防', '篩檢', '疫苗', '老年', '慢性病', '健康'] },
  { id: 'cardiology', label: '心臟內科', keywords: ['心臟', '心肌', '心衰', '心房顫動', '心律', '胸痛', '高血壓', '主動脈', '心包', 'cardio'] },
  { id: 'pulmonology', label: '胸腔內科', keywords: ['胸腔', '肺炎', '氣喘', 'COPD', '肺', '呼吸', '喘', '低血氧'] },
  { id: 'gastroenterology', label: '腸胃肝膽科', keywords: ['腸胃', '肝', '膽', '胰', '腹', '消化', '潰瘍', '腸', 'abdomen'] },
  { id: 'nephrology', label: '腎臟科', keywords: ['腎', '透析', '蛋白尿', '血尿', '電解質', '高血鉀', '低血鈉'] },
  { id: 'endocrinology', label: '內分泌與新陳代謝', keywords: ['糖尿病', '甲狀腺', '內分泌', '代謝', '血糖', '肥胖', '血脂', '腎上腺', '副甲狀腺'] },
  { id: 'infectious-disease', label: '感染科', keywords: ['感染', '敗血', '發燒', '肺炎', '結核', '病毒', '細菌', 'infection', 'sepsis'] },
  { id: 'neurology', label: '神經內科', keywords: ['神經', '中風', '腦', '頭痛', '眩暈', '失智', '癲癇', '無力', '譫妄'] },
  { id: 'hematology-oncology', label: '血液腫瘤科', keywords: ['血液', '貧血', '血小板', '癌', '腫瘤', '化療', '白血球', '凝血', '輸血'] },
  { id: 'rheumatology', label: '風濕免疫科', keywords: ['風濕', '免疫', '關節炎', '痛風', '血管炎', '自體免疫'] },
  { id: 'surgery', label: '一般外科／術後照護', keywords: ['外科', '術後', '手術', '傷口', '吻合口', '疝氣', '闌尾', '腸阻塞'] },
  { id: 'orthopedics', label: '骨科與運動醫學', keywords: ['骨', '骨折', '關節', '肌肉骨骼', '下背痛', '肩', '膝', '髖', '足'] },
  { id: 'urology', label: '泌尿科', keywords: ['泌尿', '尿', '前列腺', '攝護腺', '睪丸', '陰莖', '結石'] },
  { id: 'obstetrics-gynecology', label: '婦產科', keywords: ['婦', '懷孕', '產', '子宮', '卵巢', '月經', '陰道', '骨盆腔'] },
  { id: 'pediatrics', label: '小兒科', keywords: ['兒科', '兒童', '嬰兒', '幼兒', '新生兒', '青少年'] },
  { id: 'psychiatry', label: '精神科', keywords: ['精神', '憂鬱', '焦慮', '躁', '思覺失調', '自殺', '恐慌', '失眠', '酒精'] },
  { id: 'ophthalmology', label: '眼科', keywords: ['眼', '視力', '視網膜', '青光眼', '結膜'] },
  { id: 'ent', label: '耳鼻喉科', keywords: ['耳', '鼻', '喉', '扁桃', '咽', '聽力'] },
  { id: 'dermatology', label: '皮膚科', keywords: ['皮膚', '皮疹', '蕁麻疹', '疱疹', '水泡', '搔癢', '壓傷'] },
  { id: 'critical-care', label: '麻醉、重症與呼吸治療', keywords: ['重症', '加護', 'ICU', '呼吸衰竭', '呼吸器', '麻醉', 'ARDS', '休克'] },
  { id: 'medication-safety', label: '藥物安全與臨床藥學', keywords: ['藥物', '用藥', '藥物安全', '藥物不良反應', '交互作用', '中毒', '抗生素相關'] },
];

export function difficultyLevel(clinicalCase: Pick<ClinicalCase, 'difficultyLevel'> | CaseManifestEntry): Exclude<DifficultyFilter, 'all'> {
  return clinicalCase.difficultyLevel;
}

export function caseMatchesSpecialty(clinicalCase: ClinicalCase | CaseManifestEntry, specialtyId: string): boolean {
  if (specialtyId === 'all') return true;
  return clinicalCase.primarySpecialty === specialtyId || clinicalCase.secondarySpecialties.includes(specialtyId);
}

export function caseMatchesAge(clinicalCase: ClinicalCase | CaseManifestEntry, age: AgeFilter): boolean {
  const [min, max] = 'patient' in clinicalCase ? clinicalCase.patient.ageRange : clinicalCase.ageRange;
  if (age === 'all') return true;
  if (age === 'pediatric') return min < 18;
  if (age === 'adult') return max >= 18 && min < 65;
  return max >= 65;
}
