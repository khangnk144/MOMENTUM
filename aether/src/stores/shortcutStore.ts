import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export type Shortcut = {
  id: string;
  label: string;
  url: string;
  icon: 'mail' | 'calendar' | 'notes' | 'music' | 'github' | 'search';
  color: string;
};

type ShortcutState = {
  shortcuts: Shortcut[];
  addShortcut: (shortcut: Omit<Shortcut, 'id'>) => void;
  updateShortcut: (id: string, shortcut: Omit<Shortcut, 'id'>) => void;
  deleteShortcut: (id: string) => void;
  resetShortcuts: () => void;
};

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: 'mail', label: 'Mail', url: 'https://mail.google.com', icon: 'mail', color: 'bg-sky-500/85' },
  { id: 'calendar', label: 'Calendar', url: 'https://calendar.google.com', icon: 'calendar', color: 'bg-violet-500/85' },
  { id: 'notes', label: 'Notes', url: 'https://keep.google.com', icon: 'notes', color: 'bg-emerald-500/85' },
  { id: 'music', label: 'Music', url: 'https://music.youtube.com', icon: 'music', color: 'bg-rose-500/85' },
  { id: 'github', label: 'GitHub', url: 'https://github.com', icon: 'github', color: 'bg-slate-600/85' },
];

const createId = (): string =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 10);

export const useShortcutStore = create<ShortcutState>()(
  persist(
    (set) => ({
      shortcuts: DEFAULT_SHORTCUTS,
      addShortcut: (shortcut) =>
        set((state) => ({
          shortcuts: [...state.shortcuts, { ...shortcut, id: createId() }],
        })),
      updateShortcut: (id, shortcut) =>
        set((state) => ({
          shortcuts: state.shortcuts.map((item) => (item.id === id ? { ...shortcut, id } : item)),
        })),
      deleteShortcut: (id) =>
        set((state) => ({
          shortcuts: state.shortcuts.filter((item) => item.id !== id),
        })),
      resetShortcuts: () => set({ shortcuts: DEFAULT_SHORTCUTS }),
    }),
    {
      name: 'aether.shortcuts',
      storage: createChromeStorage<ShortcutState>(),
    }
  )
);
