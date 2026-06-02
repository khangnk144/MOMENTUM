import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, X } from 'lucide-react';
import { usePreferencesStore } from '../../stores/preferencesStore';
import { useUiStore } from '../../stores/uiStore';

const shortcuts = [
  { key: 'Ctrl /', action: 'Toggle shortcuts panel' },
  { key: 'Esc', action: 'Close panels and widgets' },
  { key: 'Ctrl T', action: 'Toggle theme' },
  { key: 'Ctrl ,', action: 'Open settings' },
  { key: 'Ctrl K', action: 'Open AI shell' },
] as const;

export function KeyboardShortcuts() {
  const isOpen = useUiStore((state) => state.activePanel === 'shortcuts');
  const togglePanel = useUiStore((state) => state.togglePanel);
  const openPanel = useUiStore((state) => state.openPanel);
  const closePanel = useUiStore((state) => state.closePanel);
  const closeAll = useUiStore((state) => state.closeAll);
  const setTheme = usePreferencesStore((state) => state.setTheme);
  const theme = usePreferencesStore((state) => state.theme);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.key === '/') {
        event.preventDefault();
        togglePanel('shortcuts');
      }

      if (event.key === 'Escape') {
        closeAll();
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 't') {
        event.preventDefault();
        setTheme(theme === 'dark' ? 'light' : 'dark');
      }

      if ((event.metaKey || event.ctrlKey) && event.key === ',') {
        event.preventDefault();
        openPanel('settings');
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openPanel('ai');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAll, openPanel, setTheme, theme, togglePanel]);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        onClick={() => openPanel('shortcuts')}
        className="fixed top-4 right-4 sm:top-8 sm:right-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
        title="Keyboard shortcuts"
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
              onClick={closePanel}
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
                  <div className="bg-gradient-to-br from-cyan-500 to-violet-500 w-10 h-10 rounded-2xl flex items-center justify-center">
                    <Command className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-white/90 text-xl font-light">Keyboard Shortcuts</h2>
                </div>
                <button onClick={closePanel} className="text-white/60 hover:text-white transition-colors duration-200">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-3">
                {shortcuts.map((shortcut) => (
                  <div
                    key={shortcut.key}
                    className="flex items-center justify-between bg-white/10 rounded-2xl px-4 py-3 hover:bg-white/15 transition-all duration-200"
                  >
                    <span className="text-white/80 text-sm">{shortcut.action}</span>
                    <kbd className="bg-white/20 text-white/90 px-3 py-1 rounded-lg text-xs font-mono">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>

              <div className="px-6 pb-6 pt-2">
                <p className="text-white/50 text-xs text-center">
                  Press <kbd className="bg-white/20 text-white/70 px-2 py-0.5 rounded text-xs">Ctrl /</kbd> anytime to toggle this panel
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
