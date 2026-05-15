import { motion } from 'framer-motion';
import { usePreferencesStore } from '../../stores/preferencesStore';

export function Greeting() {
  const userName = usePreferencesStore((state) => state.userName);
  
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="text-center mb-8"
    >
      <h1 className="text-4xl md:text-5xl font-light text-white/90">
        {getGreeting()}, {userName}
      </h1>
    </motion.div>
  );
}
