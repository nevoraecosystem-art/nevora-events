import { NLEStatus } from '../../nle/orchestrator/NLETypes';

export interface ModuleHealth {
  status: 'OK' | 'WARN' | 'ERROR';
  notes?: string;
}

export interface GovernancePolicies {
  reinvestmentRatio: number;
  securityThreshold: 'low' | 'medium' | 'high';
  evolutionCadenceHours: number;
}

export interface GovernanceDecision {
  priority: string;
  rationale: string;
  actions: string[];
}

export interface EvolutionReport {
  type: 'diagnostics' | 'synthetic-tests';
  details: any;
}

export interface SecurityReport {
  status: 'OK' | 'WARN' | 'ERROR';
  issues: string[];
  summary: string;
}

export interface NeuralStatus {
  status: 'OK' | 'WARN' | 'ERROR';
  lastRefresh?: string;
  predicted?: Record<string, unknown>;
}

export interface SystemStatus {
  governance: ModuleHealth;
  evolution: ModuleHealth;
  business: ModuleHealth;
  security: ModuleHealth;
  neural: NeuralStatus;
  nle: NLEStatus;
}
