export interface AppConfigShape {
  port: number;
  enableNLE: boolean;
  heartbeatIntervalMs: number;
  env: string;
}

// Simple in-memory configuration with sensible defaults.
export const AppConfig: AppConfigShape = {
  port: Number(process.env.PORT) || 3000,
  enableNLE: true,
  heartbeatIntervalMs: 1_000,
  env: process.env.NODE_ENV || 'development',
};
