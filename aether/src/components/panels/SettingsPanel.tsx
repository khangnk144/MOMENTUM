import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckSquare, Clock, CloudSun, Music, Quote, Settings, Target, Timer, User, X } from 'lucide-react';
import { useBackgroundStore } from '../../stores/backgroundStore';
import { useCalendarStore } from '../../stores/calendarStore';
import { useFocusStore } from '../../stores/focusStore';
import { useHabitStore } from '../../stores/habitStore';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { usePreferencesStore } from '../../stores/preferencesStore';
import { useShortcutStore } from '../../stores/shortcutStore';
import { useTaskStore } from '../../stores/taskStore';
import { useUiStore } from '../../stores/uiStore';

const widgetSettings = [
  { id: 'weather', label: 'Weather', icon: CloudSun },
  { id: 'quotes', label: 'Quotes', icon: Quote },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'music', label: 'Sounds', icon: Music },
  { id: 'habits', label: 'Habits', icon: Target },
  { id: 'pomodoro', label: 'Timer', icon: Timer },
] as const;

export function SettingsPanel() {
  const isOpen = useUiStore((state) => state.activePanel === 'settings');
  const openPanel = useUiStore((state) => state.openPanel);
  const closePanel = useUiStore((state) => state.closePanel);
  const theme = usePreferencesStore((state) => state.theme);
  const setTheme = usePreferencesStore((state) => state.setTheme);
  const userName = usePreferencesStore((state) => state.userName);
  const setUserName = usePreferencesStore((state) => state.setUserName);
  const widgetVisibility = usePreferencesStore((state) => state.widgetVisibility);
  const toggleWidget = usePreferencesStore((state) => state.toggleWidget);
  const resetAll = usePreferencesStore((state) => state.resetAll);
  const resetOnboarding = useOnboardingStore((state) => state.resetOnboarding);
  const resetTimer = useFocusStore((state) => state.resetTimer);
  const resetHabits = useHabitStore((state) => state.resetHabits);
  const resetEvents = useCalendarStore((state) => state.resetEvents);
  const resetShortcuts = useShortcutStore((state) => state.resetShortcuts);
  const resetBackground = useBackgroundStore((state) => state.resetBackground);
  const resetTasks = useTaskStore((state) => state.resetTasks);

  const [localUserName, setLocalUserName] = useState(userName);

  useEffect(() => {
    setLocalUserName(userName);
  }, [userName]);

  const handleSaveName = () => {
    const nextName = localUserName.trim();
    if (nextName) {
      setUserName(nextName);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleResetDashboard = () => {
    resetAll();
    resetOnboarding();
    resetTimer();
    resetHabits();
    resetEvents();
    resetShortcuts();
    resetTasks();
    resetBackground();
    closePanel();
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        onClick={() => openPanel('settings')}
        className="fixed left-4 top-36 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-lg backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-white/15 sm:bottom-8 sm:left-8 sm:top-auto sm:h-14 sm:w-14"
        title="Settings"
      >
        <Settings className="w-6 h-6 text-white/90" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
              onClick={closePanel}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-md bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/20">
                <h2 className="text-white/90 text-2xl font-light">Settings</h2>
                <button
                  onClick={closePanel}
                  className="text-white/60 hover:text-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="max-h-[72vh] space-y-6 overflow-y-auto p-6 custom-scrollbar">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={localUserName}
                      onChange={(e) => setLocalUserName(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:bg-white/15 focus:border-white/30"
                      placeholder="Your name"
                    />
                    <button
                      onClick={handleSaveName}
                      className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors duration-200"
                    >
                      Save changes
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <span className="text-white/90 text-sm">Dark Mode</span>
                    <button
                      onClick={toggleTheme}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                        theme === 'dark' ? 'bg-cyan-500' : 'bg-white/30'
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 w-4 h-4 bg-white rounded-full"
                        animate={{ left: theme === 'dark' ? '28px' : '4px' }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <Settings className="w-4 h-4" />
                    <span>Widgets</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {widgetSettings.map((item) => {
                      const Icon = item.icon;
                      const enabled = widgetVisibility[item.id];
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleWidget(item.id)}
                          className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-left text-sm transition ${
                            enabled
                              ? 'border-cyan-400/35 bg-cyan-400/15 text-white'
                              : 'border-white/10 bg-white/5 text-white/55 hover:bg-white/10'
                          }`}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Data</span>
                  </div>
                  <button
                    onClick={handleResetDashboard}
                    className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-2xl px-4 py-3 text-red-300 text-sm transition-all duration-200"
                  >
                    Reset Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
