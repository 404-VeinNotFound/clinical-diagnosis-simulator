import { describe, expect, it } from 'vitest';
import { caseCounts, cases } from '../src/cases';
import { scoreDiagnosis } from '../src/scoring';
import { ShuffleBag } from '../src/random';

describe('migrated cases', () => {
  it('loads 600 playable cases from JSON', () => {
    expect(cases).toHaveLength(600);
    expect(caseCounts()).toEqual({
      emergency: 200,
      'family-medicine': 200,
      inpatient: 200,
    });
  });

  it('keeps cases in needs-review status before human medical review', () => {
    expect(cases.every((clinicalCase) => clinicalCase.review.status === 'needs-review')).toBe(true);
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
