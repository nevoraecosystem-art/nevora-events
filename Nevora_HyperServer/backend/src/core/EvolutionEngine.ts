import { AutoPatchEngine } from '../nle/evolution/AutoPatchEngine';
import { SelfDiagnostics } from '../nle/evolution/SelfDiagnostics';
import { SyntheticTrainingSimulator } from '../nle/evolution/SyntheticTrainingSimulator';
import { EvolutionReport } from '../shared/types/CoreTypes';

export class EvolutionEngine {
  private patchEngine: AutoPatchEngine;
  private diagnostics: SelfDiagnostics;
  private simulator: SyntheticTrainingSimulator;

  constructor() {
    this.patchEngine = new AutoPatchEngine();
    this.diagnostics = new SelfDiagnostics();
    this.simulator = new SyntheticTrainingSimulator();
  }

  public runDiagnostics(): EvolutionReport {
    const report = this.diagnostics.run();
    return {
      type: 'diagnostics',
      details: report,
    };
  }

  public proposePatches(): string[] {
    return this.patchEngine.analyzeAndPropose();
  }

  public scheduleSyntheticTests(): EvolutionReport {
    const metrics = this.simulator.runSimulation();
    return {
      type: 'synthetic-tests',
      details: metrics,
    };
  }
}
