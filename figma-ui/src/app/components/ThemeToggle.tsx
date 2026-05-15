import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      onClick={toggleTheme}
      className="fixed top-8 left-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-white/15 transition-all duration-300"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-white/90" />
      ) : (
        <Moon className="w-5 h-5 text-white/90" />
      )}
    </motion.button>
  );
}
