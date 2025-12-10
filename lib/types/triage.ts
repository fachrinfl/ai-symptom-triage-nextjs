export type RiskLevel = 'low' | 'medium' | 'high';

export type Gender = 'male' | 'female' | 'other' | 'prefer-not-to-say';

export type QuestionType = 'text' | 'choice';

export interface BasicInfo {
  age: number;
  gender: Gender;
  mainSymptom: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: QuestionOption[];
}

export interface Answer {
  questionId: string;
  questionText: string;
  answer: string;
}

export interface TriageResult {
  riskLevel: RiskLevel;
  confidenceScore: number;
  explanations: string[];
}

export interface TriageSession {
  id: string;
  basicInfo: BasicInfo;
  questions: Question[];
  answers: Answer[];
  result: TriageResult;
  createdAt: string;
}

