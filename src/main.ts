import '@fortawesome/fontawesome-free/css/all.min.css';
import './styles.css';
import { caseCounts, caseManifest, casesBySetting, loadCase } from './cases';
import { ShuffleBag } from './random';
import { scoreDiagnosis} from './scoring';
import { caseMatchesAge, caseMatchesSpecialty, difficultyLevel, specialtyTracks } from './settings';
import type { AgeFilter, DifficultyFilter } from './settings';
import type { ActionItem, CaseManifestEntry, ClinicalCase, Investigation, Setting} from './types';

type SettingFilter = Setting | 'all';
type Tab = 'history' | 'physical' | 'labs' | 'notes';

interface Clue {
category: string;
title: string;
content: string;
isAbnormal: boolean;
}

const icons: Record<string, string> = {
pain: 'fa-bolt',
onset: 'fa-clock',
pmh: 'fa-file-medical',
travel: 'fa-plane',
associated: 'fa-list-check',
cardiopulm: 'fa-lungs',
abdomen: 'fa-hand-dots',
neuro: 'fa-brain',
skin: 'fa-hand-sparkles',
cbc: 'fa-droplet',
biochem: 'fa-vial',
urine: 'fa-flask',
ecg: 'fa-heart-pulse',
cxr: 'fa-x-ray',
imaging: 'fa-microscope',
};

const ranks = [
{ title: '實習醫師', minScore: 0},
{ title: '住院醫師', minScore: 300},
{ title: '總醫師', minScore: 700},
{ title: '主治醫師', minScore: 1200},
{ title: '醫療主任', minScore: 2000},
];

const surnames = ['陳', '林', '黃', '張', '李', '王', '吳', '劉', '蔡', '楊', '許', '鄭', '謝', '郭', '洪', '曾', '邱', '廖'];
const maleNames = ['志明', '冠宇', '家豪', '俊宏', '承翰', '宇軒', '建宏', '柏翰', '宗翰', '明哲', '文傑', '政宏'];
const femaleNames = ['淑芬', '雅婷', '怡君', '佳穎', '詩涵', '欣怡', '美玲', '雅雯', '佩珊', '心怡', '宜蓁', '思妤'];

const state = {
setting: 'all' as SettingFilter,
expert: false,
currentCase: null as ClinicalCase | null,
patient: { name: '', age: 0, sex: 'male' as 'male' | 'female', mrn: ''},
vitals: { hr: 75, sbp: 120, dbp: 80, temp: 36.8, spo2: 98, rr: 16},
score: 0,
streak: 0,
total: 0,
correct: 0,
maxAp: 100,
ap: 100,
used: new Set<string>(),
clues: [] as Clue[],
selectedDiagnosis: '',
recent: [] as string[],
bags: new Map<string, ShuffleBag<CaseManifestEntry>>(),
submitted: false,
started: false,
normalOptionsViewed: false,
difficulty: 'all' as DifficultyFilter,
specialty: 'all',
age: 'all' as AgeFilter,
showAbnormal: true,
};

function el<T extends HTMLElement>(id: string): T {
const element = document.getElementById(id);
if (!element) throw new Error(`Missing #${id}`);
return element as T;
}

function escapeHtml(value: string): string {
return value.replace(/[&<>'"]/g, (char) => ({
'&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
})[char]?? char);
}

function randomInt(min: number, max: number): number {
return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number): number {
return Number((Math.random() * (max - min) + min).toFixed(1));
}

function shuffled<T>(items: T[]): T[] {
const copy = [...items];
for (let i = copy.length - 1; i > 0; i -= 1) {
const j = Math.floor(Math.random() * (i + 1));
[copy[i], copy[j]] = [copy[j], copy[i]];
}
return copy;
}

function showToast(message: string, type: 'info' | 'warn' | 'success' = 'info'): void {
const colors = {
info: 'bg-slate-800 text-white border-slate-700',
warn: 'bg-amber-600 text-white border-amber-500',
success: 'bg-teal-600 text-white border-teal-500',
};
const toast = document.createElement('div');
toast.className = `px-4 py-2.5 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2 fade-in ${colors[type]}`;
toast.innerHTML = `<i class="fa-solid ${type === 'warn'? 'fa-triangle-exclamation': 'fa-circle-info'}"></i><span>${escapeHtml(message)}</span>`;
el('toast-container').appendChild(toast);
window.setTimeout(() => {
toast.style.opacity = '0';
toast.style.transition = 'opacity 0.3s';
window.setTimeout(() => toast.remove(), 300);
}, 2400);
}

function renderStats(): void {
el('stat-score').textContent = String(state.score);
el('stat-streak').textContent = String(state.streak);
el('stat-accuracy').textContent = state.total? `${Math.round((state.correct / state.total) * 100)}%`: '--%';
const rank = [...ranks].reverse().find((item) => state.score >= item.minScore)?.title?? ranks[0].title;
el('doctor-rank-badge').innerHTML = `<i class="fa-solid fa-user-doctor mr-1"></i>${rank}`;
}

function renderAp(): void {
const pct = Math.max(0, (state.ap / state.maxAp) * 100);
el('ap-text').textContent = `${state.ap} / ${state.maxAp}`;
const bar = el('ap-bar');
bar.style.width = `${pct}%`;
bar.className = `h-full rounded-full transition-all duration-300 ${pct <= 25? 'bg-rose-500': pct <= 50? 'bg-amber-500': 'bg-teal-500'}`;
}

function spendAp(cost: number): boolean {
if (state.ap < cost) {
showToast(`檢查點數不足！需要 ${cost} AP，目前剩餘 ${state.ap} AP。`, 'warn');
return false;
}
state.ap -= cost;
renderAp();
return true;
}

function addClue(category: string, title: string, content: string, isAbnormal = false): void {
state.clues.push({ category, title, content, isAbnormal});
el('clue-count-badge').textContent = String(state.clues.length);
renderNotes();
}

function setVitalStyle(id: string, rawAbnormal: boolean, flag: string, normalColor: string): void {
const abnormal = state.showAbnormal && rawAbnormal;
const card = el(`vital-card-${id}`);
const value = el(`vital-${id}`);
const flagElement = el(`vital-flag-${id}`);
card.classList.toggle('border-rose-500/80', abnormal);
card.classList.toggle('bg-rose-950/30', abnormal);
card.classList.toggle('vital-alert', abnormal);
card.classList.toggle('border-slate-800',!abnormal);
value.className = value.className.replace(/text-\w+-\d+/g, '').trim() + ` ${abnormal? 'text-rose-400': normalColor}`;
flagElement.textContent = abnormal? flag: state.showAbnormal? 'NORMAL': '';
flagElement.className = abnormal
? 'text-xs font-mono font-bold text-rose-400'
: 'text-[10px] font-mono text-slate-500';
}

function renderPatientAndVitals(): void {
if (!state.currentCase) return;
el('patient-name').textContent = state.patient.name;
el('patient-meta').textContent = `${state.patient.age} 歲 / ${state.patient.sex === 'male'? '男性': '女性'}`;
el('patient-mrn').textContent = state.patient.mrn;
el('patient-cc').textContent = state.currentCase.chiefComplaint;
el('patient-avatar').innerHTML = state.patient.sex === 'male'
? '<i class="fa-solid fa-person text-sky-600"></i>'
: '<i class="fa-solid fa-person-dress text-rose-500"></i>';
const settingLabel = state.currentCase.setting === 'emergency'
? '急診'
: state.currentCase.setting === 'family-medicine'? '家醫／門診': '住院併發症';
el('patient-setting-badge').innerHTML = `<i class="fa-solid fa-kit-medical mr-1"></i>${settingLabel}`;

const v = state.vitals;
el('vital-hr').textContent = String(v.hr);
el('vital-bp').textContent = `${v.sbp}/${v.dbp}`;
el('vital-temp').textContent = v.temp.toFixed(1);
el('vital-spo2').textContent = String(v.spo2);
el('vital-rr').textContent = String(v.rr);
setVitalStyle('hr', v.hr > 100 || v.hr < 60, v.hr > 100? '↑ HIGH': '↓ LOW', 'text-emerald-400');
setVitalStyle('bp', v.sbp < 95 || v.sbp >= 145, v.sbp < 95? '↓ LOW': '↑ HIGH', 'text-sky-400');
setVitalStyle('temp', v.temp >= 37.8 || v.temp < 35.5, v.temp >= 37.8? '↑ FEVER': '↓ LOW', 'text-amber-300');
setVitalStyle('spo2', v.spo2 < 95, '↓ HYPOXIA', 'text-cyan-400');
setVitalStyle('rr', v.rr > 20 || v.rr < 12, v.rr > 20? '↑ TACHY': '↓ LOW', 'text-purple-300');
}

function renderHistory(): void {
if (!state.currentCase) return;
const box = el('history-buttons');
box.innerHTML = '';
for (const item of state.currentCase.presentation.history?? []) {
const asked = state.used.has(`history:${item.id}`);
const button = document.createElement('button');
button.disabled = asked;
button.className = asked
? 'px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-400 border border-slate-200 cursor-default flex items-center gap-1.5'
: 'px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-300 hover:border-teal-400 shadow-sm transition-all flex items-center gap-1.5 active:scale-95';
button.innerHTML = `<i class="fa-solid ${icons[item.id]?? 'fa-comments'}"></i><span>${escapeHtml(item.label)}</span><span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">${asked? '已問': `${item.cost} AP`}</span>`;
button.addEventListener('click', () => askHistory(item));
box.appendChild(button);
}

if (!state.clues.some((clue) => clue.category === '病史詢問')) {
el('chat-log').innerHTML = `
<div class="flex items-start gap-2.5 fade-in">
<div class="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 text-xs font-bold">病患</div>
<div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-3.5 py-2.5 text-sm text-slate-700 shadow-sm max-w-[85%]">${escapeHtml(state.currentCase.chiefComplaint)}</div>
</div>
<div class="text-center text-xs text-slate-400 my-2">請點擊上方問診項目以收集更多病史資訊</div>`;
}
}

function askHistory(item: ActionItem): void {
const key = `history:${item.id}`;
if (state.used.has(key) ||!spendAp(item.cost)) return;
state.used.add(key);
const chatLog = el('chat-log');
chatLog.querySelector('.text-center')?.remove();
chatLog.insertAdjacentHTML('beforeend', `
<div class="flex items-start justify-end gap-2.5 fade-in">
<div class="bg-teal-600 text-white rounded-2xl rounded-tr-none px-3.5 py-2 text-sm shadow-sm max-w-[85%]">請問您的「${escapeHtml(item.label)}」情況如何？</div>
<div class="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 text-xs font-bold">醫師</div>
</div>
<div class="flex items-start gap-2.5 fade-in">
<div class="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 text-xs font-bold">病患</div>
<div class="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-3.5 py-2.5 text-sm text-slate-700 shadow-sm max-w-[85%] leading-relaxed">${escapeHtml(item.result)}</div>
</div>`);
chatLog.scrollTop = chatLog.scrollHeight;
addClue('病史詢問', item.label, item.result, item.result.includes(''));
renderHistory();
}

function renderPhysical(): void {
if (!state.currentCase) return;
const grid = el('physical-grid');
grid.innerHTML = '';
for (const item of state.currentCase.presentation.examination?? []) {
const done = state.used.has(`physical:${item.id}`);
const abnormal = item.result.includes('') || item.result.includes('');
const card = document.createElement('div');
card.className = done
? `p-4 rounded-xl border ${abnormal? 'bg-rose-50/50 border-rose-200': 'bg-slate-50 border-slate-200'} flex flex-col gap-2 fade-in`
: 'p-4 rounded-xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3';
card.innerHTML = done? `
<div class="flex items-center justify-between">
<span class="font-bold text-sm text-slate-800 flex items-center gap-2"><i class="fa-solid ${icons[item.id]?? 'fa-user-nurse'} ${abnormal? 'text-rose-500': 'text-teal-600'}"></i>${escapeHtml(item.label)}</span>
<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${abnormal? 'bg-rose-100 text-rose-700': 'bg-emerald-100 text-emerald-700'}">${state.showAbnormal? (abnormal? '異常發現': '正常'): '已完成'}</span>
</div>
<p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(item.result)}</p>`: `
<div class="flex items-center justify-between">
<div class="flex items-center gap-2.5">
<div class="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center"><i class="fa-solid ${icons[item.id]?? 'fa-user-nurse'}"></i></div>
<span class="font-bold text-sm text-slate-800">${escapeHtml(item.label)}</span>
</div>
<span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">-${item.cost} AP</span>
</div>
<div class="text-xs text-slate-400 flex items-center justify-between"><span>點擊執行床邊理學檢查</span><i class="fa-solid fa-chevron-right text-teal-500"></i></div>`;
if (!done) card.addEventListener('click', () => performPhysical(item));
grid.appendChild(card);
}
}

function performPhysical(item: ActionItem): void {
const key = `physical:${item.id}`;
if (state.used.has(key) ||!spendAp(item.cost)) return;
state.used.add(key);
addClue('理學檢查', item.label, item.result, item.result.includes('') || item.result.includes(''));
renderPhysical();
}

function renderLabs(): void {
if (!state.currentCase) return;
const grid = el('labs-grid');
grid.innerHTML = '';
for (const item of state.currentCase.investigations) {
const done = state.used.has(`labs:${item.id}`);
const abnormal = item.priority === 'essential';
const cost = item.cost?? 0;
const card = document.createElement('div');
card.className = done
? `p-4 rounded-xl border ${abnormal? 'bg-amber-50/50 border-amber-300': 'bg-slate-50 border-slate-200'} flex flex-col gap-2 fade-in`
: 'p-4 rounded-xl border border-slate-200 bg-white hover:border-teal-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-3';
card.innerHTML = done? `
<div class="flex items-center justify-between">
<span class="font-bold text-sm text-slate-800 flex items-center gap-2"><i class="fa-solid ${icons[item.id]?? 'fa-flask-vial'} ${abnormal? 'text-rose-500': 'text-teal-600'}"></i>${escapeHtml(item.name)}</span>
<span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${abnormal? 'bg-rose-100 text-rose-700': 'bg-emerald-100 text-emerald-700'}">${state.showAbnormal? (abnormal? '異常報告': '正常'): '已完成'}</span>
</div>
<p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(item.result?? '尚無結果')}</p>`: `
<div class="flex items-center justify-between">
<div class="flex items-center gap-2.5">
<div class="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><i class="fa-solid ${icons[item.id]?? 'fa-flask-vial'}"></i></div>
<span class="font-bold text-sm text-slate-800">${escapeHtml(item.name)}</span>
</div>
<span class="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">-${cost} AP</span>
</div>
<div class="text-xs text-slate-400 flex items-center justify-between"><span>點擊開立醫囑取得報告</span><i class="fa-solid fa-plus text-indigo-500"></i></div>`;
if (!done) card.addEventListener('click', () => orderLab(item));
grid.appendChild(card);
}
}

function orderLab(item: Investigation): void {
const key = `labs:${item.id}`;
if (state.used.has(key) ||!spendAp(item.cost?? 0)) return;
state.used.add(key);
addClue('檢驗影像', item.name, item.result?? '尚無結果', item.priority === 'essential');
renderLabs();
}

function renderNotes(): void {
const list = el('notes-list');
el('clue-count-badge').textContent = String(state.clues.length);
if (!state.clues.length) {
list.innerHTML = `<div class="text-center py-12 text-slate-400 text-sm"><i class="fa-solid fa-clipboard text-3xl mb-2 block text-slate-300"></i>尚未收集任何臨床線索，請先進行問診或檢查。</div>`;
return;
}
list.innerHTML = state.clues.map((clue) => `
<div class="p-3 rounded-xl border ${clue.isAbnormal? 'bg-rose-50/40 border-rose-200': 'bg-slate-50 border-slate-200'} text-sm">
<div class="flex items-center justify-between mb-1">
<span class="text-xs font-bold ${state.showAbnormal && clue.isAbnormal? 'text-rose-600': 'text-teal-700'}">[${escapeHtml(clue.category)}] ${escapeHtml(clue.title)}</span>
${state.showAbnormal && clue.isAbnormal? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">重點異常</span>': ''}
</div>
<p class="text-slate-700 leading-relaxed">${escapeHtml(clue.content)}</p>
</div>`).join('');
}

function switchTab(tab: Tab): void {
(['history', 'physical', 'labs', 'notes'] as Tab[]).forEach((name) => {
el(`tab-btn-${name}`).classList.toggle('tab-active', name === tab);
const panel = el(`tab-panel-${name}`);
panel.classList.toggle('hidden', name!== tab);
panel.classList.toggle('flex', name === tab);
});
}

function renderHomeSelection(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-home-mode]').forEach((button) => {
    const selected = (button.dataset.homeMode === 'expert') === state.expert;
    button.classList.toggle('border-teal-600', selected);
    button.classList.toggle('bg-teal-50', selected);
    button.classList.toggle('ring-2', selected);
    button.classList.toggle('ring-teal-500/20', selected);
    button.classList.toggle('border-slate-200', !selected);
    button.classList.toggle('bg-white', !selected);
    button.querySelector('.home-check')?.classList.toggle('text-teal-600', selected);
    button.querySelector('.home-check')?.classList.toggle('text-slate-200', !selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll<HTMLButtonElement>('[data-home-setting]').forEach((button) => {
    const selected = button.dataset.homeSetting === state.setting;
    button.classList.toggle('border-teal-600', selected);
    button.classList.toggle('bg-teal-50', selected);
    button.classList.toggle('ring-2', selected);
    button.classList.toggle('ring-teal-500/20', selected);
    button.classList.toggle('border-slate-200', !selected);
    button.classList.toggle('bg-white', !selected);
    button.querySelector('.home-check')?.classList.toggle('text-teal-600', selected);
    button.querySelector('.home-check')?.classList.toggle('text-slate-200', !selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function renderDifficulty(): void {
  const normal = el<HTMLButtonElement>('btn-mode-normal');
  const expert = el<HTMLButtonElement>('btn-mode-expert');
  normal.className = `px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${state.expert ? 'text-slate-400 hover:text-white' : 'bg-teal-600 text-white'}`;
  expert.className = `px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${state.expert ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'}`;
  normal.disabled = false;
  expert.disabled = false;

  const diagNormal = el<HTMLButtonElement>('diag-mode-normal');
  const diagExpert = el<HTMLButtonElement>('diag-mode-expert');
  diagNormal.className = `rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${state.expert ? 'text-slate-500 hover:text-slate-800' : 'bg-teal-600 text-white'}`;
  diagExpert.className = `rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${state.expert ? 'bg-amber-600 text-white' : 'text-slate-500 hover:text-slate-800'}`;

  const settingSelect = el<HTMLSelectElement>('setting-select');
  settingSelect.disabled = state.started && !state.submitted;
  settingSelect.value = state.setting;
  el<HTMLSelectElement>('next-setting-select').value = state.setting;
  el<HTMLSelectElement>('next-mode-select').value = state.expert ? 'expert' : 'normal';
  renderHomeSelection();
  renderSettings();
}

function setExpertMode(expert: boolean, announce = true): void {
  const changed = state.expert !== expert;
  state.expert = expert;
  saveSettings();
  renderDifficulty();
  if (changed && announce) {
    const bonusNote = expert && state.normalOptionsViewed
      ? '本案已看過一般模式選項，因此不適用專家模式倍率。'
      : '';
    showToast(`已切換至「${expert ? '專家' : '一般'}模式」，目前病患、AP 與線索不變。${bonusNote}`);
  }
}


const difficultyLabels: Record<DifficultyFilter, string> = {
  all: '全部難度', L1: 'L1 基礎', L2: 'L2 進階', L3: 'L3 困難', L4: 'L4 專家',
};
const ageLabels: Record<AgeFilter, string> = {
  all: '全部年齡', pediatric: '兒童／青少年', adult: '成人', 'older-adult': '高齡',
};

function filteredCases(overrides: Partial<{ setting: SettingFilter; difficulty: DifficultyFilter; specialty: string; age: AgeFilter }> = {}): CaseManifestEntry[] {
  const setting = overrides.setting ?? state.setting;
  const difficulty = overrides.difficulty ?? state.difficulty;
  const specialty = overrides.specialty ?? state.specialty;
  const age = overrides.age ?? state.age;
  return casesBySetting(setting).filter((clinicalCase) =>
    (difficulty === 'all' || difficultyLevel(clinicalCase) === difficulty) &&
    caseMatchesSpecialty(clinicalCase, specialty) &&
    caseMatchesAge(clinicalCase, age));
}

function settingsSummary(): string {
  const specialty = state.specialty === 'all'
    ? '全部專科'
    : specialtyTracks.find((track) => track.id === state.specialty)?.label ?? '全部專科';
  return `${difficultyLabels[state.difficulty]}・${specialty}・${ageLabels[state.age]}${state.showAbnormal ? '' : '・隱藏異常標記'}`;
}

function optionButton(label: string, count: number, selected: boolean, dataName: string, value: string): string {
  return `<button data-${dataName}="${value}" ${count ? '' : 'disabled'} class="rounded-xl border-2 p-3 text-left transition ${selected ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-500/20' : 'border-slate-200 bg-white hover:border-teal-300'} ${count ? '' : 'cursor-not-allowed opacity-40'}">
    <span class="block text-sm font-black text-slate-800">${label}</span>
    <span class="mt-1 block text-xs font-bold text-teal-700">${count ? `${count} 案` : '建置中'}</span>
  </button>`;
}

function renderSettings(): void {
  const settingOptions: Array<[SettingFilter, string]> = [
    ['all', '全部場景'], ['emergency', '急診'], ['family-medicine', '家醫／門診'], ['inpatient', '住院併發症'],
  ];
  el('settings-setting-options').innerHTML = settingOptions.map(([value, label]) =>
    optionButton(label, filteredCases({ setting: value }).length, state.setting === value, 'settings-setting', value)).join('');
  el('settings-difficulty-options').innerHTML = (Object.keys(difficultyLabels) as DifficultyFilter[]).map((value) =>
    optionButton(difficultyLabels[value], filteredCases({ difficulty: value }).length, state.difficulty === value, 'settings-difficulty', value)).join('');
  el('settings-age-options').innerHTML = (Object.keys(ageLabels) as AgeFilter[]).map((value) =>
    optionButton(ageLabels[value], filteredCases({ age: value }).length, state.age === value, 'settings-age', value)).join('');

  const specialtySelect = el<HTMLSelectElement>('settings-specialty-select');
  specialtySelect.innerHTML = [
    `<option value="all">全部專科（${filteredCases({ specialty: 'all' }).length} 案）</option>`,
    ...specialtyTracks.map((track) => {
      const count = filteredCases({ specialty: track.id }).length;
      return `<option value="${track.id}" ${count ? '' : 'disabled'}>${track.label}（${count ? `${count} 案` : '建置中'}）</option>`;
    }),
  ].join('');
  specialtySelect.value = state.specialty;
  el<HTMLInputElement>('settings-show-abnormal').checked = state.showAbnormal;

  const matchCount = filteredCases().length;
  el('settings-summary').textContent = settingsSummary();
  el('settings-match-count').textContent = `目前符合條件 ${matchCount} 案，開始後隨機抽題。`;
  el('settings-modal-match-count').textContent = `${matchCount} 案`;
  el<HTMLButtonElement>('btn-start-game').disabled = matchCount === 0;
  el<HTMLButtonElement>('btn-start-game').classList.toggle('opacity-50', matchCount === 0);
  el<HTMLButtonElement>('btn-start-game').classList.toggle('cursor-not-allowed', matchCount === 0);
  el<HTMLButtonElement>('btn-next-patient').disabled = matchCount === 0;
  el<HTMLButtonElement>('btn-next-patient').classList.toggle('opacity-50', matchCount === 0);

  document.querySelectorAll<HTMLButtonElement>('[data-settings-setting]').forEach((button) => {
    button.addEventListener('click', () => { state.setting = button.dataset.settingsSetting as SettingFilter; saveSettings(); renderDifficulty(); });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-settings-difficulty]').forEach((button) => {
    button.addEventListener('click', () => { state.difficulty = button.dataset.settingsDifficulty as DifficultyFilter; saveSettings(); renderSettings(); });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-settings-age]').forEach((button) => {
    button.addEventListener('click', () => { state.age = button.dataset.settingsAge as AgeFilter; saveSettings(); renderSettings(); });
  });
}

function saveSettings(): void {
  try {
    localStorage.setItem('clinical-simulator-settings', JSON.stringify({
      setting: state.setting, difficulty: state.difficulty, specialty: state.specialty,
      age: state.age, showAbnormal: state.showAbnormal, expert: state.expert,
    }));
  } catch {
    // Some embedded sandboxes block localStorage; settings must still work for this session.
  }
}

function loadSettings(): void {
  try {
    const saved = JSON.parse(localStorage.getItem('clinical-simulator-settings') ?? '{}') as Record<string, unknown>;
    if (['all', 'emergency', 'family-medicine', 'inpatient'].includes(String(saved.setting))) state.setting = saved.setting as SettingFilter;
    if (['all', 'L1', 'L2', 'L3', 'L4'].includes(String(saved.difficulty))) state.difficulty = saved.difficulty as DifficultyFilter;
    if (saved.specialty === 'all' || specialtyTracks.some((track) => track.id === saved.specialty)) state.specialty = String(saved.specialty);
    if (['all', 'pediatric', 'adult', 'older-adult'].includes(String(saved.age))) state.age = saved.age as AgeFilter;
    if (typeof saved.showAbnormal === 'boolean') state.showAbnormal = saved.showAbnormal;
    if (typeof saved.expert === 'boolean') state.expert = saved.expert;
    if (!filteredCases().length) {
      state.difficulty = 'all'; state.specialty = 'all'; state.age = 'all';
    }
  } catch {
    // Ignore invalid saved settings and use defaults.
  }
}

function openSettings(): void {
  renderSettings();
  const modal = el('settings-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSettings(): void {
  const modal = el('settings-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function generateNewPatient(): Promise<void> {
const available = filteredCases();
if (!available.length) {
showToast('目前設定沒有符合的病例，請調整病例設定。', 'warn');
return;
}
const bagKey = [state.setting, state.difficulty, state.specialty, state.age].join(':');
let bag = state.bags.get(bagKey);
if (!bag) {
bag = new ShuffleBag<CaseManifestEntry>();
state.bags.set(bagKey, bag);
}
const entry = bag.draw(available)!;
const clinicalCase = await loadCase(entry);
state.currentCase = clinicalCase;
state.recent = [...state.recent, clinicalCase.id].slice(-5);
const sex = clinicalCase.patient.sex === 'any'
? (Math.random() < 0.5? 'male': 'female')
: clinicalCase.patient.sex;
state.patient = {
name: `${surnames[randomInt(0, surnames.length - 1)]}${sex === 'male'? maleNames[randomInt(0, maleNames.length - 1)]: femaleNames[randomInt(0, femaleNames.length - 1)]}`,
age: randomInt(clinicalCase.patient.ageRange[0], clinicalCase.patient.ageRange[1]),
sex,
mrn: `TW-${randomInt(100000, 999999)}`,
};
const ranges = clinicalCase.presentation.vitals?? {};
const rangeValue = (key: string, fallback: number, float = false): number => {
const range = ranges[key];
if (!range) return fallback;
return float? randomFloat(range[0], range[1]): randomInt(range[0], range[1]);
};
state.vitals = {
hr: rangeValue('hr', 80),
sbp: rangeValue('sbp', 120),
dbp: rangeValue('dbp', 80),
temp: rangeValue('temp', 36.8, true),
spo2: rangeValue('spo2', 98),
rr: rangeValue('rr', 16),
};
state.ap = state.maxAp;
state.used.clear();
state.clues = [];
state.selectedDiagnosis = '';
state.submitted = false;
state.normalOptionsViewed = false;
renderStats();
renderDifficulty();
renderPatientAndVitals();
renderAp();
renderHistory();
renderPhysical();
renderLabs();
renderNotes();
switchTab('history');
}

function diagnosisOptions(): Array<{ id: string; name: string; englishName?: string; specialty: string}> {
if (!state.currentCase) return [];
if (state.expert) {
const unique = new Map(caseManifest.map((item) => [item.diagnosis.id, {
id: item.diagnosis.id,
name: item.diagnosis.name,
englishName: item.diagnosis.englishName,
specialty: specialtyTracks.find((track) => track.id === item.primarySpecialty)?.label ?? settingName(item.setting),
}]));
return [...unique.values()].sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
}
const options = [
{
id: state.currentCase.diagnosis.id,
name: state.currentCase.diagnosis.name,
englishName: state.currentCase.diagnosis.englishName,
specialty: specialtyTracks.find((track) => track.id === state.currentCase!.primarySpecialty)?.label ?? settingName(state.currentCase.setting),
},
...state.currentCase.differentials.map((diff) => {
const match = caseManifest.find((item) => item.diagnosis.id === diff.id);
return {
id: diff.id,
name: diff.name,
englishName: match?.diagnosis.englishName,
specialty: specialtyTracks.find((track) => track.id === match?.primarySpecialty)?.label ?? '鑑別診斷',
};
}),
];
return shuffled(options);
}

function settingName(setting: Setting): string {
return setting === 'emergency'? '急診': setting === 'family-medicine'? '家醫／門診': '住院併發症';
}

function renderDiagnosisOptions(filter = ''): void {
const query = filter.trim().toLowerCase();
const options = diagnosisOptions().filter((option) =>
!query || option.name.toLowerCase().includes(query) || option.englishName?.toLowerCase().includes(query) || option.specialty.toLowerCase().includes(query));
const box = el('diagnosis-options');
box.innerHTML = options.length? options.map((option) => `
<button data-diagnosis="${escapeHtml(option.id)}" class="w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${state.selectedDiagnosis === option.id? 'border-teal-600 bg-teal-50 ring-2 ring-teal-500/30': 'border-slate-200 hover:border-teal-400 hover:bg-teal-50/40'}">
<div>
<div class="font-bold text-slate-800 text-sm">${escapeHtml(option.name)}</div>
<div class="text-xs text-slate-400">${escapeHtml(option.englishName?? '')}</div>
</div>
<span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">${escapeHtml(option.specialty)}</span>
</button>`).join('')
: '<div class="text-center py-6 text-slate-400 text-sm">找不到符合的疾病名稱</div>';
box.querySelectorAll<HTMLButtonElement>('[data-diagnosis]').forEach((button) => {
button.addEventListener('click', () => {
state.selectedDiagnosis = button.dataset.diagnosis?? '';
el<HTMLButtonElement>('btn-confirm-diag').disabled =!state.selectedDiagnosis;
renderDiagnosisOptions(el<HTMLInputElement>('expert-search-input').value);
});
});
}

function renderDiagnosisModal(): void {
  if (!state.currentCase) return;
  if (!state.expert) state.normalOptionsViewed = true;
  el('expert-search-box').classList.toggle('hidden', !state.expert);
  el('diag-modal-desc').textContent = state.expert
    ? `專家模式：從完整疾病資料庫 (${new Set(caseManifest.map((item) => item.diagnosis.id)).size} 種疾病) 搜尋診斷${state.normalOptionsViewed ? '；本案已看過一般選項，不適用 1.5 倍積分' : '；答對享 1.5 倍積分'}。`
    : '一般模式：從 5 個鑑別診斷中選出最符合本案者。';
  renderDifficulty();
  renderDiagnosisOptions(el<HTMLInputElement>('expert-search-input').value);
}

function openDiagnosisModal(): void {
  if (!state.started || !state.currentCase || state.submitted) return;
  state.selectedDiagnosis = '';
  el<HTMLButtonElement>('btn-confirm-diag').disabled = true;
  el<HTMLInputElement>('expert-search-input').value = '';
  const modal = el('diagnosis-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderDiagnosisModal();
}

function closeDiagnosisModal(): void {
const modal = el('diagnosis-modal');
modal.classList.add('hidden');
modal.classList.remove('flex');
}

function submitDiagnosis(): void {
if (!state.currentCase ||!state.selectedDiagnosis || state.submitted) return;
closeDiagnosisModal();
state.submitted = true;
const correct = state.selectedDiagnosis === state.currentCase.diagnosis.id;
const chosen = caseManifest.find((item) => item.diagnosis.id === state.selectedDiagnosis);
const scored = scoreDiagnosis(correct, state.ap, state.expert && !state.normalOptionsViewed);
state.total += 1;
state.correct += correct? 1: 0;
state.streak = correct? state.streak + 1: 0;
state.score += scored.points;
renderStats();
renderDifficulty();

el('result-header').className = `px-6 py-5 text-white flex items-center justify-between bg-gradient-to-r ${correct? 'from-teal-600 to-emerald-600': 'from-rose-600 to-red-600'}`;
el('result-icon').innerHTML = `<i class="fa-solid ${correct? 'fa-check': 'fa-xmark'}"></i>`;
el('result-title').textContent = correct? '診斷正確！': '診斷錯誤';
el('result-subtitle').textContent = correct
? (scored.grade === 'S'? '大師級的臨床推理與檢查效率！': '準確掌握關鍵臨床表現！')
: '別氣餒，來看看本案的關鍵臨床解析！';
el('result-grade').textContent = scored.grade;
el('res-correct-diag').textContent = `${state.currentCase.diagnosis.name} (${state.currentCase.diagnosis.englishName?? ''})`;
el('res-player-diag').textContent = `${chosen?.diagnosis.name?? state.selectedDiagnosis} (剩餘 ${state.ap} AP)`;
el('res-key-clues').innerHTML = (state.currentCase.diagnosis.keyClues?? []).map((clue) => `<li>${escapeHtml(clue)}</li>`).join('');
el('res-explanation').textContent = state.currentCase.explanation;
el('res-treatment').textContent = state.currentCase.management.immediate.join(' ');
const delta = el('res-score-delta');
delta.textContent = correct? `+${scored.points} 積分`: '+0 積分（連勝歸零）';
delta.className = `text-sm font-bold ${correct? 'text-teal-700': 'text-rose-600'}`;
const modal = el('result-modal');
modal.classList.remove('hidden');
modal.classList.add('flex');
}

async function nextPatient(): Promise<void> {
const modal = el('result-modal');
modal.classList.add('hidden');
modal.classList.remove('flex');
await generateNewPatient();
}

// ECG monitor, adapted from the original prototype.
const ecgCanvas = el<HTMLCanvasElement>('ecg-canvas');
const ecgContext = ecgCanvas.getContext('2d');
let ecgPoints: number[] = [];
let ecgPhase = 0;

function resizeEcgCanvas(): void {
const rect = ecgCanvas.parentElement?.getBoundingClientRect();
if (!rect) return;
ecgCanvas.width = rect.width;
ecgCanvas.height = rect.height;
ecgPoints = new Array(Math.ceil(ecgCanvas.width / 2)).fill(0);
}

function ecgValue(phase: number): number {
if (phase > 0.10 && phase < 0.18) return -Math.sin(((phase - 0.10) / 0.08) * Math.PI) * 0.15;
if (phase >= 0.22 && phase < 0.25) return ((phase - 0.22) / 0.03) * 0.18;
if (phase >= 0.25 && phase < 0.29) return 0.18 - ((phase - 0.25) / 0.04) * 1.08;
if (phase >= 0.29 && phase < 0.33) return -0.90 + ((phase - 0.29) / 0.04) * 1.15;
if (phase >= 0.33 && phase < 0.36) return 0.25 - ((phase - 0.33) / 0.03) * 0.25;
if (phase >= 0.48 && phase < 0.62) return -Math.sin(((phase - 0.48) / 0.14) * Math.PI) * 0.28;
return (Math.random() - 0.5) * 0.02;
}

function animateEcg(): void {
if (ecgContext) {
const width = ecgCanvas.width;
const height = ecgCanvas.height;
const hr = state.vitals.hr;
ecgPhase = (ecgPhase + (hr / 60) * 0.016) % 1;
ecgPoints.push(ecgValue(ecgPhase));
if (ecgPoints.length > Math.ceil(width / 2)) ecgPoints.shift();
ecgContext.clearRect(0, 0, width, height);
ecgContext.strokeStyle = 'rgba(30, 41, 59, 0.7)';
ecgContext.lineWidth = 1;
for (let x = 0; x < width; x += 20) {
ecgContext.beginPath(); ecgContext.moveTo(x, 0); ecgContext.lineTo(x, height); ecgContext.stroke();
}
for (let y = 0; y < height; y += 20) {
ecgContext.beginPath(); ecgContext.moveTo(0, y); ecgContext.lineTo(width, y); ecgContext.stroke();
}
const midY = height * 0.58;
const amplitude = height * 0.42;
ecgContext.beginPath();
ecgPoints.forEach((point, index) => {
const x = index * 2;
const y = midY + point * amplitude;
if (index === 0) ecgContext.moveTo(x, y); else ecgContext.lineTo(x, y);
});
const abnormal = hr > 100 || hr < 60;
ecgContext.strokeStyle = abnormal? '#fb7185': '#34d399';
ecgContext.lineWidth = 2;
ecgContext.shadowColor = abnormal? '#f43f5e': '#10b981';
ecgContext.shadowBlur = 8;
ecgContext.stroke();
ecgContext.shadowBlur = 0;
}
window.requestAnimationFrame(animateEcg);
}

function updateSettingOptions(): void {
  const counts = caseCounts();
  const options = `
    <option value="all">全部場景（${caseManifest.length}）</option>
    <option value="emergency">急診（${counts.emergency}/1050）</option>
    <option value="family-medicine">家醫／門診（${counts['family-medicine']}/1050）</option>
    <option value="inpatient" ${counts.inpatient ? '' : 'disabled'}>住院併發症（${counts.inpatient}/1050）</option>`;
  el<HTMLSelectElement>('setting-select').innerHTML = options;
  el<HTMLSelectElement>('next-setting-select').innerHTML = options;
  el('home-count-all').textContent = `目前 ${caseManifest.length} 案`;
  el('home-count-emergency').textContent = `目前 ${counts.emergency}／1050 案`;
  el('home-count-family-medicine').textContent = `目前 ${counts['family-medicine']}／1050 案`;
  el('home-count-inpatient').textContent = counts.inpatient ? `目前 ${counts.inpatient}／1050 案` : '病例建置中';
  document.querySelectorAll<HTMLButtonElement>('[data-home-setting]').forEach((button) => {
    const setting = button.dataset.homeSetting as SettingFilter;
    button.disabled = setting !== 'all' && counts[setting] === 0;
    button.classList.toggle('opacity-50', button.disabled);
    button.classList.toggle('cursor-not-allowed', button.disabled);
  });
  renderDifficulty();
}

el<HTMLButtonElement>('btn-mode-normal').addEventListener('click', () => setExpertMode(false));
el<HTMLButtonElement>('btn-mode-expert').addEventListener('click', () => setExpertMode(true));
el<HTMLButtonElement>('diag-mode-normal').addEventListener('click', () => {
  state.selectedDiagnosis = '';
  el<HTMLButtonElement>('btn-confirm-diag').disabled = true;
  setExpertMode(false);
  renderDiagnosisModal();
});
el<HTMLButtonElement>('diag-mode-expert').addEventListener('click', () => {
  state.selectedDiagnosis = '';
  el<HTMLButtonElement>('btn-confirm-diag').disabled = true;
  setExpertMode(true);
  renderDiagnosisModal();
});
el<HTMLSelectElement>('setting-select').addEventListener('change', (event) => {
  // Scene changes never reroll or replace the current patient.
  state.setting = (event.target as HTMLSelectElement).value as SettingFilter;
  saveSettings();
  renderDifficulty();
});
document.querySelectorAll<HTMLButtonElement>('[data-home-mode]').forEach((button) => {
  button.addEventListener('click', () => setExpertMode(button.dataset.homeMode === 'expert', false));
});
document.querySelectorAll<HTMLButtonElement>('[data-home-setting]').forEach((button) => {
  button.addEventListener('click', () => {
    state.setting = button.dataset.homeSetting as SettingFilter;
    saveSettings();
    renderDifficulty();
  });
});
el('btn-start-game').addEventListener('click', async () => {
  state.started = true;
  el('home-screen').classList.add('hidden');
  await generateNewPatient();
  resizeEcgCanvas();
  showToast('已隨機安排病患，開始接診。');
});
el('btn-open-diagnosis').addEventListener('click', openDiagnosisModal);
el('btn-close-diagnosis').addEventListener('click', closeDiagnosisModal);
el('btn-cancel-diagnosis').addEventListener('click', closeDiagnosisModal);
el('btn-confirm-diag').addEventListener('click', submitDiagnosis);
el('btn-next-patient').addEventListener('click', nextPatient);
el<HTMLInputElement>('expert-search-input').addEventListener('input', (event) => {
renderDiagnosisOptions((event.target as HTMLInputElement).value);
});
(['history', 'physical', 'labs', 'notes'] as Tab[]).forEach((tab) => {
el(`tab-btn-${tab}`).addEventListener('click', () => switchTab(tab));
});
window.addEventListener('resize', resizeEcgCanvas);

el<HTMLSelectElement>('next-setting-select').addEventListener('change', (event) => {
  state.setting = (event.target as HTMLSelectElement).value as SettingFilter;
  saveSettings();
  renderDifficulty();
});
el<HTMLSelectElement>('next-mode-select').addEventListener('change', (event) => {
  setExpertMode((event.target as HTMLSelectElement).value === 'expert', false);
});


el('btn-open-settings').addEventListener('click', openSettings);
el('btn-open-settings-home').addEventListener('click', openSettings);
el('btn-close-settings').addEventListener('click', closeSettings);
el('btn-apply-settings').addEventListener('click', () => {
  closeSettings();
  showToast(state.started && !state.submitted
    ? `設定已套用：${settingsSummary()}；目前病患不變，下一案生效。`
    : `設定已套用：${settingsSummary()}，共 ${filteredCases().length} 案。`);
});
el('btn-reset-settings').addEventListener('click', () => {
  state.setting = 'all'; state.difficulty = 'all'; state.specialty = 'all'; state.age = 'all'; state.showAbnormal = true;
  saveSettings(); renderDifficulty(); renderPatientAndVitals(); renderPhysical(); renderLabs(); renderNotes();
});
el<HTMLSelectElement>('settings-specialty-select').addEventListener('change', (event) => {
  state.specialty = (event.target as HTMLSelectElement).value;
  saveSettings(); renderSettings();
});
el<HTMLInputElement>('settings-show-abnormal').addEventListener('change', (event) => {
  state.showAbnormal = (event.target as HTMLInputElement).checked;
  saveSettings(); renderSettings(); renderPatientAndVitals(); renderPhysical(); renderLabs(); renderNotes();
});
el('settings-modal').addEventListener('click', (event) => {
  if (event.target === el('settings-modal')) closeSettings();
});

loadSettings();
updateSettingOptions();
renderStats();
renderAp();
renderNotes();
resizeEcgCanvas();
animateEcg();
