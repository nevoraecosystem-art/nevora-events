import { PersonalAIAgent } from './PersonalAIAgent';
import { PersonalProfile } from './PersonalAITypes';

export class PersonalAIModule {
  private agents: Map<string, PersonalAIAgent> = new Map();

  public createAgent(profile: PersonalProfile): PersonalAIAgent {
    const agent = new PersonalAIAgent(profile);
    this.agents.set(profile.userId, agent);
    return agent;
  }

  public getAgent(userId: string): PersonalAIAgent | undefined {
    return this.agents.get(userId);
  }
}
