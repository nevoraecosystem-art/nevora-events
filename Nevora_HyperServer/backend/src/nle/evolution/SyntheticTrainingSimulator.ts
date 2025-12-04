import { SyntheticTrainingMetrics } from '../../shared/types/NLETypesShared';

export class SyntheticTrainingSimulator {
  public runSimulation(): SyntheticTrainingMetrics {
    // Fake metrics representing synthetic users interacting with the system.
    return {
      sessionsSimulated: 120,
      avgSatisfaction: 0.87,
      crashCount: 0,
      generatedAt: new Date().toISOString(),
    };
  }
}
