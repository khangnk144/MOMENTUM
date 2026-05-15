export const storageService = {
  async getItem<T>(key: string): Promise<T | null> {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) as T : null;
    }
    return new Promise((resolve) => {
      chrome.storage.local.get([key], (result) => {
        resolve((result[key] as T) || null);
      });
    });
  },

  async setItem<T>(key: string, value: T): Promise<void> {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
      localStorage.setItem(key, JSON.stringify(value));
      return;
    }
    return new Promise((resolve) => {
      chrome.storage.local.set({ [key]: value }, () => {
        resolve();
      });
    });
  },

  async removeItem(key: string): Promise<void> {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
      localStorage.removeItem(key);
      return;
    }
    return new Promise((resolve) => {
      chrome.storage.local.remove([key], () => {
        resolve();
      });
    });
  },

  async clearAll(): Promise<void> {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
      localStorage.clear();
      return;
    }
    return new Promise((resolve) => {
      chrome.storage.local.clear(() => {
        resolve();
      });
    });
  }
};

// Custom adapter for Zustand persist middleware
export function createChromeStorage() {
  return {
    getItem: async (name: string) => {
      const value = await storageService.getItem<any>(name);
      return value; // This is already the object { state: ..., version: ... } or null
    },
    setItem: async (name: string, value: any) => {
      // value is already { state: ..., version: ... } object from Zustand
      await storageService.setItem(name, value);
    },
    removeItem: async (name: string) => {
      await storageService.removeItem(name);
    }
  };
}
