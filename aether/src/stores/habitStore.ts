import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface Habit {
  id: string;
  label: string;
  icon: string; // Lucide icon name
  color: string; // Tailwind gradient or color classes
  completed: boolean;
}

export interface HabitState {
  date: string; // ISO date string: "2026-05-15"
  habits: Habit[];
  toggleHabit: (id: string) => void;
  resetHabits: () => void;
}

export const DEFAULT_HABITS: Habit[] = [
  { id: 'hydrate',  label: 'Hydrate',  icon: 'droplet', color: 'bg-blue-500/80',    completed: false },
  { id: 'exercise', label: 'Exercise', icon: 'dumbbell', color: 'bg-orange-500/80', completed: false },
  { id: 'read',     label: 'Read',     icon: 'book', color: 'bg-emerald-500/80', completed: false },
  { id: 'meditate', label: 'Meditate', icon: 'moon', color: 'bg-purple-500/80',  completed: false },
];

export const useHabitStore = create<HabitState>()(
  persist(
    (set) => ({
      date: new Date().toISOString().split('T')[0],
      habits: DEFAULT_HABITS,
      toggleHabit: (id) => set((state) => ({
        habits: state.habits.map((habit) =>
          habit.id === id ? { ...habit, completed: !habit.completed } : habit
        ),
      })),
      resetHabits: () => set({ habits: DEFAULT_HABITS }),
    }),
    {
      name: 'aether.habits',
      storage: createChromeStorage<HabitState>(),
    }
  )
);
