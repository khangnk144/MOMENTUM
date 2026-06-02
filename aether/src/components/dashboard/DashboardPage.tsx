import { useEffect } from 'react';
import type { ComponentType } from 'react';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { usePreferencesStore } from '../../stores/preferencesStore';
import { useUiStore, type WidgetId } from '../../stores/uiStore';
import { BackgroundLayer } from './BackgroundLayer';
import { HeroSection } from './HeroSection';
import { WeatherWidget } from '../widgets/WeatherWidget';
import { TodoList } from '../tasks/TodoList';
import { CalendarWidget } from '../widgets/CalendarWidget';
import { HabitTracker } from '../widgets/HabitTracker';
import { PomodoroTimer } from '../widgets/PomodoroTimer';
import { MusicPlayer } from '../widgets/MusicPlayer';
import { ThemeToggle } from '../ui/ThemeToggle';
import { SettingsPanel } from '../panels/SettingsPanel';
import { BackgroundSelector } from '../panels/BackgroundSelector';
import { KeyboardShortcuts } from '../panels/KeyboardShortcuts';
import { AISidebar } from '../panels/AISidebar';
import { Onboarding } from '../panels/Onboarding';
import { QuickShortcuts } from '../layout/QuickShortcuts';
import { AnimatePresence, motion } from 'framer-motion';
import { Timer, Music, CheckSquare, Calendar, Target } from 'lucide-react';

type WidgetConfig = {
  id: WidgetId;
  label: string;
  icon: typeof Timer;
  component: ComponentType;
  position: 'left' | 'right';
  visibilityKey: keyof ReturnType<typeof usePreferencesStore.getState>['widgetVisibility'];
};

const widgets: WidgetConfig[] = [
  { id: 'pomodoro', label: 'Timer', icon: Timer, component: PomodoroTimer, position: 'left', visibilityKey: 'pomodoro' },
  { id: 'music', label: 'Sounds', icon: Music, component: MusicPlayer, position: 'left', visibilityKey: 'music' },
  { id: 'todo', label: 'Tasks', icon: CheckSquare, component: TodoList, position: 'right', visibilityKey: 'tasks' },
  { id: 'calendar', label: 'Calendar', icon: Calendar, component: CalendarWidget, position: 'right', visibilityKey: 'calendar' },
  { id: 'habit', label: 'Habits', icon: Target, component: HabitTracker, position: 'right', visibilityKey: 'habits' },
];

export function DashboardPage() {
  const onboardingCompleted = useOnboardingStore((state) => state.completed);
  const theme = usePreferencesStore((state) => state.theme);
  const widgetVisibility = usePreferencesStore((state) => state.widgetVisibility);
  const activeWidget = useUiStore((state) => state.activeWidget);
  const toggleWidget = useUiStore((state) => state.toggleWidget);
  const closeAll = useUiStore((state) => state.closeAll);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAll();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAll]);

  if (!onboardingCompleted) {
    return <Onboarding />;
  }

  const visibleWidgets = widgets.filter((widget) => widgetVisibility[widget.visibilityKey]);
  const leftWidgets = visibleWidgets.filter((widget) => widget.position === 'left');
  const rightWidgets = visibleWidgets.filter((widget) => widget.position === 'right');
  const activeWidgetConfig = visibleWidgets.find((widget) => widget.id === activeWidget);
  const ActiveWidget = activeWidgetConfig?.component;

  return (
    <div className="relative h-screen w-full overflow-hidden font-sans text-white">
      <BackgroundLayer />

      <main className="relative z-10 grid h-[100dvh] grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-5 py-5 sm:px-8">
        <header className="flex min-h-14 items-start justify-between gap-4">
          <div
            className="flex max-w-[calc(100vw-2.5rem)] items-center gap-1.5 overflow-x-auto rounded-2xl p-1.5 custom-scrollbar sm:gap-2"
            style={{
              background: 'rgba(0,0,0,0.18)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.07)',
            }}
          >
            <ThemeToggle />
            {leftWidgets.map((widget) => (
              <WidgetButton key={widget.id} widget={widget} activeWidget={activeWidget} onToggle={toggleWidget} />
            ))}
          </div>

          {widgetVisibility.weather && (
            <div className="hidden shrink-0 md:block">
              <WeatherWidget />
            </div>
          )}
        </header>

        <section className="grid min-h-0 grid-cols-1 items-center gap-4 lg:grid-cols-[80px_minmax(0,1fr)_80px]">
          <div className="hidden lg:block" />
          <div className="mx-auto flex w-full max-w-3xl items-center justify-center">
            <HeroSection />
          </div>
          <div className="hidden flex-col items-center gap-3 lg:flex">
            {rightWidgets.map((widget) => (
              <WidgetButton key={widget.id} widget={widget} activeWidget={activeWidget} onToggle={toggleWidget} />
            ))}
          </div>
        </section>

        <footer className="flex min-h-0 flex-col items-center gap-2">
          <div className="flex max-w-full gap-2 overflow-x-auto lg:hidden">
            {rightWidgets.map((widget) => (
              <WidgetButton key={widget.id} widget={widget} activeWidget={activeWidget} onToggle={toggleWidget} />
            ))}
          </div>
          <QuickShortcuts />
        </footer>
      </main>

      <AnimatePresence>
        {ActiveWidget && activeWidgetConfig && (
          <motion.div
            key={activeWidgetConfig.id}
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            className={`absolute z-40 max-h-[72vh] w-[calc(100vw-2rem)] overflow-y-auto rounded-3xl pointer-events-auto drop-shadow-2xl custom-scrollbar sm:w-auto ${
              activeWidgetConfig.position === 'left'
                ? 'left-5 top-24 sm:left-8 sm:top-28'
                : 'right-5 bottom-36 lg:right-32 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2'
            }`}
          >
            <ActiveWidget />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlays */}
      <KeyboardShortcuts />
      <SettingsPanel />
      <BackgroundSelector />
      <AISidebar />
    </div>
  );
}

type WidgetButtonProps = {
  widget: WidgetConfig;
  activeWidget: WidgetId | null;
  onToggle: (widget: WidgetId) => void;
};

function WidgetButton({ widget, activeWidget, onToggle }: WidgetButtonProps) {
  const Icon = widget.icon;
  const isActive = activeWidget === widget.id;

  return (
    <button
      onClick={() => onToggle(widget.id)}
      className="flex shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border transition-all duration-200"
      style={{
        height: '48px',
        width: '52px',
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '0.02em',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        ...(isActive ? {
          background: 'rgba(255,255,255,0.22)',
          borderColor: 'rgba(255,255,255,0.35)',
          color: 'white',
          boxShadow: '0 4px 16px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2)',
          transform: 'translateY(-1px)',
        } : {
          background: 'rgba(255,255,255,0.07)',
          borderColor: 'rgba(255,255,255,0.1)',
          color: 'rgba(255,255,255,0.7)',
        }),
      }}
    >
      <Icon className="h-4.5 w-4.5" style={{ width: '18px', height: '18px' }} />
      <span className="max-w-full truncate px-1">{widget.label}</span>
    </button>
  );
}
