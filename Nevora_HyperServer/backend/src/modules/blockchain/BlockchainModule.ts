import { NEVChainSpec } from './NEVChainSpec';
import { TreasuryEngine } from './TreasuryEngine';
import { TokenomicsEngine } from './TokenomicsEngine';
import { BlockchainSnapshot } from './BlockchainTypes';

export class BlockchainModule {
  constructor(
    private spec: NEVChainSpec = new NEVChainSpec(),
    private treasury: TreasuryEngine = new TreasuryEngine(),
    private tokenomics: TokenomicsEngine = new TokenomicsEngine()
  ) {}

  public snapshot(): BlockchainSnapshot {
    return {
      spec: this.spec.describe(),
      treasury: this.treasury.report(),
      tokenomics: this.tokenomics.getDistributionPlan(),
    };
  }
}
