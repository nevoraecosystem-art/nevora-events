import { NeuralContextStore } from '../nle/neural/NeuralContextStore';
import { SynapseGenerator } from '../nle/neural/SynapseGenerator';
import { PredictiveFlowEngine } from '../nle/neural/PredictiveFlowEngine';
import { NeuralStatus } from '../shared/types/CoreTypes';

export class NeuralCore {
  private context: NeuralContextStore;
  private synapseGenerator: SynapseGenerator;
  private predictiveFlow: PredictiveFlowEngine;

  constructor() {
    this.context = new NeuralContextStore();
    this.synapseGenerator = new SynapseGenerator();
    this.predictiveFlow = new PredictiveFlowEngine(this.context);
  }

  public refreshContext(): void {
    // Example of ingesting a simulated event and generating synapses.
    this.context.set('lastRefresh', new Date().toISOString());
    this.synapseGenerator.generateSynapses();
  }

  public summarizePatterns(): Record<string, unknown> {
    return this.predictiveFlow.predictNext();
  }

  public getStatus(): NeuralStatus {
    return {
      status: 'OK',
      lastRefresh: this.context.get('lastRefresh') as string | undefined,
      predicted: this.summarizePatterns(),
    };
  }
}
