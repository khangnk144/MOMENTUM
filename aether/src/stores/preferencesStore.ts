import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  accentColor: string;
  backgroundMode: 'image' | 'video' | 'gradient';
  blurIntensity: number;
  widgetVisibility: {
    weather: boolean;
    quotes: boolean;
    tasks: boolean;
    calendar: boolean;
    music: boolean;
    habits: boolean;
    pomodoro: boolean;
  };
  reducedMotion: boolean;
  userName: string;
}

export interface PreferencesActions {
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  setUserName: (name: string) => void;
  toggleWidget: (widget: keyof UserPreferences['widgetVisibility']) => void;
  resetAll: () => void;
}

export type PreferencesState = UserPreferences & PreferencesActions;

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'dark',
  accentColor: '#06b6d4',
  backgroundMode: 'image',
  blurIntensity: 4,
  widgetVisibility: {
    weather: true,
    quotes: true,
    tasks: true,
    calendar: true,
    music: true,
    habits: true,
    pomodoro: true,
  },
  reducedMotion: false,
  userName: 'User',
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,
      setTheme: (theme) => set({ theme }),
      setUserName: (name) => set({ userName: name }),
      toggleWidget: (widget) => set((state) => ({
        widgetVisibility: {
          ...state.widgetVisibility,
          [widget]: !state.widgetVisibility[widget]
        }
      })),
      resetAll: () => set(DEFAULT_PREFERENCES),
    }),
    {
      name: 'aether.preferences',
      storage: createChromeStorage<PreferencesState>(),
    }
  )
);
