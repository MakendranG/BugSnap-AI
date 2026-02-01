
export enum BugSeverity {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface BugReport {
  title: string;
  summary: string;
  detectedIssues: string[];
  reproductionSteps: string[];
  expectedBehavior: string;
  actualBehavior: string;
  severity: BugSeverity;
  category: 'UI' | 'UX' | 'Functional' | 'Accessibility';
  suggestedFix: string;
}

export interface AppState {
  image: string | null;
  report: BugReport | null;
  loading: boolean;
  error: string | null;
}
