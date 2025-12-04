export interface PulseStatus {
  status: 'OK' | 'WARN' | 'ERROR';
  cpuLoad: number;
  memoryUsage: number;
}

export interface DiagnosticReport {
  modulesChecked: string[];
  status: 'OK' | 'WARN' | 'ERROR';
  issues: string[];
  generatedAt: string;
}

export interface SyntheticTrainingMetrics {
  sessionsSimulated: number;
  avgSatisfaction: number;
  crashCount: number;
  generatedAt: string;
}
