export type AgentRole = 'core' | 'module' | 'nle';

export interface AgentRecord {
  name: string;
  instance: any;
  role?: AgentRole;
}
