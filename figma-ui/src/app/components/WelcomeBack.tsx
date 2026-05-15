import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { format } from 'date-fns';

interface WelcomeBackProps {
  userName: string;
  onComplete: () => void;
}

export function WelcomeBack({ userName, onComplete }: WelcomeBackProps) {
  const [time] = useState(new Date());

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="text-9xl font-extralight text-white/95 mb-4 tracking-tight">
            {format(time, 'HH:mm')}
          </div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <h1 className="text-5xl font-light text-white/90 mb-2">
              {getGreeting()}, {userName}
            </h1>
            <p className="text-white/60 text-lg">
              {format(time, 'EEEE, MMMM d')}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
