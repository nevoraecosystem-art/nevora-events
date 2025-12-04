import { Logger } from '../../shared/utils/Logger';

export interface HeartbeatEvent {
  timestamp: string;
  interval: number;
}

export const HeartbeatLogger = {
  logHeartbeat(event: HeartbeatEvent): void {
    Logger.debug(`Heartbeat at ${event.timestamp} (interval ${event.interval}ms)`);
  },
  logWarning(message: string): void {
    Logger.warn(`Heartbeat warning: ${message}`);
  },
};
