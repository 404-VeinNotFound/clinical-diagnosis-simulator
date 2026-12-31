import { describe, expect, it } from 'vitest';
import { caseCounts, caseManifest, loadCase } from '../src/cases';
import { scoreDiagnosis } from '../src/scoring';
import { ShuffleBag } from '../src/random';
import { caseMatchesAge, caseMatchesSpecialty, difficultyLevel, specialtyTracks } from '../src/settings';

describe('migrated cases', () => {
  it('loads playable cases from JSON manifest', () => {
    expect(caseManifest.length).toBeGreaterThanOrEqual(600);
    const counts = caseCounts();
    expect(counts.emergency + counts['family-medicine'] + counts.inpatient).toBe(caseManifest.length);
    expect(Math.min(counts.emergency, counts['family-medicine'], counts.inpatient)).toBeGreaterThanOrEqual(200);
  });

  it('keeps review status explicit (AI expert review is not human review)', () => {
    expect(caseManifest.every((entry) => ['needs-review', 'ai-expert-reviewed'].includes(entry.reviewStatus))).toBe(true);
  });
});

describe('scoreDiagnosis', () => {
  it('rewards remaining action points', () => {
    expect(scoreDiagnosis(true, 45, false)).toEqual({ grade: 'S', points: 150 });
    expect(scoreDiagnosis(true, 25, false)).toEqual({ grade: 'A', points: 120 });
    expect(scoreDiagnosis(true, 0, false)).toEqual({ grade: 'B', points: 90 });
  });

  it('applies the expert multiplier and gives no points for a wrong answer', () => {
    expect(scoreDiagnosis(true, 45, true)).toEqual({ grade: 'S', points: 225 });
    expect(scoreDiagnosis(false, 100, true)).toEqual({ grade: 'C', points: 0 });
  });
});


describe('ShuffleBag', () => {
  it('draws every case once before repeating', () => {
    const bag = new ShuffleBag<number>(() => 0.5);
    const drawn = Array.from({ length: 5 }, () => bag.draw([1, 2, 3, 4, 5]));
    expect(new Set(drawn).size).toBe(5);
  });
});


describe('case settings filters', () => {
  it('classifies existing cases into L1-L4 quotas', () => {
    const counts = { L1: 0, L2: 0, L3: 0, L4: 0 };
    for (const entry of caseManifest) counts[difficultyLevel(entry)] += 1;
    expect(counts.L1 + counts.L2 + counts.L3 + counts.L4).toBe(caseManifest.length);
    expect(Math.min(counts.L1, counts.L2, counts.L3, counts.L4)).toBeGreaterThan(0);
  });

  it('provides specialty and age filters with playable cases', () => {
    expect(specialtyTracks).toHaveLength(22);
    expect(caseManifest.filter((clinicalCase) => caseMatchesSpecialty(clinicalCase, 'ophthalmology')).length).toBeGreaterThan(0);
    expect(caseManifest.filter((clinicalCase) => caseMatchesSpecialty(clinicalCase, 'medication-safety')).length).toBeGreaterThan(0);
    expect(caseManifest.filter((clinicalCase) => caseMatchesAge(clinicalCase, 'pediatric')).length).toBeGreaterThan(0);
    expect(caseManifest.filter((clinicalCase) => caseMatchesAge(clinicalCase, 'older-adult')).length).toBeGreaterThan(0);
  });
});


describe('lazy case loading', () => {
  it('loads a full case only from its manifest entry', async () => {
    const loaded = await loadCase(caseManifest[0]);
    expect(loaded.id).toBe(caseManifest[0].id);
    expect(loaded.presentation.history?.length).toBeGreaterThan(0);
  });
});
