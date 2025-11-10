// 🌳 Trunk — Outbound Channel (Infrastructure Contract)
export interface StorageChannel {
  save(key: string, value: unknown): Promise<void>;
  load(key: string): Promise<unknown | undefined>;
  delete(key: string): Promise<void>;
}
