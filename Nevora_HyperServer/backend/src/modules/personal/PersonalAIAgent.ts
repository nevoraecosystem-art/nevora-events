import { PersonalProfile, PersonalMode } from './PersonalAITypes';

export class PersonalAIAgent {
  constructor(private profile: PersonalProfile) {}

  public summarizeContext(): string {
    return `Agent for ${this.profile.userName} in mode ${this.profile.mode}`;
  }

  public setMode(mode: PersonalMode): void {
    this.profile.mode = mode;
  }
}
