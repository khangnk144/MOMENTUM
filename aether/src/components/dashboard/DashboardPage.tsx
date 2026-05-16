import { useState } from 'react';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { BackgroundLayer } from './BackgroundLayer';
import { HeroSection } from './HeroSection';
import { WeatherWidget } from '../widgets/WeatherWidget';
import { QuoteWidget } from '../widgets/QuoteWidget';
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
import { AnimatePresence, motion } from 'framer-motion';
import { Timer, Music, CheckSquare, Calendar, Target } from 'lucide-react';

export function DashboardPage() {
  const onboardingCompleted = useOnboardingStore((state) => state.completed);
  const [activeWidget, setActiveWidget] = useState<string | null>(null);

  if (!onboardingCompleted) {
    return <Onboarding />;
  }

  const toggleWidget = (id: string) => {
    setActiveWidget(prev => prev === id ? null : id);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden text-white font-sans">
      <BackgroundLayer />

      {/* TOP LEFT CONTROLS */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-30 flex items-center gap-4 sm:gap-6 pointer-events-auto scale-90 sm:scale-100 origin-top-left">
        <ThemeToggle />
        <button onClick={() => toggleWidget('pomodoro')} className={`flex flex-col items-center gap-1.5 transition-colors ${activeWidget === 'pomodoro' ? 'text-cyan-400' : 'text-white/70 hover:text-white'}`}>
          <Timer className="w-6 h-6" />
          <span className="text-[11px] font-semibold tracking-wide uppercase drop-shadow-md">Timer</span>
        </button>
        <button onClick={() => toggleWidget('music')} className={`flex flex-col items-center gap-1.5 transition-colors ${activeWidget === 'music' ? 'text-cyan-400' : 'text-white/70 hover:text-white'}`}>
          <Music className="w-6 h-6" />
          <span className="text-[11px] font-semibold tracking-wide uppercase drop-shadow-md">Sounds</span>
        </button>
      </div>

      {/* TOP RIGHT */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-30 pointer-events-auto scale-90 sm:scale-100 origin-top-right">
        <WeatherWidget />
      </div>

      {/* CENTER HERO */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <div className="pointer-events-auto flex flex-col items-center mt-[-5%] w-full max-w-2xl px-4">
          <HeroSection />
        </div>
      </div>

      {/* BOTTOM CENTER (Quote) */}
      <div className="absolute bottom-4 left-0 right-0 z-30 pointer-events-auto flex justify-center w-full px-4">
        <QuoteWidget />
      </div>

      {/* RIGHT EDGE FLOATING BUTTONS */}
      <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-6 z-30 flex flex-col gap-2 sm:gap-4 pointer-events-auto scale-75 sm:scale-100 origin-right">
        <button onClick={() => toggleWidget('todo')} className={`backdrop-blur-xl border p-3 rounded-2xl flex flex-col items-center gap-1.5 w-20 transition-all shadow-lg ${activeWidget === 'todo' ? 'bg-white/30 border-white/40 text-white' : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20 hover:text-white'}`}>
          <CheckSquare className="w-5 h-5" />
          <span className="text-[11px] font-medium">Tasks</span>
        </button>
        <button onClick={() => toggleWidget('calendar')} className={`backdrop-blur-xl border p-3 rounded-2xl flex flex-col items-center gap-1.5 w-20 transition-all shadow-lg ${activeWidget === 'calendar' ? 'bg-white/30 border-white/40 text-white' : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20 hover:text-white'}`}>
          <Calendar className="w-5 h-5" />
          <span className="text-[11px] font-medium">Calendar</span>
        </button>
        <button onClick={() => toggleWidget('habit')} className={`backdrop-blur-xl border p-3 rounded-2xl flex flex-col items-center gap-1.5 w-20 transition-all shadow-lg ${activeWidget === 'habit' ? 'bg-white/30 border-white/40 text-white' : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20 hover:text-white'}`}>
          <Target className="w-5 h-5" />
          <span className="text-[11px] font-medium">Habits</span>
        </button>
      </div>

      {/* WIDGET PANELS (POPOVERS) */}
      <AnimatePresence>
        {activeWidget === 'pomodoro' && (
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} className="absolute top-20 sm:top-28 left-4 sm:left-8 z-40 pointer-events-auto drop-shadow-2xl max-w-[calc(100vw-2rem)]">
            <PomodoroTimer />
          </motion.div>
        )}
        {activeWidget === 'music' && (
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} className="absolute top-20 sm:top-28 left-20 sm:left-28 z-40 pointer-events-auto drop-shadow-2xl max-w-[calc(100vw-2rem)]">
            <MusicPlayer />
          </motion.div>
        )}
        {activeWidget === 'todo' && (
          <motion.div initial={{ opacity: 0, x: 20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.95 }} className="absolute top-1/2 -translate-y-1/2 right-20 sm:right-32 z-40 pointer-events-auto drop-shadow-2xl max-h-[80vh] overflow-hidden rounded-3xl max-w-[calc(100vw-5rem)] w-full sm:w-auto">
            <TodoList />
          </motion.div>
        )}
        {activeWidget === 'calendar' && (
          <motion.div initial={{ opacity: 0, x: 20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.95 }} className="absolute top-1/2 -translate-y-1/2 right-20 sm:right-32 z-40 pointer-events-auto drop-shadow-2xl max-w-[calc(100vw-5rem)]">
            <CalendarWidget />
          </motion.div>
        )}
        {activeWidget === 'habit' && (
          <motion.div initial={{ opacity: 0, x: 20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.95 }} className="absolute top-1/2 -translate-y-1/2 right-20 sm:right-32 z-40 pointer-events-auto drop-shadow-2xl max-w-[calc(100vw-5rem)]">
            <HabitTracker />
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
