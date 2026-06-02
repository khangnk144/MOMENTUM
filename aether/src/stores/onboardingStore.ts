import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface OnboardingState {
  completed: boolean;
  completedAt: number | null;
}

export interface OnboardingActions {
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

export type OnboardingStore = OnboardingState & OnboardingActions;

export const DEFAULT_ONBOARDING: OnboardingState = {
  completed: false,
  completedAt: null,
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      ...DEFAULT_ONBOARDING,
      completeOnboarding: () => set({ completed: true, completedAt: Date.now() }),
      resetOnboarding: () => set(DEFAULT_ONBOARDING),
    }),
    {
      name: 'aether.onboarding',
      storage: createChromeStorage<OnboardingStore>(),
    }
  )
);
