export type Setting = 'emergency' | 'family-medicine' | 'inpatient';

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
  sources: Array<Record<string, unknown>>;
  provenance?: Record<string, unknown>;
  review: {
    status: 'draft' | 'needs-review' | 'reviewed' | 'published' | 'retired';
    reviewers?: string[];
    reviewedAt?: string;
    notes?: string;
  };
}
