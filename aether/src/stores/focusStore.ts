import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface FocusSession {
  activeTask: string;
  isCompleted: boolean;
  isRunning: boolean;
  startedAt: number | null;
  duration: number;
  remainingTime: number;
  mode: 'focus' | 'break';
  completedSessions: number;
}

export interface FocusActions {
  setFocusTask: (task: string) => void;
  toggleComplete: () => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
}

export type FocusState = FocusSession & FocusActions;

export const DEFAULT_FOCUS: FocusSession = {
  activeTask: '',
  isCompleted: false,
  isRunning: false,
  startedAt: null,
  duration: 1500,
  remainingTime: 1500,
  mode: 'focus',
  completedSessions: 0,
};

export const useFocusStore = create<FocusState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_FOCUS,
      setFocusTask: (task) => set({ activeTask: task }),
      toggleComplete: () => set((state) => ({ isCompleted: !state.isCompleted })),
      startTimer: () => set({ isRunning: true, startedAt: Date.now() }),
      pauseTimer: () => set({ isRunning: false }),
      resetTimer: () => set({ isRunning: false, remainingTime: get().duration, startedAt: null }),
      tick: () => set((state) => {
        if (!state.isRunning) return state;
        const newRemaining = state.remainingTime - 1;
        if (newRemaining <= 0) {
          // Timer completed
          return {
            isRunning: false,
            completedSessions: state.completedSessions + 1,
            mode: state.mode === 'focus' ? 'break' : 'focus',
            remainingTime: state.mode === 'focus' ? 300 : state.duration, // 5 min break or reset duration
            startedAt: null,
          };
        }
        return { remainingTime: newRemaining };
      }),
    }),
    {
      name: 'aether.focus',
      storage: createChromeStorage(),
    }
  )
);
