import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, format } from 'date-fns';
import { Plus, Trash2, X } from 'lucide-react';
import { useCalendarStore } from '../../stores/calendarStore';

export function CalendarWidget() {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const events = useCalendarStore((state) => state.events);
  const addEvent = useCalendarStore((state) => state.addEvent);
  const deleteEvent = useCalendarStore((state) => state.deleteEvent);
  const [selectedDay, setSelectedDay] = useState<Date>(today);
  const [isAdding, setIsAdding] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newEventTitle.trim();
    if (!title) return;

    addEvent(format(selectedDay, 'yyyy-MM-dd'), title);
    setNewEventTitle('');
    setIsAdding(false);
  };

  const selectedDayKey = format(selectedDay, 'yyyy-MM-dd');
  const selectedDayEvents = events.filter((event) => event.date === selectedDayKey);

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
          const dayKey = format(day, 'yyyy-MM-dd');
          const hasEvent = events.some((event) => event.date === dayKey);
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
              placeholder={`Event on ${selectedDay.getDate()}/${selectedDay.getMonth() + 1}`}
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
              selectedDayEvents.map((event) => (
                <div key={event.id} className="group flex items-center gap-2 bg-white/10 rounded-2xl px-3 py-2">
                  <div className="flex-1 text-white/90 text-xs">{event.title}</div>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="opacity-70 transition-opacity hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    title="Delete event"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-white/60 hover:text-white" />
                  </button>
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
