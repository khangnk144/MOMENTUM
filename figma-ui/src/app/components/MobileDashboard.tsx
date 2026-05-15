import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Settings } from 'lucide-react';
import { Clock } from './Clock';
import { Greeting } from './Greeting';
import { FocusTask } from './FocusTask';
import { WeatherWidget } from './WeatherWidget';
import { QuoteSection } from './QuoteSection';
import { TodoList } from './TodoList';
import { HabitTracker } from './HabitTracker';
import { PomodoroTimer } from './PomodoroTimer';
import { CalendarWidget } from './CalendarWidget';
import { useTheme } from '../hooks/useTheme';

interface MobileDashboardProps {
  userName: string;
}

export function MobileDashboard({ userName }: MobileDashboardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-900 light:bg-blue-50 transition-colors duration-500">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1776490131077-66650176062c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-indigo-900/60 backdrop-blur-sm light:from-blue-100/80 light:via-indigo-100/70 light:to-purple-100/60 transition-colors duration-500" />
      </div>

      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4">
        <button
          onClick={toggleTheme}
          className="bg-white/10 backdrop-blur-xl border border-white/20 w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-white/15 transition-all duration-300"
        >
          <Settings className="w-5 h-5 text-white/90" />
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-white/10 backdrop-blur-xl border border-white/20 w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-white/15 transition-all duration-300"
        >
          {menuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen p-6 pt-20 flex flex-col">
        {/* Weather - Top */}
        <div className="mb-6 w-full">
          <WeatherWidget />
        </div>

        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center mb-8 -mt-8">
          <Greeting name={userName} />
          <div className="scale-75 sm:scale-90 mb-2">
            <Clock />
          </div>
          <div className="w-full mt-6">
            <FocusTask />
          </div>
        </div>

        {/* Widgets Grid */}
        <div className="space-y-4 mb-6 w-full">
          <div className="w-full flex justify-center">
            <HabitTracker />
          </div>
          <div className="w-full flex justify-center">
            <PomodoroTimer />
          </div>
          <QuoteSection />
        </div>
      </div>

      {/* Sliding Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-slate-900/95 backdrop-blur-2xl border-l border-white/20 z-50 overflow-y-auto p-6"
            >
              <div className="space-y-6 mt-16">
                <TodoList />
                <CalendarWidget />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
