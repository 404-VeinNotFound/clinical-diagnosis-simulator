export interface ScoreResult {
  grade: 'S' | 'A' | 'B' | 'C';
  points: number;
}

export function scoreDiagnosis(correct: boolean, remainingAp: number, expert: boolean): ScoreResult {
  if (!correct) return { grade: 'C', points: 0 };

  const base: ScoreResult =
    remainingAp >= 45
      ? { grade: 'S', points: 150 }
      : remainingAp >= 25
        ? { grade: 'A', points: 120 }
        : { grade: 'B', points: 90 };

  return expert ? { grade: base.grade, points: Math.round(base.points * 1.5) } : base;
}
