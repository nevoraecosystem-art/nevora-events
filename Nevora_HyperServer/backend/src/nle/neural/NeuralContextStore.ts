export class NeuralContextStore {
  private store: Map<string, unknown> = new Map();

  public set(key: string, value: unknown): void {
    this.store.set(key, value);
  }

  public get(key: string): unknown {
    return this.store.get(key);
  }

  public getAll(): Map<string, unknown> {
    return this.store;
  }
}
