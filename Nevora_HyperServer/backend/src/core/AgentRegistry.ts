import { AgentRecord } from '../shared/types/AgentTypes';

export class AgentRegistry {
  private agents: Map<string, AgentRecord> = new Map();

  public registerAgent(name: string, agent: any): void {
    this.agents.set(name, { name, instance: agent });
  }

  public getAgent<T = unknown>(name: string): T | undefined {
    return this.agents.get(name)?.instance as T | undefined;
  }

  public listAgents(): AgentRecord[] {
    return Array.from(this.agents.values());
  }
}
