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
  const seconds = String(time.getSeconds()).padStart(2, '0');

  const dateStr = time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="text-center select-none"
    >
      {/* Main time display */}
      <div className="flex items-end justify-center gap-1 leading-none mb-2">
        <span
          className="clock-font text-[76px] sm:text-[96px] lg:text-[120px] font-extralight tracking-tight"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.72) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: 'none',
            filter: 'drop-shadow(0 2px 16px rgba(255,255,255,0.12))',
          }}
        >
          {hours}:{minutes}
        </span>
        <span
          className="clock-font text-2xl sm:text-3xl lg:text-4xl font-light mb-2 sm:mb-3 lg:mb-4 opacity-40"
          style={{
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          {seconds}
        </span>
      </div>

      {/* Date */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-sm sm:text-base lg:text-lg text-white/55 tracking-[0.08em] uppercase font-medium"
        style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.1em' }}
      >
        {dateStr}
      </motion.div>
    </motion.div>
  );
}
