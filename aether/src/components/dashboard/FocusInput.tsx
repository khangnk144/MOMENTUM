import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useFocusStore } from '../../stores/focusStore';

export function FocusInput() {
  const activeTask = useFocusStore((state) => state.activeTask);
  const isCompleted = useFocusStore((state) => state.isCompleted);
  const setFocusTask = useFocusStore((state) => state.setFocusTask);
  const toggleComplete = useFocusStore((state) => state.toggleComplete);

  const [localTask, setLocalTask] = useState(activeTask);

  useEffect(() => {
    setLocalTask(activeTask);
  }, [activeTask]);

  const handleBlur = () => {
    setFocusTask(localTask);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setFocusTask(localTask);
      (e.target as HTMLInputElement).blur();
    }
  };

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
          value={localTask}
          onChange={(e) => setLocalTask(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="What is your main focus for today?"
          className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-6 sm:px-8 py-3 sm:py-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/15 focus:border-white/30 transition-all duration-300 text-center text-base sm:text-lg"
        />
        {localTask && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => toggleComplete()}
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
