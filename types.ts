export interface Metric {
  name: string;
  score: number; // 0-100
  fullMark: number;
  description: string;
}

export interface RiskAssessment {
  category: string;
  level: 'Low' | 'Moderate' | 'High';
  score: number; // 0-10 (Low risk) to 100 (High risk)
  color: string;
}

export interface DetailedStat {
  label: string;
  value: string | number;
  unit?: string;
  icon?: string;
  status: 'optimal' | 'average' | 'concern';
}

export interface AnalysisResult {
  isTeeth: boolean;
  overallScore: number;
  verdict: 'Excellent' | 'Good' | 'Needs Attention' | 'Critical';
  metrics: Metric[]; // Radar chart data
  riskProfile: RiskAssessment[]; // New Risk Data
  detailedStats: DetailedStat[]; // New Specific Stats (e.g. Enamel, Stain Level)
  advice: string[];
  summary: string;
  projectedImprovement: { month: string; score: number }[];
}

export interface UploadState {
  file: File | null;
  previewUrl: string | null;
  isAnalyzing: boolean;
  result: AnalysisResult | null;
  error: string | null;
}