// EnvLoader provides a single place to fetch environment variables.
// In this scaffolded environment, values are returned from process.env or defaults.

export class EnvLoader {
  static get(key: string, fallback?: string): string {
    const value = process.env[key];
    if (value !== undefined) {
      return value;
    }
    if (fallback !== undefined) {
      return fallback;
    }
    throw new Error(`Env variable ${key} not found`);
  }
}
