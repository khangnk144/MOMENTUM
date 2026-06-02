export const storageService = {
  async getItem<T>(key: string): Promise<T | null> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        return new Promise((resolve) => {
          chrome.storage.local.get([key], (result) => {
            resolve((result[key] as T) || null);
          });
        });
      }
      
      const val = localStorage.getItem(key);
      if (!val) return null;
      return JSON.parse(val) as T;
    } catch (error) {
      console.error(`Error getting item ${key} from storage:`, error);
      return null;
    }
  },

  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        return new Promise((resolve) => {
          chrome.storage.local.set({ [key]: value }, () => {
            resolve();
          });
        });
      }
      
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting item ${key} in storage:`, error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        return new Promise((resolve) => {
          chrome.storage.local.remove([key], () => {
            resolve();
          });
        });
      }
      
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing item ${key} from storage:`, error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        return new Promise((resolve) => {
          chrome.storage.local.clear(() => {
            resolve();
          });
        });
      }
      
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
};

// Custom adapter for Zustand persist middleware.
export function createChromeStorage<T>(): PersistStorage<T> {
  return {
    getItem: (name: string): Promise<StorageValue<T> | null> => storageService.getItem<StorageValue<T>>(name),
    setItem: (name: string, value: StorageValue<T>): Promise<void> => storageService.setItem(name, value),
    removeItem: (name: string): Promise<void> => storageService.removeItem(name),
  };
}
import type { PersistStorage, StorageValue } from 'zustand/middleware';
