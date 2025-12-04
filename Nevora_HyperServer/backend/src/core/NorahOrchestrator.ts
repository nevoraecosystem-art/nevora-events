import { GovernanceCore } from './GovernanceCore';
import { EvolutionEngine } from './EvolutionEngine';
import { BusinessEngine } from './BusinessEngine';
import { SecurityCore } from './SecurityCore';
import { NeuralCore } from './NeuralCore';
import { AgentRegistry } from './AgentRegistry';
import { NLEOrchestrator } from '../nle/orchestrator/NLEOrchestrator';
import { SystemStatus } from '../shared/types/CoreTypes';
import { Logger } from '../shared/utils/Logger';

// NorahOrchestrator wires together every subsystem and coordinates lifecycle operations.
export class NorahOrchestrator {
  private governance: GovernanceCore;
  private evolution: EvolutionEngine;
  private business: BusinessEngine;
  private security: SecurityCore;
  private neural: NeuralCore;
  private nle: NLEOrchestrator;
  private registry: AgentRegistry;

  constructor() {
    this.governance = new GovernanceCore();
    this.evolution = new EvolutionEngine();
    this.business = new BusinessEngine();
    this.security = new SecurityCore();
    this.neural = new NeuralCore();
    this.nle = new NLEOrchestrator();
    this.registry = new AgentRegistry();
    this.bootstrapRegistry();
  }

  private bootstrapRegistry(): void {
    // Register core modules for discovery/extensibility.
    this.registry.registerAgent('governance', this.governance);
    this.registry.registerAgent('evolution', this.evolution);
    this.registry.registerAgent('business', this.business);
    this.registry.registerAgent('security', this.security);
    this.registry.registerAgent('neural', this.neural);
    this.registry.registerAgent('nle', this.nle);
  }

  public start(): void {
    Logger.info('NorahOrchestrator starting NLE...');
    this.nle.start();
    // TODO: schedule governance cycles, business refreshes, security scans, etc.
  }

  public getStatus(): SystemStatus {
    return {
      governance: { status: 'OK', notes: 'Policies loaded' },
      evolution: { status: 'OK', notes: 'Diagnostics ready' },
      business: { status: 'OK', notes: 'Simulated pipelines nominal' },
      security: { status: 'OK', notes: 'No anomalies detected' },
      neural: this.neural.getStatus(),
      nle: this.nle.getNLEStatus(),
    };
  }
}
