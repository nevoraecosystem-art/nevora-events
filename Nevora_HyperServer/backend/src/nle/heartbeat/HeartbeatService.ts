import { HeartbeatLogger } from './HeartbeatLogger';
import { NLEConfig } from './NLEConfig';

export class HeartbeatService {
  private lastBeat: string | null = null;

  public tick(): string {
    this.lastBeat = new Date().toISOString();
    HeartbeatLogger.logHeartbeat({ timestamp: this.lastBeat, interval: NLEConfig.heartbeatIntervalMs });
    return this.lastBeat;
  }

  public getLastBeat(): string | null {
    return this.lastBeat;
  }
}
