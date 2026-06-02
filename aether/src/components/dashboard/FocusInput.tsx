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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-lg mx-auto"
    >
      <p
        className="text-center mb-2.5"
        style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}
      >
        Today's main focus
      </p>
      <div className="relative group focus-input-glow rounded-3xl transition-all duration-300">
        <input
          type="text"
          value={localTask}
          onChange={(e) => setLocalTask(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder="What's your main focus today?"
          className="w-full rounded-3xl px-7 py-3.5 text-center outline-none transition-all duration-300"
          style={{
            background: 'rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: 'rgba(255,255,255,0.92)',
            fontSize: '1rem',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            boxShadow: '0 4px 24px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        />
        {localTask && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => toggleComplete()}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
            style={{
              background: isCompleted
                ? 'rgba(52, 211, 153, 0.75)'
                : 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(8px)',
              border: isCompleted ? '1px solid rgba(52,211,153,0.4)' : '1px solid rgba(255,255,255,0.15)',
              boxShadow: isCompleted ? '0 0 16px rgba(52,211,153,0.3)' : 'none',
            }}
          >
            <Check className="w-4 h-4 text-white" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
