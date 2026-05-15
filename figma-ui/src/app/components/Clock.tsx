import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { motion } from 'motion/react';

export function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="text-center"
    >
      <div className="text-8xl font-light tracking-tight text-white/95 mb-2">
        {format(time, 'HH:mm')}
      </div>
      <div className="text-xl text-white/70 tracking-wide">
        {format(time, 'EEEE, MMMM d')}
      </div>
    </motion.div>
  );
}
