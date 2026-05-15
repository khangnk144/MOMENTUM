import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WidgetLayout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
}

interface LayoutState {
  layouts: { [key: string]: WidgetLayout[] };
  isEditMode: boolean;
  setLayouts: (layouts: { [key: string]: WidgetLayout[] }) => void;
  toggleEditMode: () => void;
  resetLayouts: () => void;
}

const defaultLayouts = {
  lg: [
    { i: 'clock', x: 4, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: 'pomodoro', x: 0, y: 0, w: 3, h: 4, minW: 2, minH: 3 },
    { i: 'music', x: 0, y: 4, w: 3, h: 5, minW: 2, minH: 3 },
    { i: 'todo', x: 9, y: 0, w: 3, h: 6, minW: 2, minH: 4 },
    { i: 'calendar', x: 9, y: 6, w: 3, h: 6, minW: 2, minH: 5 },
    { i: 'habit', x: 9, y: 12, w: 3, h: 5, minW: 2, minH: 3 },
  ]
};

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      layouts: defaultLayouts,
      isEditMode: false,
      setLayouts: (layouts) => set({ layouts }),
      toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
      resetLayouts: () => set({ layouts: defaultLayouts }),
    }),
    {
      name: 'aether-layout-storage',
    }
  )
);
