import { create } from 'zustand';

export type WidgetId = 'pomodoro' | 'music' | 'todo' | 'calendar' | 'habit';
export type PanelId = 'settings' | 'backgrounds' | 'shortcuts' | 'ai';

type UiState = {
  activeWidget: WidgetId | null;
  activePanel: PanelId | null;
  toggleWidget: (widget: WidgetId) => void;
  openPanel: (panel: PanelId) => void;
  togglePanel: (panel: PanelId) => void;
  closeWidget: () => void;
  closePanel: () => void;
  closeAll: () => void;
};

export const useUiStore = create<UiState>()((set) => ({
  activeWidget: null,
  activePanel: null,
  toggleWidget: (widget) =>
    set((state) => ({
      activeWidget: state.activeWidget === widget ? null : widget,
      activePanel: null,
    })),
  openPanel: (panel) => set({ activePanel: panel, activeWidget: null }),
  togglePanel: (panel) =>
    set((state) => ({
      activePanel: state.activePanel === panel ? null : panel,
      activeWidget: null,
    })),
  closeWidget: () => set({ activeWidget: null }),
  closePanel: () => set({ activePanel: null }),
  closeAll: () => set({ activeWidget: null, activePanel: null }),
}));
