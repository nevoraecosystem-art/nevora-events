export type PersonalMode = 'assistant' | 'advisor' | 'builder';

export interface PersonalProfile {
  userId: string;
  userName: string;
  mode: PersonalMode;
  preferences?: Record<string, unknown>;
}
