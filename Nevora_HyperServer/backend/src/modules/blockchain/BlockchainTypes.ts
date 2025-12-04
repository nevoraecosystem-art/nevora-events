export interface ChainSpec {
  name: string;
  consensus: string;
  blockTimeSeconds: number;
  validators: string[];
}

export interface TreasurySnapshot {
  reserves: number;
  reinvestmentRatio: number;
  notes?: string;
}

export interface TokenomicsPlan {
  totalSupply: number;
  allocations: Record<string, number>;
  emissionSchedule: string;
}

export interface BlockchainSnapshot {
  spec: ChainSpec;
  treasury: TreasurySnapshot;
  tokenomics: TokenomicsPlan;
}
