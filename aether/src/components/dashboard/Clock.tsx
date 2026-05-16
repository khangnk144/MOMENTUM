import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="text-center"
    >
      <div className="text-6xl sm:text-8xl md:text-[140px] font-light tracking-tight text-white/95 mb-2 leading-none">
        {hours}:{minutes}
      </div>
      <div className="text-xl text-white/70 tracking-wide">
        {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
      </div>
    </motion.div>
  );
}

