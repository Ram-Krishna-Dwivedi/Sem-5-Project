/**
 * Storage adapter layer for persisting store state
 * Provides abstraction to easily swap between localStorage, database, etc.
 */

import type { StoreState } from '../types.js';

export interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
}

/**
 * LocalStorage adapter implementation
 */
export class LocalStorageAdapter implements StorageAdapter {
  constructor(private prefix: string = 'focus-flow:') {}

  async getItem(key: string): Promise<string | null> {
    try {
      if (typeof window === 'undefined') {
        return null; // Not in browser environment
      }
      const fullKey = this.prefix + key;
      return window.localStorage.getItem(fullKey);
    } catch (error) {
      console.warn('Failed to read from localStorage:', error);
      return null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      if (typeof window === 'undefined') {
        return; // Not in browser environment
      }
      const fullKey = this.prefix + key;
      window.localStorage.setItem(fullKey, value);
    } catch (error) {
      console.warn('Failed to write to localStorage:', error);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      if (typeof window === 'undefined') {
        return; // Not in browser environment
      }
      const fullKey = this.prefix + key;
      window.localStorage.removeItem(fullKey);
    } catch (error) {
      console.warn('Failed to remove from localStorage:', error);
    }
  }

  async clear(): Promise<void> {
    try {
      if (typeof window === 'undefined') {
        return; // Not in browser environment
      }
      const keys = Object.keys(window.localStorage);
      keys.forEach((key) => {
        if (key.startsWith(this.prefix)) {
          window.localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }
}

/**
 * In-memory adapter for testing or SSR environments
 */
export class MemoryStorageAdapter implements StorageAdapter {
  private store: Map<string, string> = new Map();

  async getItem(key: string): Promise<string | null> {
    return this.store.get(key) ?? null;
  }

  async setItem(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }

  async removeItem(key: string): Promise<void> {
    this.store.delete(key);
  }

  async clear(): Promise<void> {
    this.store.clear();
  }
}

export const STORAGE_KEY = 'entities';
