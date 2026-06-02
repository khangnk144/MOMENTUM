import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface BackgroundPreferences {
  sourceType: 'preset' | 'custom';
  currentUrl: string;
  overlayOpacity: number;
  blurEnabled: boolean;
  vignetteEnabled: boolean;
}

export interface BackgroundActions {
  setBackgroundUrl: (url: string) => void;
  setSourceType: (type: 'preset' | 'custom') => void;
  setOverlayOpacity: (opacity: number) => void;
  toggleBlur: () => void;
  toggleVignette: () => void;
  resetBackground: () => void;
}

export type BackgroundState = BackgroundPreferences & BackgroundActions;

export const DEFAULT_BACKGROUNDS = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1776490131077-66650176062c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Misty Mountains',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1771387925581-cb0e1d64f506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Snowy Peak',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1768069840884-4eb30572a3ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Valley Village',
  },

  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1548913344-66177da9425e?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    name: 'Pic 4',
  },
  {
    id: '5',
    url: 'https://plus.unsplash.com/premium_photo-1754251367751-7ab8d8cac122?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    name: 'Pic 5',
  },
];

export const DEFAULT_BACKGROUND: BackgroundPreferences = {
  sourceType: 'preset',
  currentUrl: DEFAULT_BACKGROUNDS[0].url,
  overlayOpacity: 0.5,
  blurEnabled: true,
  vignetteEnabled: true,
};

export const useBackgroundStore = create<BackgroundState>()(
  persist(
    (set) => ({
      ...DEFAULT_BACKGROUND,
      setBackgroundUrl: (url) => set({ currentUrl: url }),
      setSourceType: (type) => set({ sourceType: type }),
      setOverlayOpacity: (opacity) => set({ overlayOpacity: opacity }),
      toggleBlur: () => set((state) => ({ blurEnabled: !state.blurEnabled })),
      toggleVignette: () => set((state) => ({ vignetteEnabled: !state.vignetteEnabled })),
      resetBackground: () => set(DEFAULT_BACKGROUND),
    }),
    {
      name: 'aether.background',
      storage: createChromeStorage<BackgroundState>(),
    }
  )
);
