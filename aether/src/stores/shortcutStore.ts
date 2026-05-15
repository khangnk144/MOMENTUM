import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface Shortcut {
  id: string;
  title: string;
  url: string;
  icon: string;
  color: string;
  order: number;
}

export interface ShortcutState {
  shortcuts: Shortcut[];
  addShortcut: (title: string, url: string, icon?: string) => void;
  updateShortcut: (id: string, data: Partial<Shortcut>) => void;
  deleteShortcut: (id: string) => void;
  reorderShortcuts: (fromIndex: number, toIndex: number) => void;
}

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', title: 'Mail',     url: 'https://mail.google.com',      icon: 'mail',        color: 'from-blue-500 to-blue-600',    order: 0 },
  { id: '2', title: 'Calendar', url: 'https://calendar.google.com',  icon: 'calendar',    color: 'from-purple-500 to-purple-600', order: 1 },
  { id: '3', title: 'Notes',    url: 'https://keep.google.com',      icon: 'sticky-note', color: 'from-emerald-500 to-emerald-600', order: 2 },
  { id: '4', title: 'Music',    url: 'https://music.youtube.com',    icon: 'music',       color: 'from-pink-500 to-pink-600',    order: 3 },
  { id: '5', title: 'GitHub',   url: 'https://github.com',           icon: 'github',      color: 'from-slate-500 to-slate-600',  order: 4 },
  { id: '6', title: 'Settings', url: '#settings',                    icon: 'settings',    color: 'from-gray-500 to-gray-600',    order: 5 },
];

export const useShortcutStore = create<ShortcutState>()(
  persist(
    (set) => ({
      shortcuts: DEFAULT_SHORTCUTS,
      addShortcut: (title, url, icon = 'link') => set((state) => ({
        shortcuts: [
          ...state.shortcuts,
          {
            id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
            title,
            url,
            icon,
            color: 'from-gray-500 to-gray-600',
            order: state.shortcuts.length,
          },
        ],
      })),
      updateShortcut: (id, data) => set((state) => ({
        shortcuts: state.shortcuts.map((s) => s.id === id ? { ...s, ...data } : s),
      })),
      deleteShortcut: (id) => set((state) => ({
        shortcuts: state.shortcuts.filter((s) => s.id !== id),
      })),
      reorderShortcuts: (fromIndex, toIndex) => set((state) => {
        const newShortcuts = [...state.shortcuts];
        const [moved] = newShortcuts.splice(fromIndex, 1);
        newShortcuts.splice(toIndex, 0, moved);
        return {
          shortcuts: newShortcuts.map((s, index) => ({ ...s, order: index })),
        };
      }),
    }),
    {
      name: 'aether.shortcuts',
      storage: createChromeStorage(),
    }
  )
);
