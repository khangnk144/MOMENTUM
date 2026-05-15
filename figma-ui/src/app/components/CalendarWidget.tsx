import { motion } from 'motion/react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns';

export function CalendarWidget() {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const events = [
    { date: new Date(2026, 4, 16), title: 'Team Meeting' },
    { date: new Date(2026, 4, 20), title: 'Project Review' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-80 hover:bg-white/15 transition-all duration-300"
    >
      <div className="text-white/90 text-lg mb-4 font-light">{format(today, 'MMMM yyyy')}</div>

      <div className="grid grid-cols-7 gap-1 mb-3">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
          <div key={day} className="text-center text-white/50 text-xs py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: monthStart.getDay() }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const hasEvent = events.some((event) => isSameDay(event.date, day));
          return (
            <button
              key={day.toString()}
              className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-all duration-200 relative ${
                isToday(day)
                  ? 'bg-cyan-500/80 text-white font-medium'
                  : 'text-white/70 hover:bg-white/20'
              }`}
            >
              {format(day, 'd')}
              {hasEvent && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-2">
        {events
          .filter((event) => event.date >= today)
          .slice(0, 2)
          .map((event, i) => (
            <div key={i} className="bg-white/10 rounded-2xl px-3 py-2">
              <div className="text-white/90 text-xs">{event.title}</div>
              <div className="text-white/50 text-xs">{format(event.date, 'MMM d')}</div>
            </div>
          ))}
      </div>
    </motion.div>
  );
}
