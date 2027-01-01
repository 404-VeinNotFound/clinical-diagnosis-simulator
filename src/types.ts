export type Setting = 'emergency' | 'family-medicine' | 'inpatient';
export type DifficultyLevel = 'L1' | 'L2' | 'L3' | 'L4';
export type SourceRegion = 'taiwan' | 'eu' | 'japan' | 'korea' | 'us';

export interface CaseSource {
  title: string;
  publisher: string;
  url: string;
  sourceRegion: SourceRegion;
  evidenceType: 'guideline' | 'government' | 'medical-society' | 'hospital' | 'peer-reviewed' | 'case-report' | 'education';
  accessedAt: string;
  publishedAt?: string;
  updatedAt?: string;
  country?: string;
  license?: string;
  notes?: string;
}

export interface CaseManifestEntry {
  id: string;
  path: string;
  setting: Setting;
  difficultyLevel: DifficultyLevel;
  primarySpecialty: string;
  secondarySpecialties: string[];
  ageRange: [number, number];
  diagnosis: { id: string; name: string; englishName?: string };
  reviewStatus: string;
}

export interface ActionItem {
  id: string;
  label: string;
  cost: number;
  result: string;
}

export interface Investigation {
  id: string;
  name: string;
  category: string;
  priority: 'essential' | 'useful' | 'optional' | 'not-recommended';
  cost?: number;
  timeMinutes?: number;
  result?: string;
  interpretation?: string;
}

export interface ClinicalCase {
  id: string;
  version: number;
  setting: Setting;
  title: string;
  chiefComplaint: string;
  difficulty: 'foundation' | 'intermediate' | 'advanced';
  difficultyLevel: DifficultyLevel;
  primarySpecialty: string;
  secondarySpecialties: string[];
  audienceTracks?: string[];
  presentationType?: string;
  targetRoles?: string[];
  tags?: string[];
  patient: {
    ageRange: [number, number];
    sex: 'female' | 'male' | 'any';
    background?: string[];
    medications?: string[];
    allergies?: string[];
  };
  presentation: {
    initial: string;
    vitals?: Record<string, [number, number]>;
    history?: ActionItem[];
    examination?: ActionItem[];
    timeline?: Array<Record<string, unknown>>;
  };
  differentials: Array<{
    id: string;
    name: string;
    mustNotMiss: boolean;
    supportingFeatures?: string[];
    opposingFeatures?: string[];
  }>;
  diagnosis: {
    id: string;
    name: string;
    englishName?: string;
    keyClues?: string[];
  };
  investigations: Investigation[];
  management: {
    immediate: string[];
    avoid?: string[];
    consultation?: string[];
    disposition: string;
    followUp?: string[];
    redFlags?: string[];
  };
  explanation: string;
  scoring?: Record<string, unknown>;
  sources: CaseSource[];
  provenance?: Record<string, unknown>;
  review: {
    status: 'draft' | 'needs-review' | 'ai-expert-reviewed' | 'reviewed' | 'published' | 'retired';
    reviewers?: string[];
    reviewedAt?: string;
    notes?: string;
  };
}
