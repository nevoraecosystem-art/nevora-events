import { ChainSpec } from './BlockchainTypes';

export class NEVChainSpec {
  public describe(): ChainSpec {
    return {
      name: 'NEV Chain',
      consensus: 'Proof-of-Influence',
      blockTimeSeconds: 2,
      validators: ['norah-core', 'nle-heartbeat', 'events-hub'],
    };
  }
}
