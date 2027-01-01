import manifestJson from './case-manifest.json';
import type { CaseManifestEntry, ClinicalCase, Setting } from './types';

export const caseManifest = manifestJson as unknown as CaseManifestEntry[];

const loaders = import.meta.glob<{ default: ClinicalCase }>('../data/cases/*/*.json');

export async function loadCase(entry: CaseManifestEntry): Promise<ClinicalCase> {
  const loader = loaders[entry.path];
  if (!loader) throw new Error(`Missing case loader for ${entry.id}: ${entry.path}`);
  return (await loader()).default;
}

export function casesBySetting(setting: Setting | 'all'): CaseManifestEntry[] {
  return setting === 'all' ? caseManifest : caseManifest.filter((entry) => entry.setting === setting);
}

export function caseCounts(): Record<Setting, number> {
  return {
    emergency: casesBySetting('emergency').length,
    'family-medicine': casesBySetting('family-medicine').length,
    inpatient: casesBySetting('inpatient').length,
  };
}
