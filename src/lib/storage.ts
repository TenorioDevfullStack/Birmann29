export interface StorageAdapter {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  reset(key?: string): void;
  export(): Record<string, unknown>;
}

const isBrowser = typeof window !== "undefined";

export class LocalStorageAdapter implements StorageAdapter {
  private prefix: string;

  constructor(prefix = "") {
    this.prefix = prefix;
  }

  private getKey(key: string) {
    return `${this.prefix}${key}`;
  }

  get<T>(key: string): T | null {
    if (!isBrowser) {
      return null;
    }
    const value = window.localStorage.getItem(this.getKey(key));
    if (!value) {
      return null;
    }
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T) {
    if (!isBrowser) {
      return;
    }
    window.localStorage.setItem(this.getKey(key), JSON.stringify(value));
  }

  reset(key?: string) {
    if (!isBrowser) {
      return;
    }
    if (key) {
      window.localStorage.removeItem(this.getKey(key));
      return;
    }
    const keysToRemove: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const keyName = window.localStorage.key(index);
      if (keyName && keyName.startsWith(this.prefix)) {
        keysToRemove.push(keyName);
      }
    }
    keysToRemove.forEach((keyName) => window.localStorage.removeItem(keyName));
  }

  export() {
    if (!isBrowser) {
      return {};
    }
    const snapshot: Record<string, unknown> = {};
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const keyName = window.localStorage.key(index);
      if (!keyName || !keyName.startsWith(this.prefix)) {
        continue;
      }
      const raw = window.localStorage.getItem(keyName);
      if (!raw) {
        continue;
      }
      const strippedKey = keyName.replace(this.prefix, "");
      try {
        snapshot[strippedKey] = JSON.parse(raw);
      } catch {
        snapshot[strippedKey] = raw;
      }
    }
    return snapshot;
  }
}

export const storage = new LocalStorageAdapter("birmann29:v2:");
