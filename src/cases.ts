import type { ClinicalCase, Setting } from './types';

const modules = import.meta.glob<{ default: ClinicalCase }>('../data/cases/*/*.json', {
  eager: true,
});

export const cases: ClinicalCase[] = Object.values(modules)
  .map((module) => module.default)
  .sort((a, b) => a.id.localeCompare(b.id));

export function casesBySetting(setting: Setting | 'all'): ClinicalCase[] {
  return setting === 'all' ? cases : cases.filter((clinicalCase) => clinicalCase.setting === setting);
}

export function caseCounts(): Record<Setting, number> {
  return {
    emergency: casesBySetting('emergency').length,
    'family-medicine': casesBySetting('family-medicine').length,
    inpatient: casesBySetting('inpatient').length,
  };
}
