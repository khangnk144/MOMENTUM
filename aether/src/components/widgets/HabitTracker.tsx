import { motion } from 'framer-motion';
import { Droplet, Moon, Dumbbell, Book, Check } from 'lucide-react';
import type { ComponentType } from 'react';
import { useHabitStore } from '../../stores/habitStore';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  droplet: Droplet,
  dumbbell: Dumbbell,
  book: Book,
  moon: Moon,
};

export function HabitTracker() {
  const habits = useHabitStore((state) => state.habits);
  const toggleHabit = useHabitStore((state) => state.toggleHabit);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-full sm:w-80 hover:bg-white/15 transition-all duration-300"
    >
      <h3 className="text-white/90 text-lg mb-4 font-light">Daily Habits</h3>
      <div className="grid grid-cols-2 gap-3">
        {habits.map((habit, index) => {
          const Icon = iconMap[habit.icon] || Droplet;
          return (
            <motion.button
              key={habit.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.3 }}
              onClick={() => toggleHabit(habit.id)}
              className={`relative aspect-square rounded-2xl ${habit.color} backdrop-blur-sm p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 hover:scale-105 ${
                habit.completed ? 'opacity-100' : 'opacity-70'
              }`}
            >
              <Icon className="w-8 h-8 text-white" />
              <span className="text-white text-xs font-medium">{habit.label}</span>
              {habit.completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 bg-white/30 rounded-full p-1"
                >
                  <Check className="w-3 h-3 text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
