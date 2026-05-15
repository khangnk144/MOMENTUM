import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface AudioPreferences {
  volume: number;
  selectedSound: string;
  autoplayEnabled: false;
  muted: boolean;
}

export interface AudioActions {
  isPlaying: boolean;
  play: () => void;
  pause: () => void;
  setVolume: (volume: number) => void;
  selectSound: (sound: string) => void;
  toggleMute: () => void;
}

export type AudioState = AudioPreferences & AudioActions;

export const DEFAULT_AUDIO: AudioPreferences = {
  volume: 0.5,
  selectedSound: 'lofi',
  autoplayEnabled: false,
  muted: false,
};

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      ...DEFAULT_AUDIO,
      isPlaying: false, // Transient state, not persisted
      play: () => set({ isPlaying: true }),
      pause: () => set({ isPlaying: false }),
      setVolume: (volume) => set({ volume }),
      selectSound: (sound) => set({ selectedSound: sound }),
      toggleMute: () => set((state) => ({ muted: !state.muted })),
    }),
    {
      name: 'aether.audio',
      storage: createChromeStorage(),
      partialize: (state) => {
        // Don't persist isPlaying state
        const { isPlaying, ...rest } = state;
        return rest as unknown as AudioState;
      },
    }
  )
);
