import { useState } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export function FocusTask() {
  const [task, setTask] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="w-full max-w-2xl mx-auto"
    >
      <p className="text-white/60 text-sm mb-3 text-center">Today's main focus</p>
      <div className="relative group">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="What is your main focus for today?"
          className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-8 py-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/15 focus:border-white/30 transition-all duration-300 text-center text-lg"
        />
        {task && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsCompleted(!isCompleted)}
            className={`absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
              isCompleted
                ? 'bg-emerald-500/80 backdrop-blur-sm'
                : 'bg-white/20 backdrop-blur-sm hover:bg-white/30'
            }`}
          >
            <Check className="w-5 h-5 text-white" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
