import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, X } from 'lucide-react';

export function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const shortcuts = [
    { key: '⌘ /', action: 'Toggle shortcuts panel' },
    { key: 'Esc', action: 'Close panels' },
    { key: '⌘ T', action: 'Toggle theme' },
    { key: '⌘ ,', action: 'Open settings' },
    { key: '⌘ K', action: 'Open AI assistant' },
  ];

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 sm:top-8 sm:right-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
        title="Keyboard shortcuts (⌘/)"
      >
        <Command className="w-5 h-5 text-white/90" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-md bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/20">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-cyan-500 to-purple-500 w-10 h-10 rounded-2xl flex items-center justify-center">
                    <Command className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-white/90 text-xl font-light">Keyboard Shortcuts</h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-3">
                {shortcuts.map((shortcut, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between bg-white/10 rounded-2xl px-4 py-3 hover:bg-white/15 transition-all duration-200"
                  >
                    <span className="text-white/80 text-sm">{shortcut.action}</span>
                    <kbd className="bg-white/20 text-white/90 px-3 py-1 rounded-lg text-xs font-mono">
                      {shortcut.key}
                    </kbd>
                  </motion.div>
                ))}
              </div>

              <div className="px-6 pb-6 pt-2">
                <p className="text-white/50 text-xs text-center">
                  Press <kbd className="bg-white/20 text-white/70 px-2 py-0.5 rounded text-xs">⌘ /</kbd> anytime to toggle this panel
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
