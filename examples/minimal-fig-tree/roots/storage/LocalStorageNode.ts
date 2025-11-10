// 🪴 Roots — Local Storage Implementation
import { StorageChannel } from '../../trunk/channels/StorageChannel';

export class LocalStorageNode implements StorageChannel {
  private data = new Map<string, unknown>();

  async save(key: string, value: unknown): Promise<void> {
    this.data.set(key, value);
  }

  async load(key: string): Promise<unknown | undefined> {
    return this.data.get(key);
  }

  async delete(key: string): Promise<void> {
    this.data.delete(key);
  }

  // Utility for debugging
  getAllKeys(): string[] {
    return Array.from(this.data.keys());
  }
}
