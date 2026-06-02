import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export type CalendarEvent = {
  id: string;
  date: string;
  title: string;
};

type CalendarState = {
  events: CalendarEvent[];
  addEvent: (date: string, title: string) => void;
  deleteEvent: (id: string) => void;
  resetEvents: () => void;
};

const createId = (): string =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 10);

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set) => ({
      events: [],
      addEvent: (date, title) =>
        set((state) => ({
          events: [...state.events, { id: createId(), date, title }],
        })),
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),
      resetEvents: () => set({ events: [] }),
    }),
    {
      name: 'aether.calendar',
      storage: createChromeStorage<CalendarState>(),
    }
  )
);
