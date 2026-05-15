import { useState } from 'react';
import { motion } from 'motion/react';
import { Droplet, Moon, Dumbbell, Book, Check } from 'lucide-react';

interface Habit {
  id: string;
  icon: any;
  label: string;
  completed: boolean;
  color: string;
}

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', icon: Droplet, label: 'Hydrate', completed: true, color: 'bg-blue-500/80' },
    { id: '2', icon: Dumbbell, label: 'Exercise', completed: false, color: 'bg-orange-500/80' },
    { id: '3', icon: Book, label: 'Read', completed: false, color: 'bg-emerald-500/80' },
    { id: '4', icon: Moon, label: 'Meditate', completed: true, color: 'bg-purple-500/80' },
  ]);

  const toggleHabit = (id: string) => {
    setHabits(habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 w-80 hover:bg-white/15 transition-all duration-300"
    >
      <h3 className="text-white/90 text-lg mb-4 font-light">Daily Habits</h3>
      <div className="grid grid-cols-2 gap-3">
        {habits.map((habit, index) => (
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
            <habit.icon className="w-8 h-8 text-white" />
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
        ))}
      </div>
    </motion.div>
  );
}
