import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns';
import { Plus, X } from 'lucide-react';

interface CalendarEvent {
  date: Date;
  title: string;
}

export function CalendarWidget() {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDay, setSelectedDay] = useState<Date>(today);
  const [isAdding, setIsAdding] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEventTitle.trim()) {
      setEvents([...events, { date: selectedDay, title: newEventTitle }]);
      setNewEventTitle('');
      setIsAdding(false);
    }
  };

  const selectedDayEvents = events.filter((e) => isSameDay(e.date, selectedDay));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-full sm:w-80 hover:bg-white/15 transition-all duration-300"
    >
      <div className="flex justify-between items-center mb-4">
        <div className="text-white/90 text-lg font-light">{today.toLocaleDateString([], { month: 'long', year: 'numeric' })}</div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="text-white/60 hover:text-white transition-colors"
        >
          {isAdding ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-3">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
          <div key={day} className="text-center text-white/50 text-xs py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 mb-4">
        {Array.from({ length: monthStart.getDay() }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const hasEvent = events.some((event) => isSameDay(event.date, day));
          const isSelected = isSameDay(selectedDay, day);
          return (
            <button
              key={day.toString()}
              onClick={() => { setSelectedDay(day); setIsAdding(false); }}
              className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-all duration-200 relative ${
                isSelected ? 'bg-white/30 text-white font-medium' :
                isToday(day)
                  ? 'bg-cyan-500/80 text-white font-medium'
                  : 'text-white/70 hover:bg-white/20'
              }`}
            >
              {day.getDate()}
              {hasEvent && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {isAdding ? (
          <motion.form 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddEvent} 
            className="flex gap-2"
          >
            <input
              type="text"
              autoFocus
              value={newEventTitle}
              onChange={(e) => setNewEventTitle(e.target.value)}
              placeholder={`Event on ${selectedDay.getDate()}/${selectedDay.getMonth()+1}...`}
              className="flex-1 bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30"
            />
          </motion.form>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar pr-1"
          >
            {selectedDayEvents.length > 0 ? (
              selectedDayEvents.map((event, i) => (
                <div key={i} className="bg-white/10 rounded-2xl px-3 py-2">
                  <div className="text-white/90 text-xs">{event.title}</div>
                </div>
              ))
            ) : (
              <div className="text-white/40 text-xs text-center py-2">No events for this day</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
