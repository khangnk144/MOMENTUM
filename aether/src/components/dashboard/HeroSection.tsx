import { Greeting } from './Greeting';
import { Clock } from './Clock';
import { FocusInput } from './FocusInput';
import { QuoteWidget } from '../widgets/QuoteWidget';
import { useFocusStore } from '../../stores/focusStore';
import { usePreferencesStore } from '../../stores/preferencesStore';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

export function HeroSection() {
  const isRunning = useFocusStore((state) => state.isRunning);
  const widgetVisibility = usePreferencesStore((state) => state.widgetVisibility);
  const remainingTime = useFocusStore((state) => state.remainingTime);
  const activeTask = useFocusStore((state) => state.activeTask);
  const mode = useFocusStore((state) => state.mode);
  const startTimer = useFocusStore((state) => state.startTimer);
  const pauseTimer = useFocusStore((state) => state.pauseTimer);
  const resetTimer = useFocusStore((state) => state.resetTimer);
  const tick = useFocusStore((state) => state.tick);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        tick();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  // Show focus mode if running or if a task is set and time has elapsed
  const isFocusMode = isRunning || (remainingTime < 1500 && activeTask);

  if (isFocusMode) {
    return (
      <div className="flex flex-col items-center justify-center text-center px-4">
        {/* Mode Labels */}
        <div className="flex gap-4 text-xs font-semibold tracking-widest uppercase mb-4">
          <span className={`${mode === 'focus' ? 'text-white' : 'text-white/40'}`}>Focus</span>
          <span className={`${mode === 'break' ? 'text-white' : 'text-white/40'}`}>Break</span>
        </div>

        {/* Large Timer */}
        <div className="text-6xl sm:text-8xl md:text-[140px] font-bold tracking-tight text-white leading-none mb-4 drop-shadow-lg">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>

        {/* Active Task */}
        <div className="text-2xl font-light text-white/80 mb-2">
          {mode === 'focus' ? 'Focusing on:' : 'Break time:'}
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl font-medium text-white max-w-2xl mb-8 drop-shadow-md px-4">
          {activeTask || "Staying productive"}
        </div>

        {/* Controls */}
        <div className="flex gap-4 items-center">
          <button
            onClick={() => isRunning ? pauseTimer() : startTimer()}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200"
          >
            {isRunning ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-0.5" />
            )}
          </button>
          <button
            onClick={resetTimer}
            className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 gap-0">
      <Clock />
      <Greeting />
      <FocusInput />
      {widgetVisibility.quotes && (
        <div className="mt-5">
          <QuoteWidget />
        </div>
      )}
    </div>
  );
}
