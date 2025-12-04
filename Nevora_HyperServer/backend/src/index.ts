import { NorahOrchestrator } from './core/NorahOrchestrator';
import { Logger } from './shared/utils/Logger';

// startNorah is the entrypoint for initializing the HyperServer runtime and NLE cycles.
export function startNorah(): NorahOrchestrator {
  const orchestrator = new NorahOrchestrator();
  Logger.info('Starting Norah 10.0 orchestrator...');
  orchestrator.start();
  return orchestrator;
}

// When imported, consumers can bootstrap via startNorah() in server.ts or tests.
