import { HeartbeatService } from '../heartbeat/HeartbeatService';
import { PulseMonitor } from '../heartbeat/PulseMonitor';
import { NeuralContextStore, NeuralMemoryDaemon } from '../neural';
import { AutoPatchEngine, SelfDiagnostics, SyntheticTrainingSimulator } from '../evolution';
import { NLEStatus } from './NLETypes';
import { Logger } from '../../shared/utils/Logger';

// NLEOrchestrator binds heartbeat, neural, and evolution flows into a cohesive runtime loop.
export class NLEOrchestrator {
  private heartbeat: HeartbeatService;
  private monitor: PulseMonitor;
  private contextStore: NeuralContextStore;
  private memoryDaemon: NeuralMemoryDaemon;
  private patchEngine: AutoPatchEngine;
  private diagnostics: SelfDiagnostics;
  private simulator: SyntheticTrainingSimulator;

  constructor() {
    this.heartbeat = new HeartbeatService();
    this.monitor = new PulseMonitor();
    this.contextStore = new NeuralContextStore();
    this.memoryDaemon = new NeuralMemoryDaemon(this.contextStore);
    this.patchEngine = new AutoPatchEngine();
    this.diagnostics = new SelfDiagnostics();
    this.simulator = new SyntheticTrainingSimulator();
  }

  public start(): void {
    Logger.info('NLEOrchestrator: booting heartbeat and neural routines');
    this.runCycle();
  }

  public runCycle(): void {
    // Single-cycle placeholder. In production, schedule with intervals.
    const beat = this.heartbeat.tick();
    const vitals = this.monitor.check();
    this.memoryDaemon.ingestEvent({ type: 'heartbeat', at: beat });
    if (vitals.status !== 'OK') {
      Logger.warn(`PulseMonitor status=${vitals.status}`);
    }
  }

  public getNLEStatus(): NLEStatus {
    return {
      heartbeat: this.heartbeat.getLastBeat(),
      pulse: this.monitor.check(),
      diagnostics: this.diagnostics.run(),
      patches: this.patchEngine.analyzeAndPropose(),
      syntheticMetrics: this.simulator.runSimulation(),
    };
  }
}
