import { PulseStatus, DiagnosticReport, SyntheticTrainingMetrics } from '../../shared/types/NLETypesShared';

export interface NLEStatus {
  heartbeat: string | null;
  pulse: PulseStatus;
  diagnostics: DiagnosticReport;
  patches: string[];
  syntheticMetrics: SyntheticTrainingMetrics;
}
